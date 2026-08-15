import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';
import './App.css';

function CartItem({ onContinueShopping }) {
    const cart = useSelector(state => state.cart.items);
    const dispatch = useDispatch();

    // Calculate total amount for all products in the cart
    const calculateTotalAmount = () => {
        const total = cart.reduce((sum, item) => {
            const price = parseFloat(item.cost.replace('$', '')) || 0;
            return sum + price * item.quantity;
        }, 0);
        return total.toFixed(2);
    };

    // Calculate total cost based on quantity for an individual item
    const calculateTotalCost = (item) => {
        const price = parseFloat(item.cost.replace('$', '')) || 0;
        return (price * item.quantity).toFixed(2);
    };

    const handleIncrement = (item) => {
        dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
    };

    const handleDecrement = (item) => {
        if (item.quantity > 1) {
            dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
        } else {
            dispatch(removeItem(item.name));
        }
    };

    const handleRemove = (item) => {
        dispatch(removeItem(item.name));
    };

    const handleContinueShopping = (e) => {
        if (onContinueShopping) {
            onContinueShopping(e);
        }
    };

    const handleCheckoutShopping = () => {
        alert('Coming Soon! Thank you for shopping with Paradise Nursery.');
    };

    return (
        <div className="cart-container">
            <h2 className="cart-title">Total Cart Amount: ${calculateTotalAmount()}</h2>
            {cart.length === 0 ? (
                <div className="empty-cart-message">
                    <p>Your cart is empty.</p>
                    <button className="button-continue" onClick={handleContinueShopping}>Start Shopping</button>
                </div>
            ) : (
                <>
                    <div className="cart-items-list">
                        {cart.map((item, index) => (
                            <div className="cart-item-card" key={index}>
                                <img className="cart-item-image" src={item.image} alt={item.name} />
                                <div className="cart-item-details">
                                    <h3 className="cart-item-name">{item.name}</h3>
                                    <p className="cart-item-cost">Unit Price: {item.cost}</p>
                                    <div className="cart-item-quantity">
                                        <button className="cart-item-button cart-item-button-dec" onClick={() => handleDecrement(item)}>-</button>
                                        <span className="cart-item-quantity-value">{item.quantity}</span>
                                        <button className="cart-item-button cart-item-button-inc" onClick={() => handleIncrement(item)}>+</button>
                                    </div>
                                    <p className="cart-item-subtotal">Subtotal: ${calculateTotalCost(item)}</p>
                                    <button className="cart-item-delete" onClick={() => handleRemove(item)}>Delete</button>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="cart-actions">
                        <button className="button-continue" onClick={handleContinueShopping}>Continue Shopping</button>
                        <button className="button-checkout" onClick={handleCheckoutShopping}>Checkout</button>
                    </div>
                </>
            )}
        </div>
    );
}

export default CartItem;