import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice.jsx';
import './App.css';

// Shopping cart page for Paradise Nursery.
function CartItem({ onNavigate }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const [checkoutMessage, setCheckoutMessage] = useState('');

  // Total number of plants in the cart.
  const totalPlants = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  // Total cost of all items in the cart.
  const calculateTotalAmount = () =>
    cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  const totalAmount = calculateTotalAmount();

  // Increase the quantity of a plant type by one.
  const handleIncrement = (item) => {
    dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }));
  };

  // Decrease the quantity of a plant type by one.
  // Decreasing below one removes the plant from the cart.
  const handleDecrement = (item) => {
    dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }));
  };

  // Delete a plant type from the cart.
  const handleDelete = (item) => {
    dispatch(removeItem(item.id));
  };

  const handleCheckout = () => {
    setCheckoutMessage('Coming Soon');
    alert('Coming Soon');
  };

  const handleContinueShopping = () => {
    onNavigate('plants');
  };

  return (
    <div className="cart-page">
      {/* Header / navbar: navigation to Home, Plants, and Cart,
          with a shopping cart icon showing the total item count. */}
      <header className="navbar">
        <div className="navbar-brand">Paradise Nursery</div>
        <nav className="navbar-links">
          <a
            href="#home"
            onClick={(event) => {
              event.preventDefault();
              onNavigate('home');
            }}
          >
            Home
          </a>
          <a
            href="#plants"
            onClick={(event) => {
              event.preventDefault();
              onNavigate('plants');
            }}
          >
            Plants
          </a>
          <a
            href="#cart"
            className="cart-link active-link"
            onClick={(event) => {
              event.preventDefault();
              onNavigate('cart');
            }}
          >
            <svg
              className="cart-icon"
              viewBox="0 0 24 24"
              width="26"
              height="26"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-label="Shopping Cart"
            >
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            <span className="cart-count">{totalPlants}</span>
            Cart
          </a>
        </nav>
      </header>

      <main className="cart-content">
        <h1>Shopping Cart</h1>

        <div className="cart-summary">
          <p className="total-plants">
            Total Plants in Cart: <strong>{totalPlants}</strong>
          </p>
          <p className="total-cost">
            Total Cost: <strong>${totalAmount}</strong>
          </p>
        </div>

        {cartItems.length === 0 ? (
          <p className="empty-cart">
            Your cart is empty. Add some beautiful houseplants to get started!
          </p>
        ) : (
          <div className="cart-items">
            {cartItems.map((item) => (
              <article key={item.id} className="cart-item">
                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-item-thumbnail"
                />
                <div className="cart-item-details">
                  <h3 className="cart-item-name">{item.name}</h3>
                  <p className="cart-item-unit-price">
                    Unit Price: ${item.price}
                  </p>
                  <div className="quantity-controls">
                    <button
                      type="button"
                      className="quantity-button decrease-button"
                      aria-label={`Decrease quantity of ${item.name}`}
                      onClick={() => handleDecrement(item)}
                    >
                      -
                    </button>
                    <span className="quantity">{item.quantity}</span>
                    <button
                      type="button"
                      className="quantity-button increase-button"
                      aria-label={`Increase quantity of ${item.name}`}
                      onClick={() => handleIncrement(item)}
                    >
                      +
                    </button>
                  </div>
                  <p className="cart-item-total">
                    Total: ${item.price * item.quantity}
                  </p>
                  <button
                    type="button"
                    className="delete-button"
                    onClick={() => handleDelete(item)}
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {checkoutMessage && (
          <p className="checkout-message">{checkoutMessage}</p>
        )}

        <div className="cart-actions">
          <button
            type="button"
            className="continue-shopping-button"
            onClick={handleContinueShopping}
          >
            Continue Shopping
          </button>
          <button
            type="button"
            className="checkout-button"
            onClick={handleCheckout}
          >
            Checkout
          </button>
        </div>
      </main>
    </div>
  );
}

export default CartItem;
