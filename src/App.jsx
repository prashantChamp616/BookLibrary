import React, { useState, useEffect } from 'react';
import BookList from './components/BookList';
import AddBookForm from './components/AddBookForm';
import Sidebar from './components/Sidebar';
import './App.css';

const App = () => {
  const [books, setBooks] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    const savedBooks = localStorage.getItem('bookLibraryData');
    if (savedBooks && JSON.parse(savedBooks).length > 0) {
      try {
        setBooks(JSON.parse(savedBooks));
      } catch (error) {
        console.error("Failed to parse books from local storage", error);
      }
    } else {
      setBooks([
        {
          id: '1',
          title: 'Think and Grow Rich',
          author: 'Napoleon Hill',
          category: 'Non-Fiction',
          price: 49.00,
          rating: 4.7,
          status: 'Published',
          cover: 'https://m.media-amazon.com/images/I/71UypkUjStL._AC_UF1000,1000_QL80_.jpg'
        },
        {
          id: '2',
          title: 'The Mountain Is You',
          author: 'Brianna Wiest',
          category: 'Non-Fiction',
          price: 59.00,
          rating: 4.6,
          status: 'Draft',
          cover: 'https://m.media-amazon.com/images/I/610Q-5u63hL._AC_UF1000,1000_QL80_.jpg'
        },
        {
          id: '3',
          title: 'Atomic Habits',
          author: 'James Clear',
          category: 'Non-Fiction',
          price: 99.00,
          rating: 4.8,
          status: 'Published',
          cover: 'https://m.media-amazon.com/images/I/81bGKUa1e0L._AC_UF1000,1000_QL80_.jpg'
        }
      ]);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('bookLibraryData', JSON.stringify(books));
  }, [books]);

  const handleAddBook = (newBook) => {
    setBooks((prevBooks) => [...prevBooks, { ...newBook, status: 'Published' }]);
    setShowAddForm(false);

    const newNotification = `Added new book: ${newBook.title}`;
    setNotifications((prev) => [newNotification, ...prev]);
    setUnreadCount((prev) => prev + 1);

    setToastMessage(newNotification);
    setTimeout(() => {
      setToastMessage('');
    }, 3000);
  };

  const toggleNotifications = () => {
    if (!showNotifications) {
      setUnreadCount(0);
    }
    setShowNotifications(!showNotifications);
    if (showProfile) setShowProfile(false);
  };

  const toggleProfile = () => {
    setShowProfile(!showProfile);
    if (showNotifications) setShowNotifications(false);
  };

  const filteredBooks = books.filter(book => {
    const matchesTab = activeTab === 'All' || book.status === activeTab;
    const matchesSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <div className="app-container">
      <Sidebar />
      <div className="main-content-wrapper">
        <header className="topbar">
          <div className="search-bar">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input
              type="text"
              placeholder="Search by title or author..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="topbar-actions">
            <button className="icon-btn" onClick={toggleNotifications}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
              </svg>
              {unreadCount > 0 && <span className="notification-badge">{unreadCount}</span>}
            </button>
            {showNotifications && (
              <div className="dropdown-menu">
                <div className="dropdown-header">Notifications</div>
                {notifications.length > 0 ? (
                  notifications.map((note, index) => (
                    <div key={index} className="dropdown-item">{note}</div>
                  ))
                ) : (
                  <div className="dropdown-item">No new notifications</div>
                )}
              </div>
            )}

            <div className="user-avatar" onClick={toggleProfile}>
              P
            </div>
            {showProfile && (
              <div className="dropdown-menu">
                <div className="dropdown-header">Prashant's Account</div>
                <div className="dropdown-item">My Profile</div>
                <div className="dropdown-item" onClick={() => alert('Manage your account')}>Settings</div>
                <div className="dropdown-item">Log Out</div>
              </div>
            )}
          </div>
        </header>

        <main className="dashboard-content">
          <div className="dashboard-header">
            <h1>Prashant Book Library</h1>
            <button className="btn-primary" onClick={() => setShowAddForm(true)}>
              + New ebook
            </button>
          </div>

          <div className="dashboard-tabs">
            <button className={`tab ${activeTab === 'All' ? 'active' : ''}`} onClick={() => setActiveTab('All')}>All</button>
            <button className={`tab ${activeTab === 'Published' ? 'active' : ''}`} onClick={() => setActiveTab('Published')}>Published</button>
            <button className={`tab ${activeTab === 'Draft' ? 'active' : ''}`} onClick={() => setActiveTab('Draft')}>Draft</button>
            <div className="tab-spacer"></div>
            <button
              className={`icon-btn small ${viewMode === 'list' ? 'active-view' : ''}`}
              onClick={() => setViewMode('list')}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>
            </button>
            <button
              className={`icon-btn small ${viewMode === 'grid' ? 'active-view' : ''}`}
              onClick={() => setViewMode('grid')}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>
            </button>
          </div>

          <BookList books={filteredBooks} viewMode={viewMode} />
        </main>

        {showAddForm && (
          <div className="modal-overlay">
            <div className="modal-content">
              <AddBookForm onAddBook={handleAddBook} onCancel={() => setShowAddForm(false)} />
            </div>
          </div>
        )}

        {toastMessage && (
          <div className="toast-notification">
            {toastMessage}
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
