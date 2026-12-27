# Blackbird Storefront

Blackbird is a responsive e-commerce demo built with React and Vite. It takes shoppers from browsing products to an order confirmation, with a shopping bag that stays saved in the browser between visits.

**[View the live demo on Netlify](https://personalecommerce.netlify.app/)**

## How it works

| Page | Functionality |
| --- | --- |
| **Home** (`/`) | Browse featured products and collections. Selecting a collection opens the shop with its category filter applied. |
| **Shop** (`/shop`) | Search by product name, category, or variant. Filter by category and sort by price. Search, filter, and sort selections are stored in the URL so the same results can be bookmarked or shared. |
| **Shopping bag** (`/cart`) | Add items from product cards, adjust quantities, and see the subtotal, delivery fee, and total in Indian rupees. The bag count updates as quantities change. Delivery is ₹99 and becomes free when the subtotal exceeds ₹2,999. |
| **Demo checkout** | **Place order** clears the shopping bag and shows an **Order placed!** confirmation. This is a browser-only simulation with no payment processing or fulfillment. |
| **Contact** (`/contact`) | Read shopping FAQs or send a message through FormSubmit. |

## Technology stack

| Technology | Role in the project |
| --- | --- |
| **React and JavaScript (JSX)** | Render pages and reusable components. React state manages bag quantities, add-to-bag notifications, and the checkout confirmation. |
| **React Router DOM** | Handles page navigation and keeps the shop filters in the query string. |
| **Vite** | Runs the local development server and builds the production site into `dist/`. |
| **CSS** | Styles the storefront in `src/index.css` using Grid, Flexbox, media queries, and keyboard focus styles. Tailwind CSS is configured in Vite, while the storefront styling lives in the custom stylesheet. |
| **React Icons** | Provides icons for navigation, the shopping bag, quantity controls, and the order confirmation. |
| **Browser localStorage** | Persists the shopping bag across page reloads on the same browser. |
| **FormSubmit** | Delivers messages from the contact form to the configured recipient. |
| **Oxlint** | Checks the JavaScript and JSX source for lint issues. |
| **GitHub and Netlify** | GitHub hosts the source code. Netlify serves the manually deployed production build. |

## Project structure

```text
public/images/     Storefront and product images
src/App.jsx        Routes, shared layout, and shopping bag state
src/Pages/         Home, Shop, Cart, and Contact pages
src/components/   Navigation, product cards, catalog data, and price formatting
src/index.css     Storefront styles and responsive layouts
```

The catalog uses sample product data from `src/components/dummydata.js`. Product images are served from the project’s static assets.

## Run locally

Use Node.js 24 and npm.

```bash
git clone https://github.com/Mayank6167/E-commerce-Frontend.git
cd E-commerce-Frontend
npm ci
npm run dev
```

Open the local URL printed by Vite. Run `npm run lint` to check the source, `npm run build` to create a production build, and `npm run preview` to preview it locally.

### Contact form setup

For your own deployment, set `VITE_CONTACT_FORM_RECIPIENT` in a local `.env.local` file to your FormSubmit recipient or alias before building. Activate the recipient with FormSubmit before accepting messages.

### Manual deployment

Run `npm run build` and upload the generated `dist/` folder to Netlify. Configure Netlify to serve `index.html` for client-side routes so direct visits and refreshes work on `/shop`, `/cart`, and `/contact`.
