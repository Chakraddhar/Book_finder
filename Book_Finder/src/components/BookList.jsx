import { Link } from "react-router-dom";

function BookList({ book }) {
  return (
    <div className="books-card">
      <img
        src={book.coverImage}
        alt={book.title}
        className="book-cover"
        width="180"
        height="250"
      />
      <div className="book-details">
        <h3 className="book-title">{book.title}</h3>
        <p className="book-author">{book.author}</p>
        <Link to={`/book${book.id}`}>View Details</Link>
      </div>
    </div>
  );
}

export default BookList;
