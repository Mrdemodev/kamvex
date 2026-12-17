# Kamvex Technologies - Landing Page

A modern, responsive landing page for Kamvex Technologies, inspired by Barkono Technologies' website structure but enhanced with better responsiveness, accessibility, and modern design.

## Features

- **Fully Responsive** - Mobile-first design that works on all screen sizes (320px to 1440px+)
- **Accessible** - Semantic HTML, ARIA labels, keyboard navigation, focus management, reduced motion support
- **Modern Design** - Dark theme with teal/indigo accent colors, smooth animations, glassmorphism effects
- **Performance Optimized** - CSS custom properties, efficient animations, Intersection Observer for scroll effects
- **Interactive Components**:
  - Mobile hamburger menu with overlay
  - FAQ accordion
  - Project filtering by category
  - Animated counters
  - Parallax hero illustration
  - Contact form with validation
  - Active navigation highlighting

## Sections

1. **Header** - Fixed navigation with logo, links, and CTA
2. **Hero** - Tagline, stats, animated illustration with floating tech cards
3. **Tech Stack** - 8 technology icons with categories
4. **Services** - 6 service cards with features and tech tags
5. **Projects** - Filterable portfolio with 6 project categories
6. **Process** - 4-phase project lifecycle timeline
7. **About** - Company info, values, and statistics
8. **Engagement Models** - Fixed Scope, Dedicated Team, Maintenance Plan
9. **FAQ** - 6 frequently asked questions with accordion
10. **Contact** - Form with validation, contact methods, social links
11. **Footer** - Navigation, legal links, copyright

## Tech Stack

- **HTML5** - Semantic markup
- **CSS3** - Custom properties, Grid, Flexbox, animations
- **Vanilla JavaScript** - ES6+, Intersection Observer, no dependencies
- **Fonts** - Inter (UI) + Space Grotesk (Display) via Google Fonts
- **Icons** - Inline SVG

## Getting Started

Simply open `index.html` in a browser, or serve with any static server:

```bash
# Python
python -m http.server 8000

# Node.js
npx serve

# PHP
php -S localhost:8000
```

## Customization

### Colors
Edit CSS custom properties in `styles.css`:
```css
:root {
  --color-primary: #00d4aa;      /* Teal accent */
  --color-secondary: #6366f1;    /* Indigo accent */
  --color-bg: #0a0a0f;           /* Dark background */
  --color-fg: #f0f0f5;           /* Light text */
}
```

### Content
Update `index.html` with your:
- Company name/logo
- Services and features
- Project portfolio
- Team stats
- Contact information
- Social links

### Fonts
Change Google Fonts import in `<head>`:
```html
<link href="https://fonts.googleapis.com/css2?family=YOUR_FONTS&display=swap" rel="stylesheet">
```

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Accessibility

- WCAG 2.1 AA compliant
- Semantic HTML5 elements
- ARIA labels and roles
- Keyboard navigable
- Focus indicators
- Reduced motion support
- Color contrast ratios
- Screen reader friendly

## License

MIT License - Feel free to use for your own projects.