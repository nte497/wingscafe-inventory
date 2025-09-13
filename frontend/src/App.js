import React, { useEffect, useState, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import { SocialIcon } from 'react-social-icons';
import ProductManagement from './Components/ProductManagement';
import StockManagement from './Components/StockManagement';
import Sales from './Components/Sales';
import Reports from './Components/Reports';
import Dashboard from './Components/Dashboard';
import axios from 'axios';
import './App.css';

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [salesHistory, setSalesHistory] = useState([]);

  const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

  // Use useCallback to memoize the fetch functions
  const fetchProducts = useCallback(() => {
    axios.get(`${API_BASE_URL}/products`)
      .then(res => {
        const sanitized = res.data.map(p => ({
          ...p,
          sold: p.sold !== undefined ? p.sold : 0,
          initialQuantity: p.initialQuantity || p.quantity
        }));
        setProducts(sanitized);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching products:', err);
        setLoading(false);
      });
  }, [API_BASE_URL]);

  const fetchSalesHistory = useCallback(() => {
    axios.get(`${API_BASE_URL}/sales`)
      .then(res => {
        setSalesHistory(res.data);
      })
      .catch(err => {
        console.error('Error fetching sales history:', err);
      });
  }, [API_BASE_URL]);

  // Update useEffect with correct dependencies
  useEffect(() => {
    fetchProducts();
    fetchSalesHistory();
  }, [fetchProducts, fetchSalesHistory]); // Add the callback functions as dependencies

  const addProduct = product => {
    const newProduct = { 
      ...product, 
      id: Date.now(), 
      sold: 0,
      initialQuantity: product.quantity,
      image: product.image || '/images/placeholder.jpg'
    };
    
    axios.post(`${API_BASE_URL}/products`, newProduct)
      .then(res => {
        setProducts(prev => [...prev, res.data]);
      })
      .catch(err => {
        console.error('Error adding product:', err);
      });
  };

  const deleteProduct = id => {
    axios.delete(`${API_BASE_URL}/products/${id}`)
      .then(() => {
        setProducts(prev => prev.filter(p => p.id !== id));
      })
      .catch(err => console.error('Error deleting product:', err));
  };

  const updateProduct = (id, updatedProduct) => {
    axios.put(`${API_BASE_URL}/products/${id}`, updatedProduct)
      .then(res => {
        setProducts(prev => prev.map(p => (p.id === id ? res.data : p)));
      })
      .catch(err => {
        console.error('Error updating product:', err);
      });
  };

  const handleBatchSell = (sales) => {
    const now = new Date();
    const timestamp = now.toLocaleString();
    const updates = [];
    const newHistoryEntries = [];

    sales.forEach(({ id, quantitySold }) => {
      const product = products.find(p => p.id.toString() === id.toString());
      if (!product) return;

      const availableQty = Number(product.quantity);
      const soldQty = Number(product.sold || 0);

      if (quantitySold < 1 || availableQty < quantitySold) return;

      const updated = {
        ...product,
        quantity: availableQty - quantitySold,
        sold: soldQty + quantitySold
      };

      updates.push(updated);

      newHistoryEntries.push({
        id: Date.now() + Math.random(),
        name: product.name,
        quantitySold,
        price: Number(product.price),
        revenue: quantitySold * Number(product.price),
        time: timestamp
      });
    });

    if (updates.length === 0) {
      alert("No valid products selected for checkout.");
      return;
    }

    // Update sales history in the backend
    newHistoryEntries.forEach(sale => {
      axios.post(`${API_BASE_URL}/sales`, sale)
        .then(() => {
          fetchSalesHistory();
        })
        .catch(err => console.error('Error saving sale:', err));
    });

    // Update products
    updates.forEach(updated => {
      updateProduct(updated.id, updated);
    });
  };

  // Inline styles for the background image
  const appContainerStyle = {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    backgroundImage: 'url("/images/background.jpeg")',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    fontFamily: 'Arial, sans-serif'
  };

  return (
    <Router>
      <div className="app-container" style={appContainerStyle}>
        {/* Header */}
        <div className="app-header">
          <img
            src="/images/logo.jpeg"
            alt="Wings Cafe Logo"
            className="logo"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/60/218838/FFFFFF?text=Logo';
            }}
          />
          <h1>
            Wings Cafe Inventory System
          </h1>
        </div>

        <main className="main-content">
          <div className="content-wrapper">
            {/* Navigation */}
            <nav className="nav-container">
              {[
                { path: '/', label: 'Dashboard' },
                { path: '/products', label: 'Product Management' },
                { path: '/stock', label: 'Stock Management' },
                { path: '/sales', label: 'Sales' },
                { path: '/reports', label: 'Reports' }
              ].map(link => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) => 
                    isActive ? "nav-link active" : "nav-link"
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            {/* Routes */}
            {loading ? (
              <p className="loading-text">Loading products...</p>
            ) : (
              <Routes>
                <Route path="/" element={<Dashboard products={products} />} />
                <Route path="/products" element={
                  <ProductManagement
                    products={products}
                    onAdd={addProduct}
                    onDelete={deleteProduct}
                    onUpdate={updateProduct}
                  />
                } />
                <Route path="/stock" element={
                  <StockManagement
                    products={products}
                    onUpdate={updateProduct}
                  />
                } />
                <Route path="/sales" element={
                  <Sales
                    products={products}
                    onBatchSell={handleBatchSell}
                    salesHistory={salesHistory}
                  />
                } />
                <Route path="/reports" element={
                  <Reports
                    products={products}
                    salesHistory={salesHistory}
                  />
                } />
              </Routes>
            )}
          </div>
        </main>

        {/* Footer */}
        <footer className="app-footer">
          <div className="footer-title">
            Wings Cafe | Maseru, Lesotho
          </div>
          <div className="footer-contact">
            support@wingscafe.com | +266 1234 5678
          </div>
          <div className="social-icons">
            <SocialIcon url="https://www.facebook.com/wingscafe" bgColor="#fff" fgColor="#218838" style={{ height: 22, width: 22 }} />
            <SocialIcon network="whatsapp" url="https://wa.me/26612345678" bgColor="#fff" fgColor="#218838" style={{ height: 22, width: 22 }} />
          </div>
          <div className="copyright">
            © {new Date().getFullYear()} Wings Cafe. All rights reserved.
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;