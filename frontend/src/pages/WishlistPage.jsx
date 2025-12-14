import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import FeedbackMessage from '../components/FeedbackMessage.jsx';
import Loader from '../components/Loader.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import api from '../services/api.js';

const WishlistPage = () => {
  const { isAuthenticated, wishlistItems, refreshWishlist, refreshCart } = useAuth();
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState({ message: '', type: 'success' });
  const navigate = useNavigate();

  useEffect(() => {
    const hydrate = async () => {
      if (isAuthenticated) {
        setLoading(true);
        await refreshWishlist();
        setLoading(false);
      }
    };
    hydrate();
  }, [isAuthenticated, refreshWishlist]);

  const handleRemove = async (itemId) => {
    try {
      await api.delete(`wishlist/${itemId}/`);
      await refreshWishlist();
      setFeedback({ message: 'Removed from wishlist.', type: 'warning' });
    } catch {
      setFeedback({ message: 'Unable to update wishlist. Please try again.', type: 'danger' });
    }
  };

  const handleAddToCart = async (productId) => {
    try {
      await api.post('cart/', { product_id: productId, quantity: 1 });
      await Promise.all([refreshCart(), refreshWishlist()]);
      setFeedback({ message: 'Moved to cart successfully.', type: 'success' });
      navigate('/cart');
    } catch {
      setFeedback({ message: 'Unable to move item to cart. Please try again.', type: 'danger' });
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="container py-5 text-center">
        <h1 className="h3 mb-3">Sign in to build your wishlist</h1>
        <p className="text-muted mb-4">Save products you love and access them across any device.</p>
        <Link to="/signin" className="btn btn-primary">
          Sign In
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <h1 className="h2 mb-4">Your Wishlist</h1>
      <FeedbackMessage
        type={feedback.type}
        message={feedback.message}
        onClose={() => setFeedback({ message: '', type: 'success' })}
      />

      {loading ? (
        <div className="d-flex justify-content-center py-5">
          <Loader />
        </div>
      ) : wishlistItems.length === 0 ? (
        <div className="text-center py-5">
          <p className="text-muted mb-4">Your wishlist is waiting for new discoveries.</p>
          <Link to="/products" className="btn btn-outline-primary">
            Explore Products
          </Link>
        </div>
      ) : (
        <div className="row g-4">
          {wishlistItems.map((item) => (
            <div key={item.id} className="col-sm-6 col-lg-4">
              <div className="card h-100 shadow-sm">
<img
  src={
    item.product.image_url
      ? item.product.image_url
      : 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80'
  }
  className="card-img-top"
  alt={item.product.name}
  style={{ height: '220px', objectFit: 'cover' }}
/>

                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{item.product.name}</h5>
                  <p className="text-muted small">{item.product.category?.name}</p>
                  <p className="fw-semibold mt-auto">Rs. {Number(item.product.price).toFixed(2)}</p>
                  <div className="d-flex gap-2 mt-3">
                    <button
                      type="button"
                      className="btn btn-outline-secondary flex-grow-1"
                      onClick={() => handleRemove(item.id)}
                    >
                      Remove
                    </button>
                    <button
                      type="button"
                      className="btn btn-primary flex-grow-1"
                      onClick={() => handleAddToCart(item.product.id)}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default WishlistPage;

