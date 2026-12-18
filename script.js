(() => {
  const menuButton = document.querySelector('.menu-button');
  const navigation = document.querySelector('.navigation');

  const closeMenu = () => {
    menuButton?.setAttribute('aria-expanded', 'false');
    navigation?.classList.remove('open');
    document.body.classList.remove('menu-open');
  };

  menuButton?.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!open));
    navigation?.classList.toggle('open', !open);
    document.body.classList.toggle('menu-open', !open);
  });

  navigation?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));

  document.querySelectorAll('.faq-item button').forEach(button => {
    button.addEventListener('click', () => {
      const item = button.closest('.faq-item');
      const open = button.getAttribute('aria-expanded') === 'true';
      document.querySelectorAll('.faq-item').forEach(other => {
        other.classList.remove('open');
        other.querySelector('button')?.setAttribute('aria-expanded', 'false');
      });
      if (!open) {
        item.classList.add('open');
        button.setAttribute('aria-expanded', 'true');
      }
    });
  });

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(element => observer.observe(element));

  const form = document.getElementById('project-form');
  form?.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(form);
    const subject = encodeURIComponent(`Project enquiry — ${data.get('name')}`);
    const body = encodeURIComponent([
      `Name: ${data.get('name')}`,
      `Email: ${data.get('email')}`,
      `Company: ${data.get('company') || 'Not provided'}`,
      `Project type: ${data.get('project_type') || 'Not specified'}`,
      '',
      data.get('message')
    ].join('\n'));
    window.location.href = `mailto:hello@kamvex.com?subject=${subject}&body=${body}`;
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 860) closeMenu();
  });

  const root = document.documentElement;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let pointerX = 72;
  let pointerY = 28;
  let baseHue = 18;

  const savedHue = (() => {
    try {
      return window.localStorage.getItem('kamvex-accent-hue');
    } catch {
      return null;
    }
  })();

  if (savedHue !== null && document.querySelector(`.color-choice[data-hue="${savedHue}"]`)) {
    baseHue = Number(savedHue);
  }

  const setSelectedColor = hue => {
    baseHue = Number(hue);
    document.querySelectorAll('.color-choice').forEach(choice => {
      const active = choice.dataset.hue === String(baseHue);
      choice.classList.toggle('is-active', active);
      choice.setAttribute('aria-pressed', String(active));
    });
    const selected = document.querySelector(`.color-choice[data-hue="${baseHue}"]`);
    const name = document.querySelector('.color-name');
    if (selected && name) name.textContent = selected.dataset.name;
  };

  setSelectedColor(baseHue);
  document.querySelectorAll('.color-choice').forEach(choice => {
    choice.addEventListener('click', () => {
      setSelectedColor(choice.dataset.hue);
      try {
        window.localStorage.setItem('kamvex-accent-hue', String(baseHue));
      } catch {}
      updateDynamicColors();
    });
  });

  const updateDynamicColors = () => {
    const scrollProgress = window.scrollY / Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    const scrollInfluence = (scrollProgress - 0.5) * 18;
    const pointerInfluence = ((pointerX / window.innerWidth) - 0.5) * 12;
    root.style.setProperty('--accent-hue', String(Math.round(baseHue + scrollInfluence + pointerInfluence)));
  };

  if (!reducedMotion.matches && window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener('pointermove', event => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      root.style.setProperty('--pointer-x', `${(pointerX / window.innerWidth) * 100}%`);
      root.style.setProperty('--pointer-y', `${(pointerY / window.innerHeight) * 100}%`);
      updateDynamicColors();
    }, { passive: true });
  }

  if (!reducedMotion.matches) {
    window.addEventListener('scroll', updateDynamicColors, { passive: true });
  }
  updateDynamicColors();
})();
