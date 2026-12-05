# Fashion Store Cambodia

A modern, responsive Cambodian fashion e-commerce website built with HTML5, CSS3, Bootstrap 5.3, and Vanilla JavaScript.

## Features

### Pages
- **html/index.html** - Homepage with hero, featured products, new arrivals, categories, promo banner, newsletter
- **html/shop.html** - Full product catalog with search, filters (category, size, color, price), sorting
- **html/checkout.html** - 3-step checkout (Information → Payment → Review) with COD & KHQR payment
- **html/about.html** - Brand story, mission/vision, values, fashion gallery, team
- **html/contact.html** - Contact info, contact form, FAQ accordion, location map

### Core Functionality
- **Shopping Cart** - Persistent localStorage cart with quantity controls, variant selection
- **Wishlist** - Save favorites with localStorage persistence
- **Multi-currency** - USD ($) and KHR (៛) with configurable exchange rate (1 USD = 4000 KHR)
- **Product System** - 8 sample products with images, sizes, colors, stock, sale prices
- **Search & Filters** - Real-time search with debouncing, multi-filter support
- **Promo Codes** - WELCOME10 (10% off), FASHION20 (20% off), FREESHIP (free shipping)
- **Delivery Zones** - Phnom Penh ($1.50), Nearby provinces ($2.50), Other provinces ($3.50)
- **Order History** - localStorage-based order tracking with receipts
- **Toast Notifications** - Success, error, warning, info messages

### Design System
- **Colors**: Warm white (#FAF7F2), terracotta (#8F4A2B), charcoal (#1E1D1B), and beige (#F2ECE3)
- **Typography**: Plus Jakarta Sans and Playfair Display, with Noto Sans Khmer for Khmer text
- **Spacing**: 8px base unit scale
- **Responsive**: Mobile-first breakpoints (576, 768, 992, 1200px)
- **Accessibility**: Semantic HTML, ARIA labels, keyboard navigation, focus states, skip links

## Project Structure

```
fashion-store/
├── html/
│   ├── index.html
│   ├── shop.html
│   ├── checkout.html
│   ├── about.html
│   └── contact.html
├── css/
│   ├── reset.css       # Browser defaults and accessibility basics
│   └── style.css       # Design tokens, shared components, page styles, and breakpoints
├── js/
│   └── script.js       # Product data, cart, wishlist, checkout, and page behavior
├── images/             # Local product, editorial, and payment images; includes logo.svg
└── README.md
```

The five HTML files in `html/` are the page entry points. They share the stylesheet and JavaScript file; page-specific code initializes only when that page's elements are present. In `script.js`, section headings group configuration and product data, shared utilities, cart and wishlist, product rendering, and page-specific behavior.

## Setup

1. Clone or download the project
2. Open `html/index.html` in a browser, or serve the project with a local server:

```bash
# Python 3
python -m http.server 8000

# Node.js
npx serve

# PHP
php -S localhost:8000
```

3. Visit `http://localhost:8000/html/`

In VS Code, restart Live Server to apply the workspace root setting, then visit `http://127.0.0.1:5502/`.

## Configuration

### Currency
Edit `CONFIG.exchangeRate` in `js/script.js`:
```javascript
exchangeRate: 4000, // 1 USD = 4000 KHR
```

### Delivery Zones
Edit `CONFIG.deliveryZones` in `js/script.js`:
```javascript
deliveryZones: {
  'Phnom Penh': { fee: 1.50, name: 'Phnom Penh' },
  'Kandal': { fee: 2.50, name: 'Nearby Provinces' },
  // ... add more provinces
  'default': { fee: 3.50, name: 'Other Provinces' }
}
```

### Promo Codes
Edit `CONFIG.promoCodes` in `js/script.js`:
```javascript
promoCodes: {
  'WELCOME10': { discount: 10, type: 'percent', description: '10% off for new customers' },
  'YOUR_CODE': { discount: 15, type: 'percent', description: 'Custom promo' }
}
```

### Products
Edit the `PRODUCTS` array in `js/script.js` to add your own products.

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Accessibility Features

- Semantic HTML5 elements
- ARIA labels and roles
- Keyboard-navigable dropdowns, modals, accordions
- Focus indicators
- Skip to main content link
- Alt text for all images
- Sufficient color contrast (WCAG AA)
- Form validation with error messages
- Reduced motion support

## Performance

- Lazy loading images
- Debounced search/filter
- CSS custom properties for theming
- Minimal JavaScript (no frameworks)
- CDN-hosted Bootstrap and fonts

## Customization

### Colors
Edit CSS custom properties in `css/style.css`:
```css
:root {
  --color-terracotta: #8F4A2B;
  --color-warm-white: #FAF7F2;
  /* ... more colors */
}
```

### Fonts
Change font imports in HTML head and update `--font-latin` / `--font-khmer` in CSS.

## Deployment

### Static Hosting
Deploy to any static hosting:
- Netlify
- Vercel
- GitHub Pages
- Cloudflare Pages
- Firebase Hosting

### Production Checklist
- [ ] Replace placeholder images with real product photos
- [ ] Update contact information in footer and contact page
- [ ] Add real KHQR code image
- [ ] Configure real domain
- [ ] Enable HTTPS
- [ ] Set up analytics (Google Analytics, etc.)
- [ ] Test all forms and checkout flow
- [ ] Verify mobile responsiveness

## License

This project is for educational and commercial use. Feel free to customize for your business.

## Support

For questions or customization help, contact:
- Telegram: @fashionstore_kh
- Email: info@fashionstore.kh

---

Built with ❤️ for Cambodia's fashion community.