import React, { useState } from 'react';
import AboutUs from './AboutUs.jsx';
import ProductList from './ProductList.jsx';
import CartItem from './CartItem.jsx';
import './App.css';

// Paradise Nursery landing page.
// The app has three pages: the landing page (home), the product
// listing page (plants), and the shopping cart page (cart).
function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const handleGetStarted = () => {
    setCurrentPage('plants');
  };

  if (currentPage === 'plants') {
    return <ProductList onNavigate={setCurrentPage} />;
  }

  if (currentPage === 'cart') {
    return <CartItem onNavigate={setCurrentPage} />;
  }

  return (
    <div className="landing-page">
      <div className="landing-content">
        <h1 className="company-name">Paradise Nursery</h1>
        <p className="landing-tagline">Where Green Meets Serenity</p>
        <AboutUs />
        <button
          type="button"
          className="get-started-button"
          onClick={handleGetStarted}
        >
          Get Started
        </button>
      </div>
    </div>
  );
}

export default App;
