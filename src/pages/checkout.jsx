import { useCart } from "../context/CartContext"

export default function Checkout() {
    const { getCartItemsWithProducts, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();
    const cartItems = getCartItemsWithProducts();
    const total = getCartTotal();
    function placeOrder() {
        alert("Order placed successfully!");
        clearCart();
    }
    return (
        <div className="page">
            <div className="container">
                <h1 className="page-title">checkout</h1>
                <div className="checkout-container">
                    <div className="checkout-items">
                        <h2 className="checkout-section-title">Order Summary</h2>
                        {cartItems.map(item => (
                            <div className="checkout-item">
                                <img className="checkout-item-image" src={item.product.image} alt={item.product.name} />

                                <div className="checkout-item-details">
                                    <h3 className="checkout-item-name">{item.product.name}</h3>
                                    <p className="checkout-item-price">${item.product.price} each</p>
                                </div>
                                <div className="checkout-item-controls">
                                    <div className="quantity-controls">
                                        <button className="quantity-btn"
                                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                                        >-</button>
                                        <span className="quantity-value">{item.quantity}</span>
                                        <button className="quantity-btn"
                                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                                        >+</button>
                                    </div>
                                    <p className="checkout-item-total">${(item.product.price * item.quantity).toFixed(2)}</p>
                                    <button className="btn btn-secondary btn-small"
                                        onClick={() => removeFromCart(item.product.id)}
                                    >Remove</button>
                                </div>
                            </div>

                        ))}
                    </div>
                    <div className="checkout-summary">
                        <h2 className="checkout-section-title">Total</h2>
                         <div className="check-total">
                            <p className="check-total-label">Subtotal: </p>
                            <p className="check-total-value checkout-total-final">${total.toFixed(2)}</p>
                         </div>
                         <div className="check-total">
                            <p className="check-total-label">Total: </p>
                            <p className="check-total-value checkout-total-final">${total.toFixed(2)}</p>
                         </div>
                            <button className="btn btn-primary btn-block btn-large" onClick={placeOrder}>
                                Place Order
                            </button>
                        </div>
                </div>
            </div>

        </div>
    )
}   