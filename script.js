/* ==========================================================================
   Kamvex Technologies - Interactive JavaScript
   ========================================================================== */

(function() {
  'use strict';

  // =========================================================================
  // Utility Functions
  // =========================================================================

  const $ = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));

  const debounce = (fn, delay) => {
    let timeoutId;
    return (...args) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => fn.apply(this, args), delay);
    };
  };

  const throttle = (fn, limit) => {
    let inThrottle;
    return (...args) => {
      if (!inThrottle) {
        fn.apply(this, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  };

  // =========================================================================
  // Mobile Navigation
  // =========================================================================

  function initMobileNav() {
    const navToggle = $('.nav-toggle');
    const navMenu = $('.nav-menu');
    const navLinks = $$('.nav-link', navMenu);

    if (!navToggle || !navMenu) return;

    // Create overlay
    const overlay = document.createElement('div');
    overlay.className = 'nav-overlay';
    overlay.setAttribute('aria-hidden', 'true');
    document.body.appendChild(overlay);

    const openMenu = () => {
      navToggle.setAttribute('aria-expanded', 'true');
      navMenu.classList.add('open');
      overlay.classList.add('visible');
      document.body.classList.add('nav-open');
      // Focus first link for accessibility
      setTimeout(() => navLinks[0]?.focus(), 100);
    };

    const closeMenu = () => {
      navToggle.setAttribute('aria-expanded', 'false');
      navMenu.classList.remove('open');
      overlay.classList.remove('visible');
      document.body.classList.remove('nav-open');
      navToggle.focus();
    };

    navToggle.addEventListener('click', () => {
      const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
      isExpanded ? closeMenu() : openMenu();
    });

    overlay.addEventListener('click', closeMenu);

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth < 900) closeMenu();
      });
    });

    // Close on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMenu.classList.contains('open')) {
        closeMenu();
      }
    });

    // Close on resize
    window.addEventListener('resize', debounce(() => {
      if (window.innerWidth >= 900 && navMenu.classList.contains('open')) {
        closeMenu();
      }
    }, 250));
  }

  // =========================================================================
  // FAQ Accordion
  // =========================================================================

  function initFAQ() {
    const faqItems = $$('.faq-item');

    faqItems.forEach(item => {
      const question = $('.faq-question', item);
      const answer = $('.faq-answer', item);

      if (!question || !answer) return;

      question.addEventListener('click', () => {
        const isExpanded = question.getAttribute('aria-expanded') === 'true';

        // Close all other items
        faqItems.forEach(otherItem => {
          if (otherItem !== item) {
            const otherQuestion = $('.faq-question', otherItem);
            const otherAnswer = $('.faq-answer', otherItem);
            if (otherQuestion && otherAnswer) {
              otherQuestion.setAttribute('aria-expanded', 'false');
              otherAnswer.hidden = true;
            }
          }
        });

        // Toggle current
        question.setAttribute('aria-expanded', !isExpanded);
        answer.hidden = isExpanded;
      });

      // Keyboard support
      question.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          question.click();
        }
      });
    });
  }

  // =========================================================================
  // Counter Animation
  // =========================================================================

  function initCounters() {
    const counters = $$('[data-count]');

    if (!counters.length) return;

    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -50px 0px',
      threshold: 0.5
    };

    const animateCounter = (el) => {
      const target = parseInt(el.dataset.count, 10);
      const duration = 2000;
      const startTime = performance.now();

      const updateCounter = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Easing: easeOutExpo
        const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        const current = Math.floor(eased * target);
        el.textContent = current.toLocaleString();

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        }
      };

      requestAnimationFrame(updateCounter);
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    counters.forEach(counter => observer.observe(counter));
  }

  // =========================================================================
  // Project Filtering
  // =========================================================================

  function initProjectFilter() {
    const filterBtns = $$('.filter-btn');
    const projectCards = $$('.project-card');

    if (!filterBtns.length || !projectCards.length) return;

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;

        // Update active button
        filterBtns.forEach(b => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');

        // Filter cards with animation
        projectCards.forEach((card, index) => {
          const category = card.dataset.category;
          const shouldShow = filter === 'all' || category === filter;

          if (shouldShow) {
            card.classList.remove('hidden');
            // Stagger animation
            card.style.animationDelay = `${index * 50}ms`;
            card.style.animation = 'fadeInUp 0.4s ease forwards';
          } else {
            card.style.animation = 'fadeOut 0.3s ease forwards';
            setTimeout(() => card.classList.add('hidden'), 300);
          }
        });
      });
    });
  }

  // =========================================================================
  // Scroll Animations
  // =========================================================================

  function initScrollAnimations() {
    const animatedElements = $$('.animate-in, .service-card, .project-card, .process-step, .engagement-card, .value, .stat-large, .tech-item, .faq-item');

    if (!animatedElements.length) return;

    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -10% 0px',
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    animatedElements.forEach(el => observer.observe(el));
  }

  // =========================================================================
  // Header Scroll Effect
  // =========================================================================

  function initHeaderScroll() {
    const header = $('.header');
    if (!header) return;

    let lastScroll = 0;
    const threshold = 100;

    const handleScroll = throttle(() => {
      const currentScroll = window.scrollY;

      if (currentScroll > threshold) {
        header.style.background = 'rgba(10, 10, 15, 0.95)';
        header.style.boxShadow = 'var(--shadow-md)';
      } else {
        header.style.background = 'rgba(10, 10, 15, 0.8)';
        header.style.boxShadow = 'none';
      }

      lastScroll = currentScroll;
    }, 100);

    window.addEventListener('scroll', handleScroll, { passive: true });
  }

  // =========================================================================
  // Smooth Scroll for Anchor Links
  // =========================================================================

  function initSmoothScroll() {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;

      const href = link.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();

      const headerHeight = $('.header')?.offsetHeight || 0;
      const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });

      // Focus target for accessibility
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
      target.removeAttribute('tabindex');
    });
  }

  // =========================================================================
  // Form Handling
  // =========================================================================

  function initContactForm() {
    const form = $('.contact-form');
    if (!form) return;

    const submitBtn = $('button[type="submit"]', form);
    const btnText = submitBtn?.querySelector('span');

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      // Basic validation
      const requiredFields = $$('[required]', form);
      let isValid = true;
      let firstInvalid = null;

      requiredFields.forEach(field => {
        if (!field.value.trim()) {
          isValid = false;
          field.style.borderColor = 'var(--color-error)';
          if (!firstInvalid) firstInvalid = field;
        } else {
          field.style.borderColor = '';
        }
      });

      if (!isValid) {
        firstInvalid?.focus();
        return;
      }

      // Show loading state
      if (submitBtn && btnText) {
        submitBtn.disabled = true;
        btnText.textContent = 'Sending...';
        submitBtn.style.opacity = '0.7';
      }

      const formData = new FormData(form);
      const subject = encodeURIComponent(`Project enquiry from ${formData.get('name') || 'website visitor'}`);
      const body = encodeURIComponent([
        `Name: ${formData.get('name') || ''}`,
        `Email: ${formData.get('email') || ''}`,
        `Company: ${formData.get('company') || ''}`,
        `Budget: ${formData.get('budget') || 'Not specified'}`,
        `Project type: ${formData.get('project_type') || ''}`,
        '',
        'Project details:',
        formData.get('message') || ''
      ].join('\n'));

      if (submitBtn && btnText) {
        submitBtn.disabled = false;
        btnText.textContent = 'Open email app';
        submitBtn.style.opacity = '';
      }

      window.location.href = `mailto:hello@kamvex.com?subject=${subject}&body=${body}`;
    });

    // Clear error on input
    $$('[required]', form).forEach(field => {
      field.addEventListener('input', () => {
        if (field.value.trim()) {
          field.style.borderColor = '';
        }
      });
    });
  }

  // =========================================================================
  // Parallax Effect for Hero
  // =========================================================================

  function initParallax() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const heroVisual = $('.hero-visual');
    const floatingCards = $$('.float-card');
    const layers = $$('.illustration-layer');

    if (!heroVisual) return;

    let ticking = false;

    const updateParallax = () => {
      const scrollY = window.scrollY;
      const heroHeight = $('.hero')?.offsetHeight || 0;
      const progress = Math.min(scrollY / heroHeight, 1);

      // Parallax layers
      layers.forEach((layer, index) => {
        const speed = (index + 1) * 0.3;
        layer.style.transform = `translateY(${scrollY * speed * 0.5}px)`;
      });

      // Floating cards subtle movement
      floatingCards.forEach((card, index) => {
        const speed = 0.1 + (index * 0.02);
        const offset = Math.sin(progress * Math.PI * 2 + index) * 10 * speed;
        card.style.transform = `translateY(${offset}px)`;
      });

      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(updateParallax);
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // =========================================================================
  // Lazy Load Images (if any added later)
  // =========================================================================

  function initLazyLoad() {
    const images = $$('img[data-src]');

    if (!images.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
          observer.unobserve(img);
        }
      });
    }, { rootMargin: '50px' });

    images.forEach(img => observer.observe(img));
  }

  // =========================================================================
  // Active Nav Link on Scroll
  // =========================================================================

  function initActiveNav() {
    const sections = $$('section[id]');
    const navLinks = $$('.nav-link:not(.nav-cta)');

    if (!sections.length || !navLinks.length) return;

    const observerOptions = {
      root: null,
      rootMargin: '-50% 0px -50% 0px',
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));
  }

  // =========================================================================
  // Initialize All
  // =========================================================================

  function init() {
    // Wait for DOM
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
      return;
    }

    // Initialize components
    initMobileNav();
    initFAQ();
    initCounters();
    initProjectFilter();
    initScrollAnimations();
    initHeaderScroll();
    initSmoothScroll();
    initContactForm();
    initParallax();
    initLazyLoad();
    initActiveNav();

    // Add loaded class for CSS transitions
    document.body.classList.add('loaded');
  }

  init();
})();