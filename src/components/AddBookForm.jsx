import React, { useState } from 'react';
import './AddBookForm.css';

const AddBookForm = ({ onAddBook, onCancel }) => {
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    category: '',
    price: '',
    rating: '',
    cover: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.author || !formData.price || !formData.rating) {
      alert("Please fill out all required fields.");
      return;
    }

    const newBook = {
      ...formData,
      id: Date.now().toString(),
      price: parseFloat(formData.price),
      rating: parseFloat(formData.rating)
    };

    onAddBook(newBook);
    
    setFormData({
      title: '',
      author: '',
      category: '',
      price: '',
      rating: '',
      cover: ''
    });
  };

  return (
    <div className="add-book-container">
      <form className="add-book-form" onSubmit={handleSubmit}>
        <div className="form-header">
          <h3>Add a New Book</h3>
          <button type="button" className="btn-close" onClick={onCancel}>×</button>
        </div>
        
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="title">Title *</label>
            <input type="text" id="title" name="title" value={formData.title} onChange={handleChange} required placeholder="e.g. The Great Gatsby" />
          </div>
          
          <div className="form-group">
            <label htmlFor="author">Author *</label>
            <input type="text" id="author" name="author" value={formData.author} onChange={handleChange} required placeholder="e.g. F. Scott Fitzgerald" />
          </div>
          
          <div className="form-group">
            <label htmlFor="category">Category</label>
            <select id="category" name="category" value={formData.category} onChange={handleChange}>
              <option value="">Select Category</option>
              <option value="Fiction">Fiction</option>
              <option value="Non-Fiction">Non-Fiction</option>
              <option value="Science Fiction">Science Fiction</option>
              <option value="Fantasy">Fantasy</option>
              <option value="Biography">Biography</option>
              <option value="Mystery">Mystery</option>
              <option value="Poetry">Poetry</option>
              <option value="Epic">Epic</option>
            </select>
          </div>
          
          <div className="form-group">
            <label htmlFor="price">Price ($) *</label>
            <input type="number" id="price" name="price" value={formData.price} onChange={handleChange} step="0.01" min="0" required placeholder="e.g. 19.99" />
          </div>
          
          <div className="form-group">
            <label htmlFor="rating">Rating (1-5) *</label>
            <input type="number" id="rating" name="rating" value={formData.rating} onChange={handleChange} step="0.1" min="0" max="5" required placeholder="e.g. 4.5" />
          </div>
          
          <div className="form-group">
            <label htmlFor="cover">Cover Image URL</label>
            <input type="url" id="cover" name="cover" value={formData.cover} onChange={handleChange} placeholder="https://example.com/cover.jpg" />
          </div>
        </div>
        
        <div className="form-actions">
          <button type="submit" className="btn-submit">Add Book</button>
        </div>
      </form>
    </div>
  );
};

export default AddBookForm;
