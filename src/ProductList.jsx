import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice.jsx';
import './App.css';

// Houseplants for sale, grouped into three categories with
// six unique houseplants in each category.
const plantCategories = [
  {
    category: 'Air Purifying Plants',
    plants: [
      {
        id: 1,
        name: 'Snake Plant',
        price: 15,
        image:
          'https://images.unsplash.com/photo-1499002238440-d264edd596ec?auto=format&fit=crop&w=600&q=80',
        description:
          'A hardy plant that filters indoor air and needs very little water.',
      },
      {
        id: 2,
        name: 'Peace Lily',
        price: 18,
        image:
          'https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?auto=format&fit=crop&w=600&q=80',
        description:
          'Elegant white blooms that help remove toxins from the air.',
      },
      {
        id: 3,
        name: 'Spider Plant',
        price: 12,
        image:
          'https://images.unsplash.com/photo-1470058869958-2a77ade41c02?auto=format&fit=crop&w=600&q=80',
        description:
          'Fast-growing trailing plant, perfect for shelves and hanging pots.',
      },
      {
        id: 4,
        name: 'Aloe Vera',
        price: 14,
        image:
          'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&w=600&q=80',
        description:
          'A succulent known for its soothing gel and air-cleaning leaves.',
      },
      {
        id: 5,
        name: 'Boston Fern',
        price: 20,
        image:
          'https://images.unsplash.com/photo-1611211232932-da3113c5b960?auto=format&fit=crop&w=600&q=80',
        description:
          'Lush, feathery fronds that add humidity and freshness indoors.',
      },
      {
        id: 6,
        name: 'Monstera Deliciosa',
        price: 25,
        image:
          'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=600&q=80',
        description:
          'Large split leaves that make a bold statement in any room.',
      },
    ],
  },
  {
    category: 'Aromatic Fragrant Plants',
    plants: [
      {
        id: 7,
        name: 'Lavender',
        price: 16,
        image:
          'https://images.unsplash.com/photo-1502977249166-824b3a8a4d6d?auto=format&fit=crop&w=600&q=80',
        description:
          'Purple flower spikes with a calming, relaxing fragrance.',
      },
      {
        id: 8,
        name: 'Jasmine',
        price: 19,
        image:
          'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=600&q=80',
        description:
          'Sweet-scented white flowers that perfume the whole room.',
      },
      {
        id: 9,
        name: 'Rosemary',
        price: 11,
        image:
          'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=600&q=80',
        description:
          'A fragrant herb for the kitchen window and your cooking.',
      },
      {
        id: 10,
        name: 'Mint',
        price: 9,
        image:
          'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=600&q=80',
        description:
          'Fresh, fast-growing leaves for teas, drinks, and desserts.',
      },
      {
        id: 11,
        name: 'Gardenia',
        price: 22,
        image:
          'https://images.unsplash.com/photo-1520763185298-1b434c919102?auto=format&fit=crop&w=600&q=80',
        description:
          'Glossy leaves and richly scented creamy-white flowers.',
      },
      {
        id: 12,
        name: 'Eucalyptus',
        price: 17,
        image:
          'https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=600&q=80',
        description:
          'Silvery-green leaves with a clean, refreshing scent.',
      },
    ],
  },
  {
    category: 'Flowering Plants',
    plants: [
      {
        id: 13,
        name: 'Orchid',
        price: 28,
        image:
          'https://images.unsplash.com/photo-1457089328109-e5d9bd499191?auto=format&fit=crop&w=600&q=80',
        description:
          'Exotic, long-lasting blooms that look elegant anywhere.',
      },
      {
        id: 14,
        name: 'Rose Plant',
        price: 24,
        image:
          'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=600&q=80',
        description: 'Classic roses that bring colour and romance indoors.',
      },
      {
        id: 15,
        name: 'Sunflower',
        price: 13,
        image:
          'https://images.unsplash.com/photo-1494972308805-463bc619d34e?auto=format&fit=crop&w=600&q=80',
        description: 'Bright yellow flowers that follow the sun and lift moods.',
      },
      {
        id: 16,
        name: 'Hibiscus',
        price: 21,
        image:
          'https://images.unsplash.com/photo-1521336575822-6da63fb45455?auto=format&fit=crop&w=600&q=80',
        description:
          'Large tropical flowers in warm, vibrant colours.',
      },
      {
        id: 17,
        name: 'African Violet',
        price: 15,
        image:
          'https://images.unsplash.com/photo-1466781783364-36c955e42a7f?auto=format&fit=crop&w=600&q=80',
        description:
          'Small velvety leaves with clusters of purple blooms.',
      },
      {
        id: 18,
        name: 'Anthurium',
        price: 26,
        image:
          'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?auto=format&fit=crop&w=600&q=80',
        description:
          'Glossy heart-shaped flowers that bloom for months.',
      },
    ],
  },
];

function ProductList({ onNavigate }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  // Total number of items in the cart, shown on the cart icon.
  const totalCartQuantity = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  const isPlantInCart = (plantId) =>
    cartItems.some((item) => item.id === plantId);

  // Add the selected plant to the shopping cart (Redux).
  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  return (
    <div className="product-list-page">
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
            className="active-link"
            onClick={(event) => {
              event.preventDefault();
              onNavigate('plants');
            }}
          >
            Plants
          </a>
          <a
            href="#cart"
            className="cart-link"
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
            <span className="cart-count">{totalCartQuantity}</span>
            Cart
          </a>
        </nav>
      </header>

      <main className="product-list">
        <h1>Our Houseplants</h1>
        {plantCategories.map((group) => (
          <section key={group.category} className="plant-category">
            <h2>{group.category}</h2>
            <div className="plant-grid">
              {group.plants.map((plant) => {
                const addedToCart = isPlantInCart(plant.id);
                return (
                  <article key={plant.id} className="plant-card">
                    <img
                      src={plant.image}
                      alt={plant.name}
                      className="plant-thumbnail"
                    />
                    <h3 className="plant-name">{plant.name}</h3>
                    <p className="plant-description">{plant.description}</p>
                    <p className="plant-price">${plant.price}</p>
                    <button
                      type="button"
                      className="add-to-cart-button"
                      disabled={addedToCart}
                      onClick={() => handleAddToCart(plant)}
                    >
                      {addedToCart ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                  </article>
                );
              })}
            </div>
          </section>
        ))}
      </main>
    </div>
  );
}

export default ProductList;
