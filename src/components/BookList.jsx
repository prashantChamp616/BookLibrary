import React from 'react';
import BookCard from './BookCard';
import './BookList.css';

const BookList = ({ books, viewMode = 'grid' }) => {
  if (!books || books.length === 0) {
    return (
      <div className="empty-state">
        <h2>No books found!</h2>
        <p>Try adjusting your search or adding a new book.</p>
      </div>
    );
  }

  return (
    <div className={`book-list book-list-${viewMode}`}>
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
};

export default BookList;
