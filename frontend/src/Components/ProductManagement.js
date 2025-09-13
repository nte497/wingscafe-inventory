import React, { useState } from 'react';

export default function ProductManagement({ products, onAdd, onDelete, onUpdate }) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: '',
    price: '',
    quantity: '',
    image: ''
  });

  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    const newProduct = {
      ...formData,
      price: Number(formData.price),
      quantity: Number(formData.quantity),
      image: formData.image || '/images/placeholder.jpg'
    };
    onAdd(newProduct);
    setFormData({
      name: '',
      description: '',
      category: '',
      price: '',
      quantity: '',
      image: ''
    });
  };

  const startEdit = product => {
    setEditingId(product.id);
    setEditData({ ...product });
  };

  const handleEditChange = e => {
    const { name, value } = e.target;
    setEditData(prev => ({ ...prev, [name]: value }));
  };

  const saveEdit = () => {
    const updated = {
      ...editData,
      price: Number(editData.price),
      quantity: Number(editData.quantity)
    };

    onUpdate(updated.id, updated);
    setEditingId(null);
    setEditData({});
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditData({});
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2 style={{ marginBottom: '20px', color: '#155724' }}>Product Management</h2>

      <table className="data-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Description</th>
            <th>Category</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.length > 0 ? (
            products.map(p => (
              <tr key={p.id}>
                {editingId === p.id ? (
                  <>
                    <td><input type="text" name="name" value={editData.name} onChange={handleEditChange} className="form-input" /></td>
                    <td><input type="text" name="description" value={editData.description} onChange={handleEditChange} className="form-input" /></td>
                    <td><input type="text" name="category" value={editData.category} onChange={handleEditChange} className="form-input" /></td>
                    <td><input type="number" name="price" value={editData.price} onChange={handleEditChange} className="form-input" /></td>
                    <td><input type="number" name="quantity" value={editData.quantity} onChange={handleEditChange} className="form-input" /></td>
                    <td>
                      <button onClick={saveEdit} className="btn btn-primary">Save</button>
                      <button onClick={cancelEdit} className="btn btn-secondary">Cancel</button>
                    </td>
                  </>
                ) : (
                  <>
                    <td>{p.name}</td>
                    <td>{p.description}</td>
                    <td>{p.category}</td>
                    <td>M{p.price}</td>
                    <td>{p.quantity}</td>
                    <td>
                      <button onClick={() => startEdit(p)} className="btn btn-primary">Edit</button>
                      <button onClick={() => onDelete(p.id)} className="btn btn-danger">Delete</button>
                    </td>
                  </>
                )}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" style={{ textAlign: 'center', padding: '12px', color: '#555' }}>
                No products available.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      <h3 style={{ marginTop: '30px', color: '#155724' }}>Add New Product</h3>

      <form onSubmit={handleSubmit} className="form-grid">
        <input type="text" name="name" placeholder="Product Name" value={formData.name} onChange={handleChange} required className="form-input" />
        <input type="text" name="description" placeholder="Description" value={formData.description} onChange={handleChange} required className="form-input" />
        <input type="text" name="category" placeholder="Category" value={formData.category} onChange={handleChange} required className="form-input" />
        <input type="number" name="price" placeholder="Price" value={formData.price} onChange={handleChange} required className="form-input" />
        <input type="number" name="quantity" placeholder="Quantity" value={formData.quantity} onChange={handleChange} required className="form-input" />
        <input type="text" name="image" placeholder="Image URL" value={formData.image} onChange={handleChange} className="form-input" />
        <button type="submit" className="form-button" style={{ gridColumn: 'span 2' }}>
          Add Product
        </button>
      </form>
    </div>
  );
}