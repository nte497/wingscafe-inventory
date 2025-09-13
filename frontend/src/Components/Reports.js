import React from 'react';

export default function Reports({ products = [], salesHistory = [] }) {
  const totalProducts = products.length;

  const availableStock = products.reduce(
    (sum, p) => sum + Number(p.quantity || 0),
    0
  );

  const lowStockItems = products.filter(p => Number(p.quantity || 0) < 5);
  const allWellStocked = products.length > 0 && lowStockItems.length === 0;

  const productRevenues = products.map(p => {
    const initialQty = Number(p.initialQuantity || p.quantity || 0);
    const soldQty = Number(p.sold || 0);

    return {
      name: p.name,
      initialQuantity: initialQty,
      sold: soldQty,
      revenue: Number(p.price || 0) * soldQty
    };
  });

  const totalRevenue = productRevenues.reduce((sum, p) => sum + p.revenue, 0);
  const totalSold = productRevenues.reduce((sum, p) => sum + p.sold, 0);

  // Calculate daily revenue from sales history
  const dailyRevenue = {};
  salesHistory.forEach(sale => {
    const date = sale.time.split(',')[0]; // Get just the date part
    if (!dailyRevenue[date]) {
      dailyRevenue[date] = 0;
    }
    dailyRevenue[date] += sale.revenue;
  });

  return (
    <div style={{ padding: '20px' }}>
      <h2 style={{ margin: '8px 0 30px', color: '#155724' }}>Reports</h2>

      {/* Summary + Low Stock */}
      <div className="reports-grid">
        <div className="report-card">
          <h3>Inventory Summary</h3>
          <p><strong>Total Products:</strong> {totalProducts}</p>
          <p><strong>Available Stock Quantity:</strong> {availableStock}</p>
          <p><strong>Total Sold:</strong> {totalSold}</p>
          <p><strong>Total Revenue:</strong> M{totalRevenue.toFixed(2)}</p>
        </div>

        <div className="report-card">
          <h3>Low Stock Alerts</h3>
          {lowStockItems.length > 0 ? (
            <ul>
              {lowStockItems.map(p => (
                <li key={p.id}>
                  {p.name} – Qty: {p.quantity}
                </li>
              ))}
            </ul>
          ) : allWellStocked ? (
            <p>All products are sufficiently stocked.</p>
          ) : (
            <p>No products in inventory.</p>
          )}
        </div>
      </div>

      {/* Revenue Breakdown */}
      <div className="report-card">
        <h3>Revenue Breakdown</h3>
        {productRevenues.length > 0 ? (
          <table className="data-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Initial Quantity</th>
                <th>Sold</th>
                <th>Revenue (M)</th>
              </tr>
            </thead>
            <tbody>
              {productRevenues.map((p, index) => (
                <tr key={index}>
                  <td>{p.name}</td>
                  <td>{p.initialQuantity}</td>
                  <td>{p.sold}</td>
                  <td>M{p.revenue.toFixed(2)}</td>
                </tr>
              ))}
              <tr style={{ backgroundColor: '#e2f0d9', fontWeight: 'bold' }}>
                <td>Total</td>
                <td>{availableStock + totalSold}</td>
                <td>{totalSold}</td>
                <td>M{totalRevenue.toFixed(2)}</td>
              </tr>
            </tbody>
          </table>
        ) : (
          <p>No revenue data available.</p>
        )}
      </div>

      {/* Daily Revenue */}
      {Object.keys(dailyRevenue).length > 0 && (
        <div className="report-card" style={{ marginTop: '20px' }}>
          <h3>Daily Revenue</h3>
          <table className="data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Revenue (M)</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(dailyRevenue).map(([date, revenue], index) => (
                <tr key={index}>
                  <td>{date}</td>
                  <td>M{revenue.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}