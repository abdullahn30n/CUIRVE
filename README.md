# CUIVRE — Coffee Atelier Website

Front-end single-page website built for the **Information and Communication Technology (ICL 301)** course at **Bahria University (Karachi Campus)**, Department of Software Engineering.

| Field | Details |
| --- | --- |
| **Course** | Information and Communication Technology (ICL 301) |
| **Class** | BSE-[4]-1(B) |
| **Instructor** | Zoobia Zeeshan |
| **Project Title** | CUIVRE – Coffee Atelier Website |
| **Tech Stack** | HTML5, CSS3, Basic Vanilla JavaScript |

### Group Members
1. **Abdullah** — `02-131262-120` (Team Lead)
2. **Malik Zarrar Haider Awan** — `02-131262-054`
3. **Muneeb Ullah** — `02-131262-026`
4. **Hasnain Haider** — `02-131262-121`

---

## How to Run
Open `index.html` directly in any web browser (or use VS Code Live Server). No build tool, backend server, or database is required. Orders and table reservations open **WhatsApp** (`wa.me`) with a pre-filled message.

*(No internet is needed for fonts: the site uses Consolas, falling back to Courier New.)*

---

## Folder Structure

```text
ICT PROJECT/
├── index.html          # All page sections, menu items, builder form, modal, cart drawer
├── css/
│   └── style.css       # Theme colors, layout (Grid & Flexbox), animations, responsive rules
├── js/
│   └── main.js         # Core interactive logic (basic vanilla JS only)
├── assets/
│   ├── icons/
│   │   └── favicon.svg # Browser tab icon
│   └── images/         # Coffee, brunch, pastry, sweet, tea, story, hero & gallery images
└── README.md           # Project guide and team module breakdown
```

### How the Three Files Work Together
- **`index.html`** builds the **structure and content** (headings, buttons, cards, forms, images). Every menu item is written directly in HTML so less JavaScript is needed.
- **`css/style.css`** controls the **appearance and layout** (dark espresso/cream color theme, fonts, grids, hover effects, scrolling marquee, and mobile breakpoints).
- **`js/main.js`** adds **interactivity** (mobile menu toggle, navbar scroll background, category filtering, details popup, live custom drink pricing, cart drawer, and WhatsApp links). It is linked at the bottom of `<body>` so all HTML elements exist before the script runs.

---

## Full Code Explanation (What Happens and Why)

### 1. HTML (`index.html`)
- **`<head>`**: Sets UTF-8 encoding, mobile `viewport`, page title, favicon, and links `css/style.css`.
- **Navbar (`<header class="site-nav">`)**: Fixed top bar with brand link, section links (`#home` to `#visit`), cart button showing live count `<span id="cartCount">`, quick `Reserve` link, and a hamburger `<button id="menuBtn">` shown only on smaller screens.
- **Hero (`#home`)**: Full-height banner using `hero.jpg` with a dark gradient overlay (`.hero__shade`) so cream text stays readable on top of the photo.
- **Marquee (`.marquee`)**: Repeats café keywords twice inside `.marquee__track` so a pure CSS `@keyframes` animation loops seamlessly with zero JavaScript.
- **Story & Process (`#story`)**: Light cream section contrasting with dark sections. Uses a two-column text + overlapping photos layout and a 4-step `<ol class="process">` list (`Source`, `Roast`, `Extract`, `Serve`).
- **Bestsellers (`#menu`) & Today's Specials (`#specials`)**: Three signature coffee cards plus a horizontally scrollable row of featured picks. Each button calls `addToCart(...)` directly.
- **Full Menu (`#full-menu`)**: All 18 items across 5 categories (`Coffee`, `Brunch`, `Pastry`, `Sweet`, `Tea`), each with its own image and a `data-category` attribute (e.g., `data-category="coffee"`) used by `filterMenu()`. Every card has a `Details` button calling `openDetails(...)` and a `+` button calling `addToCart(...)`.
- **Custom Drink Builder (`#builder`)**: Live preview card on the left and a form on the right. Each `<option>` and extra checkbox stores its extra cost in `data-price` (and base drink stores its preview image in `data-img`), so `updateBuilder()` can compute the exact price immediately.
- **Gallery (`#gallery`)**: 8 `<figure>` cards with `<img>` and `<figcaption>` arranged in a masonry-style 12-column CSS Grid on desktop.
- **Rituals (`#rituals`)**: Numbered experience rows (`Tasting Flight`, `Home Brew Class`, `Private Table`) linking to `#visit`.
- **FAQ (`#faq`)**: Built using native HTML `<details>` and `<summary>` tags, so questions open and close automatically without writing any JavaScript.
- **Visit & Reservation (`#visit`)**: Two-column layout with café details (`<dl>`), opening hours (`<table>`), and the reservation `<form>`. `onsubmit="return submitReservation(event)"` runs JS validation before opening WhatsApp; `novalidate` disables default browser bubbles so our custom error messages display neatly.
- **Footer**: Outlined brand wordmark, quick links, Bahria University course info, and all 4 group members with roll numbers.
- **Popup Modal (`#detailModal`), Cart Drawer (`#cartDrawer`), & Toast (`#toast`)**: Hidden overlays revealed by adding the CSS class `.is-open` (or `.is-show` for the toast).

### 2. CSS (`css/style.css`)
- **`:root` Variables**: Defines `--espresso` (`#211713`), `--coffee` (`#493126`), `--caramel` (`#B58A63`), `--caramel-deep` (`#8A5F3B`), `--cream` (`#F5EBDD`), `--beige` (`#D8B994`), `--serif`, and `--sans`. Changing one variable updates the whole website.
- **Global Reset & Smooth Scroll**: `box-sizing: border-box` stops padding from breaking widths. `scroll-behavior: smooth` makes anchor links (`#menu`, `#story`) glide smoothly without JS, and `scroll-padding-top: 72px` stops the fixed navbar from covering headings.
- **Alternating Section Themes**: `.sec--cream`, `.sec--espresso`, and `.sec--coffee` give visual rhythm. On cream backgrounds, `.sec--cream .label` switches caramel text to darker `--caramel-deep` for readable contrast.
- **Flexbox vs CSS Grid**:
  - **Flexbox** is used for 1-dimensional rows (`nav`, `nav-links`, `filter-bar`, `specials-row`, card footers).
  - **CSS Grid** is used for 2-dimensional multi-column layouts (`story`, `process`, `cards`, `menu-grid`, `builder`, `gal-grid`, `faq`, `visit`).
- **Pure CSS Effects**: Hover lifts (`transform: translateY`), underline animation (`.nav-links a::after` with `scaleX`), image zoom (`.g:hover img`), marquee loop (`@keyframes marquee`), and `object-fit: cover` so photos fill cards without stretching.
- **Responsive Design (`@media`)**:
  - `max-width: 950px` (tablet): turns nav links into a dropdown toggled by `.menu-btn`, stacks two-column sections vertically, reduces grids to 2 columns, and turns the masonry gallery into a clean 2-column grid.
  - `max-width: 640px` (phone): stacks cards, menu, process, and form rows into a single column and adjusts the hero overlay for vertical readability.
  - `prefers-reduced-motion: reduce`: turns off animations/transitions for users who disable motion in their OS settings.

### 3. JavaScript (`js/main.js`)
Every function uses simple beginner-friendly JS (`var`, arrays, `for` loops, `if/else`, `document.getElementById`).

| Function / Block | What It Does & Why It Exists |
| --- | --- |
| `WHATSAPP_NUMBER`, `cart`, `toastTimer` | Stores the café's WhatsApp number, the array of ordered items (`{ name, price, details, qty }`), and the timer for hiding the toast popup. |
| `handleScroll()` | Adds `.is-scrolled` to the navbar when `window.scrollY > 60` so it gets a solid dark background while scrolling over light sections. |
| Mobile menu listeners | Toggles `.is-open` on `#navLinks` and `#menuBtn` when clicked, updates `aria-expanded` for accessibility, and auto-closes the menu when any nav link is clicked. |
| `filterMenu(category, clickedBtn)` | Highlights the clicked filter button (`.is-active`), loops through every `.mcard`, checks its `data-category`, and toggles `.is-hidden` to show only matching items. |
| `openDetails(...)` / `closeDetails()` | Fills `#detailModal` with the clicked item's category, title, description, ingredients, price, and photo, connects its `Add to order` button, and toggles `.is-open`. |
| `updateBuilder()` / `addCustomCup()` | Reads selected drink, milk, size, sweetness, and checked extras from the form, adds `data-price` values using `parseFloat()`, updates the preview card image/title/price, and lets `addCustomCup()` send that exact object to the cart. |
| `openCart()` / `closeCart()` | Shows or hides the right-side order drawer (`#cartDrawer`) using `.is-open`. |
| `addToCart(name, price, details)` | Loops through `cart`: if an identical item (`name` + `details`) already exists, increments its `qty`; otherwise pushes a new item object into `cart`. Calls `updateCartDisplay()` and `showToast()`. |
| `changeQty(index, amount)` / `removeItem(index)` / `clearCart()` | Updates an item's quantity by `+1` or `-1` (removes it with `splice` if quantity drops to `0`), deletes a single item, or resets `cart = []`. |
| `updateCartDisplay()` | Clears `#cartList`, rebuilds each `<li>` from `cart`, sums `total` and `count`, toggles the empty-cart message, and updates `#cartTotal` and `#cartCount`. |
| `sendOrderWhatsApp()` | Prevents empty orders, reads the selected `Pickup`/`Dine-in` radio button and optional note, formats a clean text receipt, encodes it with `encodeURIComponent()`, and opens `https://wa.me/...` in a new tab. |
| `submitReservation(event)` | Calls `event.preventDefault()` to stop page reload, validates name (`>= 2` chars), date, and time, displays inline red messages if invalid, otherwise opens WhatsApp with the formatted booking message. |
| `showToast(text)` | Displays a short notification banner for `2.5` seconds and resets the timer if multiple items are added quickly. |
| Backdrop, `Escape` & `min` date helpers | Closes the modal/drawer when clicking outside the panel or pressing `Escape`, blocks past dates on `#rDate`, and initializes navbar, builder, and cart on page load. |

---

## Team Module Breakdown (For Viva Preparation)

### 1. Abdullah — `02-131262-120` (Team Lead)
- **Owns:** Project coordination, overall integration, HTML structure, Navigation bar, Hero section, Scroll effect, and Mobile menu.
- **Files / Sections to Know:**
  - `index.html`: `<head>`, `<header id="navbar">`, `<section id="home">`, `<footer>`, and `<script src="js/main.js">`.
  - `css/style.css`: `:root` variables, `.site-nav`, `.nav-links`, `.menu-btn`, `.hero`, `.hero__shade`, `.marquee`.
  - `js/main.js`: `handleScroll()`, mobile menu click listener, link auto-close loop, and page initialization at the bottom of the file.
- **Likely Viva Questions:**
  - *Why is `<script>` placed at the bottom of `<body>`?* So all HTML elements load first; otherwise `getElementById()` returns `null`.
  - *How does the navbar stay on top and change color on scroll?* `position: fixed` pins it to the top, and `handleScroll()` adds `.is-scrolled` when `window.scrollY > 60`.
  - *How does the hero text stay readable over the photo?* `.hero__shade` places a dark `linear-gradient` overlay between the image and the text.

---

### 2. Malik Zarrar Haider Awan — `02-131262-054`
- **Owns:** Bestsellers, Today's Specials, Full Menu (18 items), Category Filters, and Item Details Popup Modal.
- **Files / Sections to Know:**
  - `index.html`: `#menu`, `#specials`, `#full-menu`, `.filter-bar`, `#menuGrid` (all `data-category` attributes), and `#detailModal`.
  - `css/style.css`: `.cards`, `.specials-row`, `.filter-bar`, `.chip`, `.menu-grid`, `.mcard`, `.is-hidden`, `.modal-bg`, `.modal-box`.
  - `js/main.js`: `filterMenu(category, clickedBtn)`, `openDetails(...)`, `closeDetails()`, and clicking the modal backdrop / `Escape` to close.
- **Likely Viva Questions:**
  - *How does category filtering work without a database?* Each card has `data-category="..."`. `filterMenu()` compares it to the clicked button and toggles `.is-hidden` (`display: none`).
  - *How does one modal work for all 18 menu items?* Every card passes its own name, price, description, ingredients, and image path into `openDetails()`, which swaps the modal's content dynamically.
  - *How does Today's Specials scroll sideways without JS?* CSS Flexbox with `overflow-x: auto` and fixed `flex: 0 0 280px` cards.

---

### 3. Muneeb Ullah — `02-131262-026`
- **Owns:** Custom Drink Builder, Cart/Order Drawer, Quantity Controls, Total Calculation, and WhatsApp Order Flow.
- **Files / Sections to Know:**
  - `index.html`: `#builder` (preview card + form with `data-price` / `data-img`) and `#cartDrawer` (`#cartList`, `orderMode` radios, `#cartNote`, `#cartTotal`).
  - `css/style.css`: `.builder`, `.builder__preview`, `.check-group`, `.drawer-bg`, `.drawer-panel`, `.cart-item`, `.toast`.
  - `js/main.js`: `cart`, `updateBuilder()`, `addCustomCup()`, `openCart()`, `closeCart()`, `addToCart()`, `changeQty()`, `removeItem()`, `clearCart()`, `updateCartDisplay()`, `sendOrderWhatsApp()`, `showToast()`.
- **Likely Viva Questions:**
  - *Why use `parseFloat()` in the drink builder?* HTML `data-price` values are read as text strings; `parseFloat()` converts them to decimal numbers so they add mathematically instead of joining as text.
  - *What happens if you add the same item twice?* `addToCart()` checks both `name` and `details`; if both match, it increments `qty` instead of creating a duplicate row.
  - *How does the WhatsApp checkout work?* It builds a text summary, encodes spaces/newlines with `encodeURIComponent()`, and opens `https://wa.me/<number>?text=<message>`.

---

### 4. Hasnain Haider — `02-131262-121`
- **Owns:** Brand Story & 4-Step Process, Image Gallery, Café Rituals, FAQ Accordion, Contact/Hours, Reservation Form Validation, and Responsive CSS.
- **Files / Sections to Know:**
  - `index.html`: `#story` (including `<ol class="process">`), `#gallery`, `#rituals`, `#faq`, `#visit`, and `#reserveForm`.
  - `css/style.css`: `.story`, `.photo-float`, `.process`, `.gal-grid` (`.g--a` to `.g--h`), `.rituals`, `.faq`, `.accordion`, `.visit`, `.reserve`, `.field`, and both `@media` breakpoints (`950px`, `640px`).
  - `js/main.js`: `submitReservation(event)` and setting `min` on `#rDate` so past dates cannot be selected.
- **Likely Viva Questions:**
  - *How does the FAQ open and close with zero JS?* Native HTML `<details>` and `<summary>` elements handle open/close state automatically.
  - *Why is `event.preventDefault()` needed in `submitReservation()`?* Without it, submitting the form reloads the page before JavaScript can validate inputs or open WhatsApp.
  - *How does the site become mobile-friendly?* CSS `@media` queries reduce multi-column grids to 2 columns on tablets (`<= 950px`) and 1 column on phones (`<= 640px`).

---

## Notes & Limitations
- **Front-end only:** No backend server, database, or online payment gateway is used; orders and reservations are prepared client-side and sent via WhatsApp.
- **Placeholder contact details:** Replace `WHATSAPP_NUMBER = "923001234567"` in `js/main.js` and the address/email/phone in `index.html` before any live deployment.
- **Images:** Coffee, hero, story, and gallery images are generated stand-in images from the project draft; the 11 brunch, pastry, sweet, and tea images were generated to fill every menu and specials slot with matching dark-roast café photography.
- **Bootstrap:** Not included in this simplified student version so the project works offline and avoids CDN/CSS complexity while keeping HTML, CSS, and basic JS easy to understand and defend in the viva.
