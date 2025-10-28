import { useState } from "react";
import BookList from "./BookList";

function BrowseBooks() {
  const [searchText, setSearchText] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSearch() {
    if (!searchText) return;
    setLoading(true);
    setError("");

    try {
      const res = await fetch(
        `https://openlibrary.org/search.json?title=${searchText}`
      );
      const data = await res.json();

      if (data.docs.length === 0) {
        setError("No results found.");
        setBooks([]);
      } else {
        const formatted = data.docs.slice(0, 20).map((b) => ({
          id: b.key,
          title: b.title,
          author: b.author_name ? b.author_name[0] : "Unknown Author",
          coverImage: b.cover_i
            ? `https://covers.openlibrary.org/b/id/${b.cover_i}-M.jpg`
            : "https://via.placeholder.com/200x300?text=No+Cover",
        }));
        setBooks(formatted);
      }
    } catch {
      setError("Failed to fetch data.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="browse-books">
      <div className="search">
        <h2>Search Books</h2>
        <input
          type="text"
          placeholder="Enter book title..."
          className="search-input"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>

        {loading && <p>Loading...</p>}
        {error && <p className="error">{error}</p>}
      </div>

      <div className="bookList">
        {books.map((book) => (
          <BookList key={book.id} book={book} />
        ))}
      </div>
    </div>
  );
}

export default BrowseBooks;
