# Nike Store Roadmap

How to use this file:
- Work one phase at a time. Do not start a phase until every box in the previous phase is checked and its "Done when" condition is met.
- Use the Copilot prompt at the top of each phase in VS Code Copilot Chat (Agent or Ask mode). Attach the files it mentions with `#file:`.
- Check the boxes here as you finish each task. Commit after each task with a clear message.

---

## Phase 0: Project setup
**Goal:** Turn the loose files into a proper Node project that runs locally.

Folder target:
```
nike-store/
├── .github/copilot-instructions.md
├── docs/PLAN.md
├── public/              (move index.html, style.css, app.js, images/ here)
├── server/
│   ├── index.js
│   ├── routes/
│   ├── controllers/
│   ├── db/
│   ├── middleware/
│   └── services/
├── tests/
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

- [x] Create the folder structure above
- [x] Run `git init` and add a `.gitignore` (node_modules, .env, *.db, .DS_Store)
- [x] Run `npm init -y`, install `express better-sqlite3 bcryptjs jsonwebtoken cookie-parser dotenv`, and dev-install `nodemon supertest`
- [x] Create `server/index.js` that serves `public/` as static files on port 3000
- [x] Add `"dev": "nodemon server/index.js"` and `"test": "node --test tests/*.test.js"` to package.json scripts
- [x] Create `.env.example` with `PORT`, `JWT_SECRET`, and `NODE_ENV`
- [x] Write a short README with setup steps
- [x] Make the first commit

**Copilot prompt:**
> Read `.github/copilot-instructions.md` and `docs/PLAN.md`. Complete Phase 0 only. Create the folder structure, package.json, a minimal Express server in `server/index.js` that serves `public/`, `.env.example`, `.gitignore`, and README. Show me the commands to run.

**Done when:** `npm run dev` starts the server and the existing store loads at `http://localhost:3000` with no visual changes.

---

## Phase 1: Stabilize the existing frontend
**Goal:** Fix the bugs found in the code review before adding anything new.

- [ ] Fix class name mismatches: `featuredDesc` → `featureDesc`; mobile rules `menuItem`, `sliderImg`, `sliderBg`, `buyButton`, `productImg` → match the real class names
- [ ] Remove duplicate `.cartPopup` rules and the global `button:hover` transform that hits the pay button
- [ ] Standardize currency to `₹3,000` everywhere using one formatter in `public/js/utils/format.js`
- [ ] Replace `alert()` with a toast helper in `public/js/ui/toast.js`
- [ ] Replace `innerHTML` in the cart with DOM creation or escaped text
- [ ] Convert color and size `div`s to `<button>` elements with `aria-pressed` and show the selected state
- [ ] Convert menu `h3` items to `<button>` elements
- [ ] Download the hotlinked gallery and slider images into `public/images/` and update the paths
- [ ] Add `alt` text to every image
- [ ] Remove unused CSS rules and the unused `search-icon.png` and `shopping.webp`
- [ ] Split `app.js` into ES modules: `js/slider.js`, `js/product.js`, `js/cart.js`, `js/ui/toast.js`, `js/utils/format.js`, `js/main.js`
- [ ] Use `type="text"` with `inputmode="numeric"` for card fields and remove the `password` type

**Copilot prompt:**
> Read `.github/copilot-instructions.md` and `docs/PLAN.md`. Complete Phase 1 only. Start with the class name mismatches and currency formatting, then the toast helper, then the module split. Make one task per change and show me the diff after each.

**Done when:** The site looks the same as before, no console errors appear, every button responds, and the mobile layout works at 375px wide.

---

## Phase 2: Backend and database
**Goal:** Move products out of the JavaScript file and into a database with an API.

- [ ] Create `server/db/schema.sql` with `products`, `product_variants` (size, color, stock), and `product_images` tables
- [ ] Create `server/db/index.js` that opens the SQLite database and runs the schema on startup
- [ ] Create `server/db/seed.js` that inserts the five current products with their sizes and colors
- [ ] Create `server/routes/products.js` with `GET /api/products` and `GET /api/products/:id`
- [ ] Create `server/controllers/products.js` and `server/services/products.js`
- [ ] Update the frontend slider and product section to load from `/api/products` instead of the hardcoded array
- [ ] Write tests in `tests/products.test.js` for both endpoints, including a 404 case

**Copilot prompt:**
> Read `.github/copilot-instructions.md` and `docs/PLAN.md`. Complete Phase 2 only. Start with the schema and seed file, then the product routes, then the frontend change. Follow the coding rules strictly.

**Done when:** The store renders the same products from the API, and `npm test` passes.

---

## Phase 3: Variant cart and checkout
**Goal:** Cart stores size and color. Checkout creates a real order.

- [ ] Add `carts` and `cart_items` tables, or store the cart in localStorage as `{ productId, variantId, quantity }` (choose one and document it in the README)
- [ ] Update Add to Cart to require a size and color selection, with a clear error if either is missing
- [ ] Check stock on add and on checkout
- [ ] Create `orders` and `order_items` tables
- [ ] Create `POST /api/orders` that validates the address, recalculates totals on the server, and saves the order
- [ ] Create `public/checkout.html` with an address form, PIN-code validation, and an order summary
- [ ] Add a coupon field with a `coupons` table and `POST /api/coupons/validate`
- [ ] Add a confirmation page showing the order number
- [ ] Payment: Cash on Delivery first. Razorpay integration comes in a later phase
- [ ] Write tests for the cart rules, stock checks, and order total calculation

**Copilot prompt:**
> Read `.github/copilot-instructions.md` and `docs/PLAN.md`. Complete Phase 3 only, one task at a time. Totals must be calculated on the server, never trusted from the client. Explain any design choice you make.

**Done when:** A customer can pick size and color, check out with COD, and see an order number. Stock goes down after the order.

---

## Phase 4: Admin dashboard
**Goal:** Manage the store without touching code.

- [ ] Add an `users` table with a `role` column (`customer` or `admin`)
- [ ] Create `server/scripts/create-admin.js` to make the first admin from the command line
- [ ] Create `POST /api/auth/login` that sets an httpOnly JWT cookie
- [ ] Create `requireAdmin` middleware in `server/middleware/`
- [ ] Build `public/admin/login.html`
- [ ] Build `public/admin/index.html` with a sidebar: Overview, Products, Orders, Coupons, Subscribers
- [ ] Products page: list, add, edit, delete, and upload images (store files in `public/uploads/`)
- [ ] Stock page: edit stock per size and color, with a low-stock highlight at 5 or fewer units
- [ ] Orders page: list and filter by status, view details, and update status (placed → packed → shipped → delivered → returned)
- [ ] Overview page: revenue today, this week, and this month, plus total orders and top-selling products
- [ ] Use a CSRF token or SameSite cookie on all admin write requests
- [ ] Tests for admin-only access (a customer must get 403 on admin routes)

**Copilot prompt:**
> Read `.github/copilot-instructions.md` and `docs/PLAN.md`. Complete Phase 4 only. Start with the users table and login, then requireAdmin and its tests, then the admin pages in the order listed. Do not build any admin page before its API route and tests exist.

**Done when:** You can log in as admin, add a product with its stock, see a new order appear, and change its status to shipped.

---

## Phase 5: Customer accounts and dashboard
**Goal:** Customers can sign up, track orders, and request returns.

- [ ] `POST /api/auth/register` and logout endpoint
- [ ] Sign-up and login pages in `public/account/`
- [ ] Customer dashboard at `public/account/index.html` with sections: Orders, Addresses, Wishlist, Profile
- [ ] Orders list with status timeline
- [ ] Return or exchange request form (within 7 days of delivery) with a `returns` table
- [ ] Wishlist with a `wishlist` table and heart button on product cards
- [ ] Save cart to the user account after login
- [ ] Gift card balance table and display (no purchase flow yet)
- [ ] Tests: users can only see their own orders and returns

**Copilot prompt:**
> Read `.github/copilot-instructions.md` and `docs/PLAN.md`. Complete Phase 5 only. Every customer query must filter by the logged-in user's ID on the server. Write a test for that first.

**Done when:** A new user can register, buy something, see it under Orders, and request a return.

---

## Phase 6: Analytics, reviews, and search
**Goal:** Make the store data-driven and easier to browse.

- [ ] Product search with `GET /api/products?q=`, sorting, and filters for price and gender
- [ ] Reviews: `reviews` table, star rating, one review per user per product, admin moderation queue
- [ ] Track events (`product_view`, `add_to_cart`, `checkout_started`, `order_placed`) in an `events` table
- [ ] Admin funnel chart: views → add to cart → checkout → order, with Chart.js
- [ ] Abandoned cart report: carts with items and no order in the last 24 hours
- [ ] Newsletter signup saved to `subscribers` with CSV export in admin
- [ ] Contact form saved to a `messages` table and shown in admin

**Copilot prompt:**
> Read `.github/copilot-instructions.md` and `docs/PLAN.md`. Complete Phase 6 only. Start with the events table and the tracking helper, then the admin charts.

**Done when:** The admin Overview shows a working funnel chart, and a customer review appears after admin approval.

---

## Phase 7: Payments, hardening, and deployment
**Goal:** Make the app safe enough for real customers.

- [ ] Integrate Razorpay test mode: create order on the server, verify the signature on the server, and update order status from the verified callback
- [ ] Add `helmet`, rate limiting on login and checkout, and input size limits
- [ ] Add password rules and account lockout after repeated failed logins
- [ ] Add structured error logging (no stack traces to the client in production)
- [ ] Set up automatic database backups
- [ ] Write an end-to-end test for: browse → add to cart → checkout → order appears in admin
- [ ] Deploy: Render or Railway for the Node app, with a persistent disk for SQLite. Move to PostgreSQL if traffic grows.
- [ ] Switch to Razorpay live mode only after a full test run

**Copilot prompt:**
> Read `.github/copilot-instructions.md` and `docs/PLAN.md`. Complete Phase 7 one task at a time. Never trust payment status from the browser. Always verify the Razorpay signature on the server.

**Done when:** A test order completes through Razorpay test mode, the app runs on a public URL, and the security checklist is complete.

---

## Working rules for every phase
1. Start a new chat in Copilot for each phase so old context doesn't leak in.
2. Attach `.github/copilot-instructions.md` and this file to every prompt.
3. Run `npm test` before every commit.
4. If Copilot suggests something outside the current phase, say: "Not in this phase. Stay on Phase N."
5. Update this file's checkboxes in the same commit as the work.
