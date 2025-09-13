import React, { useState } from 'react';

export default function Sales({ products, onBatchSell, salesHistory = [] }) {
  const [selectedItems, setSelectedItems] = useState({});

  const handleSelect = (id, checked) => {
    setSelectedItems(prev => {
      const updated = { ...prev };
      if (checked) {
        updated[id] = { quantity: 1 };
      } else {
        delete updated[id];
      }
      return updated;
    });
  };

  const handleQuantityChange = (id, value) => {
    const qty = value === '' ? '' : Number(value);
    setSelectedItems(prev => ({
      ...prev,
      [id]: {
        ...prev[id],
        quantity: qty
      }
    }));
  };

  const handleCheckout = () => {
    const batchPayload = [];

    Object.entries(selectedItems).forEach(([id, { quantity }]) => {
      const product = products.find(p => p.id.toString() === id.toString());
      const qtyNum = Number(quantity);

      if (!product || !qtyNum || qtyNum < 1 || qtyNum > Number(product.quantity)) {
        console.warn(`Invalid checkout for product ID ${id}`);
        return;
      }

      batchPayload.push({ id: product.id, quantitySold: qtyNum });
    });

    if (batchPayload.length > 0) {
      onBatchSell(batchPayload);
      setSelectedItems({});
    } else {
      alert("No valid products selected for checkout.");
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      {/* Centered Header and Button Below */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        marginBottom: '20px'
      }}>
        <h2 style={{ color: '#155724', marginBottom: '12px' }}>Sales</h2>
        {Object.keys(selectedItems).length > 0 && (
          <button
            onClick={handleCheckout}
            className="checkout-button"
          >
            Checkout Selected Products
          </button>
        )}
      </div>

      {/* Product Cards */}
      {products.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#155724', fontWeight: 'bold', marginTop: '20px' }}>
          No products available. Please add items to inventory first.
        </p>
      ) : (
        <div className="sales-grid">
          {products.map(p => {
            const isSelected = selectedItems[p.id] !== undefined;
            return (
              <div
                key={p.id}
                className="sales-card"
              >
                <label>
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={e => handleSelect(p.id, e.target.checked)}
                    disabled={Number(p.quantity) === 0}
                  />
                  <span style={{ fontWeight: 'bold' }}>{p.name}</span>
                </label>
                <p>Price: M{p.price}</p>
                <p>Available Qty: {p.quantity}</p>
                <p>Sold: {p.sold || 0}</p>
                {isSelected && (
                  <input
                    type="number"
                    min="1"
                    max={p.quantity}
                    value={selectedItems[p.id].quantity}
                    onChange={e => handleQuantityChange(p.id, e.target.value)}
                    placeholder="Qty to sell"
                  />
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Sales History */}
      <div style={{ marginTop: '40px' }}>
        <h3 style={{ marginBottom: '15px' }}>Sales History</h3>
        {salesHistory.length > 0 ? (
          <table className="data-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Qty Sold</th>
                <th>Revenue (M)</th>
                <th>Date & Time</th>
              </tr>
            </thead>
            <tbody>
              {salesHistory.map((sale, index) => (
                <tr key={index}>
                  <td>{sale.name}</td>
                  <td>{sale.quantitySold}</td>
                  <td>M{Number(sale.revenue).toFixed(2)}</td>
                  <td>{sale.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No sales recorded yet.</p>
        )}
      </div>
    </div>
  );
}