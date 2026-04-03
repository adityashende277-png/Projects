import React, { useState } from 'react';
import './shopping.css';

const Shopping = () => {
  const [products, setProducts] = useState([
    { id: 1, name: 'test', price: 121.00, quantity: 2 }
  ]);
  const [newProductName, setNewProductName] = useState('');
  const [newProductPrice, setNewProductPrice] = useState('');

  const handleAddProduct = () => {
    if (!newProductName || !newProductPrice) return;
    const priceNum = parseFloat(newProductPrice);
    if (isNaN(priceNum) || priceNum <= 0) return;

    const newProduct = {
      id: Date.now(),
      name: newProductName,
      price: priceNum,
      quantity: 1,
    };

    setProducts([...products, newProduct]);
    setNewProductName('');
    setNewProductPrice('');
  };

  const handleRemoveProduct = (id) => {
    setProducts(products.filter(p => p.id !== id));
  };

  const handleUpdateQuantity = (id, change) => {
    setProducts(products.map(p => {
      if (p.id === id) {
        const newQuantity = p.quantity + change;
        return { ...p, quantity: newQuantity > 0 ? newQuantity : 1 };
      }
      return p;
    }));
  };

  const calculateTotal = () => {
    return products.reduce((acc, p) => acc + (p.price * p.quantity), 0);
  };

  return (
    <div className="shopping-container">
      <div className="shopping-card">
        <h1 className="main-title">Shopping Cart</h1>

        <section className="add-product-section">
          <h2 className="section-title">Add Products</h2>
          <div className="add-product-form">
            <div className="input-group">
              <input
                type="text"
                placeholder="Product Name"
                value={newProductName}
                onChange={(e) => setNewProductName(e.target.value)}
              />
            </div>
            <div className="input-group">
              <input
                type="number"
                placeholder="Price"
                value={newProductPrice}
                onChange={(e) => setNewProductPrice(e.target.value)}
                min="0"
                step="0.01"
              />
            </div>
            <button className="btn-primary" onClick={handleAddProduct}>
              Add To Cart
            </button>
          </div>
        </section>

        <section className="cart-section">
          <h2 className="section-title highlight">Your Cart</h2>
          <div className="table-responsive">
            <table className="cart-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Total</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="empty-cart-message">
                      Your cart is empty. Add some products!
                    </td>
                  </tr>
                ) : (
                  products.map(p => (
                    <tr key={p.id} className="cart-row">
                      <td className="product-name">{p.name}</td>
                      <td className="product-price">{p.price.toFixed(2)}</td>
                      <td>
                        <div className="quantity-controls">
                          <button
                            className="btn-qty"
                            onClick={() => handleUpdateQuantity(p.id, -1)}
                            disabled={p.quantity <= 1}
                          >
                            -
                          </button>
                          <span className="qty-value">{p.quantity}</span>
                          <button
                            className="btn-qty"
                            onClick={() => handleUpdateQuantity(p.id, 1)}
                          >
                            +
                          </button>
                        </div>
                      </td>
                      <td className="product-total">₹{(p.price * p.quantity).toFixed(2)}</td>
                      <td>
                        <button className="btn-danger" onClick={() => handleRemoveProduct(p.id)}>
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>

        <section className="cart-footer">
          <h3 className="grand-total">Total: ₹{calculateTotal().toFixed(2)}</h3>
          <button className="btn-success">Checkout</button>
        </section>
      </div>
    </div>
  );
};

export default Shopping;
