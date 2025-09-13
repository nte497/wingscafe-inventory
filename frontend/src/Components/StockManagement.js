import React from 'react';

export default function StockManager({ products, onUpdate }) {
  const handleStockChange = (id, change) => {
    const product = products.find(p => p.id === id);
    if (!product) return;
    
    const currentQty = Number(product.quantity || 0);
    const newQty = currentQty + change;

    if (newQty >= 0) {
      const updatedProduct = { ...product, quantity: newQty };
      onUpdate(id, updatedProduct);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2 style={{ textAlign: 'center', color: '#155724', marginBottom: '30px' }}>
        Stock Management
      </h2>

      <div className="stock-grid">
        {products.map(p => (
          <div key={p.id} className="stock-card">
            <div>
              <h3>{p.name}</h3>
              <p>
                Quantity: <strong>{p.quantity}</strong>
                {p.quantity < 5 && (
                  <span style={{
                    color: '#dc3545',
                    fontWeight: 'bold',
                    marginLeft: '10px',
                    backgroundColor: '#f8d7da',
                    padding: '2px 8px',
                    borderRadius: '6px',
                    fontSize: '12px'
                  }}>
                    Low Stock
                  </span>
                )}
              </p>
            </div>

            <div className="stock-buttons">
              <button
                onClick={() => handleStockChange(p.id, 1)}
                style={{
                  backgroundColor: '#28a745',
                  color: '#fff'
                }}
              >
                + Add
              </button>
              <button
                onClick={() => handleStockChange(p.id, -1)}
                style={{
                  backgroundColor: '#f8d7da',
                  color: '#212529'
                }}
              >
                − Deduct
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}