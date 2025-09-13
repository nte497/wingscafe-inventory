import React from 'react';
import '../App.css';

export default function Dashboard({ products }) {
  return (
    <div style={{ padding: '30px' }}>
      <h2 style={{ textAlign: 'center', color: '#155724', marginBottom: '30px' }}>
        Wings Cafe Dashboard
      </h2>

      <div className="stock-grid">
        {products.map(p => (
          <div key={p.id} className="card">
            <img
              src={p.image}
              alt={p.name}
              className="card-image"
              onError={(e) => {
                e.target.src = '/images/placeholder.jpg';
              }}
            />
            <div className="card-content">
              <h3>{p.name}</h3>
              <p>Price: M{p.price.toFixed(2)}</p>
              <p>In Stock: {p.quantity}</p>
              {p.quantity < 5 && (
                <p style={{ color: '#dc3545', fontWeight: 'bold' }}>Low Stock!</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}