# AUVYRA — Beauty & Cosmetics E-Commerce Storefront

AUVYRA is a multi-page, responsive beauty and cosmetics e-commerce web application built strictly with **HTML5**, **CSS3**, **Vanilla JavaScript (ES6+ ES Modules)**, **Browser LocalStorage / SessionStorage**, and the **Web Crypto API** (for demo password hashing).

## Running the Project

### Option 1: VS Code Live Server (Recommended)
1. Open the project folder in Visual Studio Code.
2. Install or enable the **Live Server** extension.
3. Right-click `index.html` and select **Open with Live Server**.
4. Browse all pages starting at `http://127.0.0.1:5500/index.html`.

### Option 2: Any Static File Server / Vite Dev Preview
- Using Python: `python3 -m http.server 3000`
- Using Node: `npx serve .` or `npm run dev` (serves via Vite on port `3000`).
- Production static bundle: `npm run build` outputs the multi-page static site into `dist/`.

## Architecture & File Structure

- `*.html` (28 pages across Storefront, Customer Account, Checkout, Policies, Interactive Demos, and `/admin/`)
- `css/` (`style.css`, `components.css`, `auth.css`, `admin.css`, `responsive.css`)
- `js/data/products.js` (40 unique beauty products across 6 categories, partner brands, and demo coupons)
- `js/utils/` (`storage.js`, `auth.js`, `customer.js`, `cart.js`, `wishlist.js`, `helpers.js`, `validation.js`, `notifications.js`)
- `js/components/` (`header.js`, `footer.js`, `product-card.js`)
- `js/pages/` (dedicated modular controller per page)

## Important Demonstration Caveats

1. **Client-Side Authentication Is Not Production Security**: Customer registration, login, and password reset store salted `SHA-256` hashes (via `crypto.subtle.digest`) in `localStorage` (`glowcart_users`). Because all code and storage reside in the browser, this flow is strictly for interactive demonstration and does not provide real server-side security.
2. **Customer Data Isolation**: Every registered customer receives a unique `customerId`. Carts, wishlists, delivery addresses, and orders are keyed or filtered strictly by `customerId`, ensuring separate customers never see each other's data.
3. **Simulated Checkout & Payments**: Demo payment methods (`Cash on Delivery (Demo)` and `Online Payment (Not Connected)`) never collect card credentials or process real transactions.
4. **Separate Admin Demo**: `/admin/index.html` enforces a separate demo role check in `sessionStorage` (`glowcart_admin_session`) and never treats customer accounts as admins. Frontend-only admin authorization is for demonstration only.
5. **Visual Search & Virtual Beauty Studio**: Both tools run locally in the browser using FileReader and HTML5 Canvas (`visual-search.html` uses local palette sampling; `beauty-studio.html` renders fixed-zone visual overlays rather than real AI facial tracking).

## Demo Coupon Codes
- `GLOW15` — 15% off orders above ₹1,200
- `LUXE500` — ₹500 off orders above ₹3,000
- `FIRST10` — 10% welcome saving on orders above ₹500
