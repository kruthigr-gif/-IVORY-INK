# IVORY & INK — Fashion E-Commerce Website

<p align="center">
  <strong>An Elegant Digital Storefront for Modern Fashion.</strong>
</p>

<p align="center">
  A responsive fashion e-commerce website that brings together elegant design, interactive product browsing, shopping cart management, and a seamless checkout experience.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" />
  <img src="https://img.shields.io/badge/LocalStorage-Browser-orange?style=for-the-badge" />
</p>

---

## 🎬 Project Demo

<p align="center">
  <a href="https://github.com/kruthigr-gif/-IVORY-INK/blob/main/20261210-0741-00.1756932.mp4">
    <img src="https://img.shields.io/badge/▶_WATCH_PROJECT_DEMO-MP4-b49b66?style=for-the-badge&logoColor=white" alt="Watch the project demo" />
  </a>
</p>

**[Open the project demo on GitHub](https://github.com/kruthigr-gif/-IVORY-INK/blob/main/20261210-0741-00.1756932.mp4)** — GitHub will display the video player when the file is opened.

---

## ✨ Overview

**IVORY & INK** is a fashion-focused e-commerce website designed to deliver a premium online shopping experience through elegant aesthetics and interactive functionality.

The platform brings together three dedicated fashion collections — Women, Men, and Kids — allowing customers to explore clothing, view detailed product information, select available variations, and manage their shopping carts.

Built using HTML5, CSS3, and vanilla JavaScript, the project demonstrates the fundamental architecture and shopping workflow of an online fashion retail platform, supported by a database-system design concept.

From promotional landing pages to interactive product displays and checkout functionality, IVORY & INK aims to recreate the experience of shopping at a modern fashion boutique.

## 🎯 Key Features

### 🏬 1. Premium Homepage
- Elegant brand identity with a sophisticated visual theme.
- Promotional hero section with shopping call-to-action.
- Featured collections and seasonal promotions.
- Dedicated customer-benefit highlights.
- Organized navigation and footer sections.

### 👗 2. Multi-Category Shopping
Explore three dedicated shopping collections:

| Collection | Product Categories |
|---|---|
| Women | Traditional Wear, Dresses, Coats, Tops, Jeans |
| Men | Traditional Wear, Shirts, Jackets, Jeans |
| Kids | Girls' Wear, Boys' Wear, Dresses, Kurtis, Casual Wear |

### 🛍️ 3. Interactive Product Details
- Dedicated product-detail modal windows.
- Enlarged product images.
- Product descriptions and pricing.
- Color selection and size options.
- Add to Cart and Buy Now actions.
- Modal-based browsing without navigating away from the collection.

### 🛒 4. Dynamic Shopping Cart
- Add products to the shopping cart.
- Automatically increase quantities for existing products.
- Increase or decrease item quantities.
- Remove products from the cart.
- Automatically calculate item totals and cart value.
- Display a live cart item counter.
- Persist cart information using browser LocalStorage.

### 💳 5. Checkout System
- Dedicated checkout page.
- Dynamic order summary.
- Automatic subtotal calculation.
- Shipping charge calculation.
- Free shipping on orders above ₹1,000.
- Billing information collection.
- Basic form validation.
- Simulated order-processing and confirmation experience.

### 🔐 6. Login & Registration Interface
- Separate sign-in and registration forms.
- Email and password input validation.
- Password visibility toggle.
- Account creation interface.
- Google and Facebook social-login interface placeholders.

### 📱 7. Responsive User Interface
- Structured product grids.
- Interactive navigation dropdowns.
- Consistent typography and styling.
- Fashion-focused imagery.
- Responsive layouts for different screen sizes.

---

## 🧰 Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Website structure and page content |
| CSS3 | Styling, layouts, animations and responsive design |
| JavaScript | Shopping cart, interactions and checkout logic |
| LocalStorage | Browser-side cart persistence |
| Google Fonts | Typography and visual identity |
| Font Awesome | Interface icons and visual elements |

**Development approach:** Front-end development using vanilla JavaScript without a JavaScript framework.

## 📂 Project Structure

```text
IVORY-AND-INK/
│
├── index.html          # Main homepage
├── women.html          # Women's collection
├── men.html            # Men's collection
├── kids.html           # Kids' collection
├── login.html          # Login and registration
├── checkout.html       # Checkout and order summary
│
├── style.css           # Main website styling
├── script.js           # Interactive functionality
│
├── 20261210-0741-00.1756932.mp4
│                       # Project demonstration video
├── dbs project.txt     # Database system project documentation
│
└── README.md           # Project documentation
```

*The project directory contains local product and promotional image assets.*

## 🔄 Shopping Workflow

The website follows a simple end-to-end shopping journey:

```text
          HOMEPAGE
              |
              ▼
      SELECT COLLECTION
              |
       ┌──────┼──────┐
       ▼      ▼      ▼
     WOMEN   MEN    KIDS
       |      |      |
       └──────┼──────┘
              |
              ▼
       VIEW PRODUCT
              |
              ▼
       PRODUCT DETAILS
              |
       ┌──────┴──────┐
       ▼             ▼
   ADD TO CART    BUY NOW
       |             |
       ▼             |
   VIEW CART         |
       |             |
       └──────┬──────┘
              |
              ▼
          CHECKOUT
              |
              ▼
       BILLING DETAILS
              |
              ▼
       PLACE ORDER
              |
              ▼
       ORDER SUCCESS
```

## 🗄️ Database System Design

The project also explores the database architecture required to support a complete fashion e-commerce platform.

The proposed database design covers the following entities:

| Entity | Description |
|---|---|
| Customers | Customer profiles and account information |
| Products | Product names, descriptions, prices and stock |
| Categories | Women, Men and Kids collections |
| Brands | Product brand information |
| Cart Items | Products and quantities associated with carts |
| Orders | Customer purchases and order details |
| Payments | Payment methods and transaction information |
| Shipments | Shipping and delivery information |
| Wishlist | Saved products |
| Reviews | Customer feedback and ratings |

### Database Capabilities Envisioned
- Product and category management.
- Customer account management.
- Shopping cart and order relationships.
- Product filtering by size, color, style and availability.
- Payment and shipment tracking.
- Wishlist and review management.

**Note:** The database documentation represents the proposed database design. The current website is a front-end prototype and does not have a connected SQL database.

## 🚀 Getting Started

Run the project locally in a few simple steps.

**1. Clone the repository**

```bash
git clone https://github.com/YOUR-USERNAME/ivory-and-ink.git
```

**2. Navigate to the project directory**

```bash
cd ivory-and-ink
```

**3. Launch the website**

Open `index.html` in your browser.

Alternatively, use the Live Server extension in Visual Studio Code for a smoother development experience.

No additional package installation or build process is required.

## ⚙️ Implementation Notes

The project currently uses browser-side functionality to demonstrate the shopping experience.

- Shopping cart data is stored in LocalStorage.
- Checkout processing is simulated.
- Login and registration forms provide client-side validation.
- Social authentication buttons are interface placeholders.
- Product information is currently defined in the front-end pages.

**Production considerations:** A fully deployed e-commerce application would require a backend API, relational database, secure authentication, server-side order processing, inventory management, and a payment gateway.

## 🎓 Project Purpose

IVORY & INK demonstrates the application of core web development concepts alongside database-system planning in a practical e-commerce scenario.

It brings together user-interface design, interactive JavaScript functionality, browser storage, form validation, shopping workflows, and relational database concepts to model a modern online fashion retail experience.

## 👩‍💻 Author

**Kruthi G R**

B.Tech — Computer Science and Engineering

---

<p align="center">
  <strong>IVORY & INK</strong>
  <br/>
  <i>Where Elegance Meets Everyday Fashion.</i>
</p>

<p align="center">
  ⭐ If you like this project, consider giving the repository a star!
</p>
