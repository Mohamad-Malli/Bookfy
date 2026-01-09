import React, { useState, useEffect } from 'react';
import { Link, useLocation } from "react-router-dom";
import '../styles/Shop.css';

function Shop() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const location = useLocation(); 

  // Fetch books from backend
  const fetchBooks = () => {
    fetch("http://localhost:5000/books")
      .then(res => res.json())
      .then(data => setBooks(data))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    fetchBooks();
  }, [location]);

  const filterBooks = (category) =>
    books.filter(
      (b) =>
        b.Category?.toLowerCase() === category.toLowerCase() &&
        b.Title?.toLowerCase().includes(search.toLowerCase())
    );

  const handleDownload = (e, pdf) => {
    const isLoggedIn = localStorage.getItem("loggedIn") === "true";
    if (!isLoggedIn) {
      e.preventDefault();
      setMessage("You must be logged in to download this book.");
      setTimeout(() => setMessage(""), 2000);
    }
  };

  const renderBookCard = (book) => (
    <div key={book.id} className="book-card">
      <img
        src={`http://localhost:5000${book.Image}`}
        alt={book.Title}
        className="book-image"
      />
      <h3>{book.Title}</h3>
      <p>{book.Description}</p>
      <a
        href={`http://localhost:5000${book.Pdf}`}
        download
        className="download-button"
        onClick={(e) => handleDownload(e, book.Pdf)}
      >
        Download
      </a>
    </div>
  );

  return (
    <div>
      {message && <div className="toast-message">{message}</div>}

      <div className="search-wrapper">
        <input
          type="text"
          placeholder="Search books..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-bar"
        />
      </div>

      {["Action", "Fantasy", "Children"].map((category) => (
        <div key={category}>
          <h2 className="category-title">{category} Books</h2>
          <div className="books-grid">
            {filterBooks(category).map(renderBookCard)}
            {filterBooks(category).length === 0 && <p>No books found.</p>}
          </div>
          <hr className="section-divider" />
        </div>
      ))}

      <Link to="/add-book">
        <button>Add Book</button>
      </Link>
    </div>
  );
}

export default Shop;
