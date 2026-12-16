# Paradise Nursery

**Paradise Nursery** is a houseplant shopping application built with React and
Redux. It is the final project for the IBM course *Developing Front-End Apps
with React* on Coursera.

The application lets you browse a variety of houseplants, add them to a
shopping cart, adjust the quantity of each plant in the cart, and see the
total number of plants and the total cost before checkout.

## Live Demo

https://saboordevv.github.io/paradise-nursery/

## Features

- **Landing page** with a background image, the company name, a paragraph
  about Paradise Nursery, and a **Get Started** button that opens the product
  listing page.
- **Product listing page** with 18 unique houseplants grouped into three
  categories (Air Purifying Plants, Aromatic Fragrant Plants, and Flowering
  Plants) — six plants per category. Each plant shows a thumbnail image, its
  name, its price, and an **Add to Cart** button that becomes disabled after
  the plant is added.
- **Header / navbar** on the product listing and shopping cart pages with
  navigation links to Home, Plants, and Cart, plus a shopping cart icon whose
  number updates dynamically with the total number of items in the cart.
- **Shopping cart page** showing each plant type in the cart with its
  thumbnail, name, and unit price, the total cost for each plant, increase
  and decrease quantity buttons, a delete button for each item, the total
  number of plants, the total cost of all items, a **Continue Shopping**
  button, and a **Checkout** button that displays a "Coming Soon" message.
- **Redux state management** for the shopping cart using Redux Toolkit
  (`CartSlice.jsx`) and React Redux.

## Tech Stack

- React
- Redux Toolkit + React Redux
- Vite
- CSS

## Project Structure

```text
paradise-nursery/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── AboutUs.jsx      # Details about the company
    ├── App.css          # Styles, including the landing page background image
    ├── App.jsx          # Landing page with company name and Get Started button
    ├── CartItem.jsx     # Shopping cart page
    ├── CartSlice.jsx    # Redux slice for the shopping cart
    ├── ProductList.jsx  # Product listing page with plant categories
    ├── index.css
    ├── main.jsx
    └── store.js         # Redux store
```

## Run Locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Author

Abdul Saboor — BS Computer Science, The Islamia University of Bahawalpur.
