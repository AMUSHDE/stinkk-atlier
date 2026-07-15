import React from 'react';
import { useCart } from '../../../hooks/useCart';
import { useAuth } from '../../../hooks/useAuth';
import Button from '../../../components/ui/Button';

const CheckoutPage = () => {
  const { cartItems, totalAmount } = useCart();
  const { user } = useAuth();

  const handleCheckout = () => {
    // Implement checkout logic here
  };

  return (
    <div className="checkout-container">
      <h1 className="checkout-title">Checkout</h1>
      {user ? (
        <div className="checkout-details">
          <h2 className="checkout-subtitle">Your Cart</h2>
          <ul className="cart-items">
            {cartItems.map((item) => (
              <li key={item.id} className="cart-item">
                <span className="item-name">{item.name}</span>
                <span className="item-price">${item.price}</span>
              </li>
            ))}
          </ul>
          <div className="total-amount">
            <span>Total:</span>
            <span>${totalAmount}</span>
          </div>
          <Button onClick={handleCheckout}>Complete Purchase</Button>
        </div>
      ) : (
        <p>Please log in to proceed with the checkout.</p>
      )}
    </div>
  );
};

export default CheckoutPage;