import React from 'react';
import './BookCard.css';

const BookCard = ({ book }) => {
  return (
    <div className="book-card">
      <div className="book-cover-container">
        {book.cover ? (
          <img src={book.cover} alt={`${book.title} cover`} className="book-cover" />
        ) : (
          <div className="book-cover-placeholder">No Cover</div>
        )}
      </div>
      <div className="book-info">
        <div className="book-badge">
          <span className="dot"></span> {book.category || 'General'}
        </div>
        <h3 className="book-title">{book.title}</h3>
        <p className="book-author">By {book.author}</p>
        
        <div className="book-stats">
          <div className="stat-col">
            <span className="stat-label">Price</span>
            <span className="stat-value">${Number(book.price).toFixed(2)}</span>
          </div>
          <div className="stat-col">
            <span className="stat-label">Rating</span>
            <span className="stat-value">{book.rating}</span>
          </div>
          <div className="stat-col">
            <span className="stat-label">Status</span>
            <span className="stat-value">{book.status || 'Published'}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookCard;
