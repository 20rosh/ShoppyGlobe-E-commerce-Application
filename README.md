# ROSE 🛍️ ShoppyGlobe – E-commerce Application

**An Amazon-inspired E-commerce Web Application built using React and Vite.**

ShoppyGlobe is a modern, responsive e-commerce application that allows users to explore products, search for items, view product details, manage their shopping cart, and complete a dummy checkout process.

The application is developed using React, Vite, Redux, and React Router, with product data fetched from the DummyJSON API.

## 🌐 Live Demo

**Live Website:** [Visit ShoppyGlobe](https://20rosh.github.io/ShoppyGlobe-E-commerce-Application/)

**GitHub Repository:** [ShoppyGlobe-E-commerce-Application](https://github.com/20rosh/ShoppyGlobe-E-commerce-Application)

## ✨ Features

### 1. Home Page
- Displays a collection of products fetched from an API.
- Attractive and responsive user interface.
- Search products by name.
- Browse products through the product listing section.

### 2. Product Listing
- Displays products in a responsive grid layout.
- Shows product images, names, prices, and ratings.
- Supports product searching and filtering.
- Uses reusable ProductItem components.

### 3. Product Details
- Displays detailed information about a selected product.
- Uses dynamic routing to identify products.
- Fetches product details based on the product ID.
- Includes an Add to Cart option.

### 4. Shopping Cart
- Displays all added products.
- Allows users to increase or decrease product quantities.
- Prevents product quantity from going below 1.
- Allows users to remove products.
- Displays the cart summary.

### 5. Checkout
- Provides a dummy checkout form to collect customer details.
- Displays an order summary.
- Includes a Place Order button.
- Displays an order confirmation message.
- Clears the cart after successful order placement and redirects to the Home page.

### 6. Navigation and Routing
- React Router for page navigation.
- Dynamic routes for individual product details.
- Separate Home, About, Product Detail, Cart, and Checkout pages.
- Custom 404 Not Found page.

### 7. Additional Features
- Redux for centralized cart and search state management.
- Custom React hook for product data fetching.
- Error handling for API requests.
- Lazy loading and code splitting.
- Lazy loading for images.
- Responsive design for different screen sizes.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Building user interfaces |
| Vite | Development environment and build tool |
| JavaScript (ES6+) | Application logic |
| Redux | State management |
| React Router DOM | Application routing |
| React Hooks | Managing component state and lifecycle |
| CSS3 | Styling and responsive layouts |
| DummyJSON API | Fetching product data |
| Git & GitHub | Version control and project hosting |
| GitHub Actions | Automated deployment |

## 🔗 API Integration

Product data is fetched from the DummyJSON API.

**API Endpoint:**

https://dummyjson.com/products

**Single Product Endpoint:**

https://dummyjson.com/products/{id}

The application uses `useEffect` and a custom React hook to fetch product data and manage loading and error states.

## 📂 Project Structure

```text
shoppyGlobe/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── ProductList.jsx
│   │   ├── ProductItem.jsx
│   │   ├── CartItem.jsx
│   │   ├── SearchBar.jsx
│   │   └── Footer.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── ProductDetail.jsx
│   │   ├── CartPage.jsx
│   │   ├── CheckoutPage.jsx
│   │   └── NotFound.jsx
│   │
│   ├── redux/
│   │   ├── store.js
│   │   ├── cartSlice.js
│   │   └── selectors.js
│   │
│   ├── hooks/
│   │   └── useList.js
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── .github/
│   └── workflows/
│       └── deploy-pages.yml
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

*Note: Adjust the file and folder names above if they differ from your final project structure.*

## ⚙️ Installation and Setup

Follow these steps to run the project locally.

### 1. Clone the repository

```bash
git clone https://github.com/20rosh/ShoppyGlobe-E-commerce-Application.git
```

### 2. Navigate to the project folder

```bash
cd ShoppyGlobe-E-commerce-Application
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Open in browser

Visit the local URL displayed in your terminal, usually:

```text
http://localhost:5173/
```

## 🏗️ Production Build

To create an optimized production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## 🚀 Deployment

The application is deployed using **GitHub Pages** with GitHub Actions.

The deployment workflow automatically:
1. Checks out the repository.
2. Sets up Node.js.
3. Installs project dependencies.
4. Builds the Vite application.
5. Uploads the production `dist` folder.
6. Deploys the application to GitHub Pages.

**Live URL:** https://20rosh.github.io/ShoppyGlobe-E-commerce-Application/

## 📌 Future Improvements

- User authentication and registration.
- Payment gateway integration.
- Wishlist functionality.
- Product reviews and ratings.
- Order history.
- Backend integration and database support.

## 👩‍💻 Author

**Roshani Singh**

B.Tech – Computer Science and Engineering (2022-2026)

**GitHub:** [20rosh](https://github.com/20rosh)

**LinkedIn:** [Roshani Singh](https://linkedin.com/in/roshanisingh2005)

---

⭐ If you find this project useful, consider giving the repository a star!

**Thank you for visiting ShoppyGlobe!**
