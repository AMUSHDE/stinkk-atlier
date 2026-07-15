import React from 'react';
import { useCart } from '../../../hooks/useCart';
import CartItem from '../../../components/shop/CartItem';
import { Button } from '../../../components/ui/Button';

const CartPage = () => {
  const { cartItems, totalAmount, clearCart } = useCart();

  return (
    <div className="container">
      <h1 className="page-title">Your Cart</h1>
      {cartItems.length === 0 ? (
        <p className="empty-cart-message">Your cart is currently empty.</p>
      ) : (
        <div className="cart-items">
          {cartItems.map(item => (
            <CartItem key={item.id} item={item} />
          ))}
          <div className="cart-summary">
            <h2 className="total-amount">Total: ${totalAmount.toFixed(2)}</h2>
            <Button onClick={clearCart}>Clear Cart</Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;