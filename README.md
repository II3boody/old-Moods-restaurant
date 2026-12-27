# MOODS Restaurant & Cafe

<div align="center">

**A responsive, bilingual restaurant website for browsing the menu, managing a cart, and reviewing the MOODS dining experience.**

[Live Demo](https://ii3boody.github.io/Moods-Resturat/) · [Menu](./menu.html) · [About](./about.html) · [Contact](./contact.html)

</div>

## Overview

MOODS is a multi-page frontend restaurant website designed for desktop and mobile devices. It includes a complete menu experience, account registration and sign-in, an authenticated shopping cart, customer reviews, festival areas, contact information, and legal pages.

The project is built with HTML, CSS, Bootstrap, and vanilla JavaScript. It does not require a backend or build step.

## Key Features

- English and Arabic language support with RTL and LTR layouts
- Persistent language, theme, account, and cart state using `localStorage`
- Light and dark themes
- Responsive desktop, tablet, and mobile navigation
- Glass-effect sidebar and fixed navigation bar
- Organized menu categories and subcategories
- Product detail popups with quantity selection
- Login-required cart and checkout flow
- Account registration and sign-in with form validation
- Customer testimonial submission and local display
- Festival, appointment, contact, and location sections
- Privacy policy, accessibility statement, cookie policy, and terms of use
- New-version website prompt shown once per browser session

## Pages

| Page | File | Purpose |
|---|---|---|
| Home | `index.html` | Hero, location map, popular items, categories, and reviews |
| Menu | `menu.html` | Filterable restaurant menu and product popups |
| About | `about.html` | Restaurant services and highlights |
| Contact | `contact.html` | Contact details, form, and embedded location |
| Festival | `festival.html` | Family, rooftop, children, and birthday areas |
| Review | `review.html` | Submit and view customer testimonials |
| Cart | `Cart.html` | Login-protected cart and order summary |
| Register | `register.html` | Create a local user account |
| Sign In | `sign-in.html` | Authenticate an existing local account |
| Appointment | `Appointment.html` | Restaurant clock and appointment interface |
| Privacy Policy | `privacy-policy.html` | Website privacy information |
| Accessibility | `accessibility.html` | Web accessibility commitment |
| Cookie Policy | `cookie-policy.html` | Browser storage and cookie information |
| Terms of Use | `terms-of-use.html` | Rules and limitations for using the website |

## Technology Stack

- HTML5
- CSS3
- Bootstrap 5
- Vanilla JavaScript
- Font Awesome 6
- Google Fonts
- Google Maps embeds
- Browser `localStorage` and `sessionStorage`

## Project Structure

```text
Moods-Resturat/
├── css/
│   ├── unified.css
│   ├── nav.css
│   ├── auth.css
│   ├── policy.css
│   └── page-specific styles
├── js/
│   ├── language.js
│   ├── theme.js
│   ├── nav.js
│   ├── menu.js
│   ├── cart.js
│   ├── auth.js
│   ├── review.js
│   └── supporting scripts
├── imgs/
├── vid/
├── index.html
├── menu.html
├── about.html
├── contact.html
├── festival.html
├── review.html
├── Cart.html
├── register.html
├── sign-in.html
└── policy pages
```

## Local Setup

### Option 1: Open the website

Open `index.html` directly in a browser.

### Option 2: Use a local server

From the project directory:

```powershell
python -m http.server 4173
```

Then visit:

```text
http://localhost:4173
```

Using a local server is recommended for consistent browser behavior and relative asset loading.

## Account and Cart Behavior

This is a frontend demonstration project:

- Accounts are stored in the browser as `restaurantUsers`
- The active account is stored as `loggedInUser` and `loggedInUserName`
- Cart items are stored as `itemsInCart`
- The cart cannot be opened or used before sign-in
- Signing out clears the current user's cart
- Checkout confirms the demo order locally and clears the cart

> Browser storage is not a secure authentication system. Production login and checkout require a server, database, password hashing, secure sessions, and payment integration.

## Browser Storage

| Key | Purpose |
|---|---|
| `language` | Selected English or Arabic language |
| `theme` | Selected light or dark theme |
| `restaurantUsers` | Registered demo accounts |
| `loggedInUser` | Active account data |
| `loggedInUserName` | Active account display name |
| `itemsInCart` | Selected menu items and quantities |
| `favorites` | Favorite menu items |
| `restaurantTestimonials` | Submitted customer reviews |
| `moods-new-version-choice` | Session choice for the new-version prompt |

## Running and Testing

1. Start the local server.
2. Open `index.html`.
3. Switch between English and Arabic.
4. Switch between light and dark themes.
5. Browse menu categories and open a product.
6. Register a demo account.
7. Sign in and add items to the cart.
8. Open the cart and test checkout.
9. Submit a review.
10. Verify the footer policy pages and new-version prompt.

## Deployment

This project can be deployed on GitHub Pages, Vercel, Netlify, or any static hosting provider.

Because the pages use relative links and assets, keep the project structure unchanged when uploading it.

## External Services

- Google Maps
- Google Fonts
- Font Awesome
- Chatbase embed
- New MOODS website redirect

Some of these services require internet access and may be blocked by browser privacy settings or network filters.

## Author

MOODS Restaurant & Cafe Frontend Project
