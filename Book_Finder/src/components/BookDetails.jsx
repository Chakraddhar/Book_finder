import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function BookDetails() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchDetails() {
      try {
        const res = await fetch(`https://openlibrary.org${id}.json`);
        const data = await res.json();

        setBook({
          title: data.title,
          description:
            typeof data.description === "string"
              ? data.description
              : data.description?.value || "No description available",
          coverImage: data.covers
            ? `https://covers.openlibrary.org/b/id/${data.covers[0]}-L.jpg`
            : "https://via.placeholder.com/200x300?text=No+Cover",
          subjects: data.subjects || [],
        });
      } catch {
        setError("Failed to fetch book details.");
      } finally {
        setLoading(false);
      }
    }
    fetchDetails();
  }, [id]);

  if (loading) return <p>Loading book details...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="book-detail">
      <img src={book.coverImage} alt={book.title} width="200" height="300" />
      <h2>{book.title}</h2>
      <p>{book.description}</p>
      {book.subjects.length > 0 && (
        <>
          <h4>Subjects:</h4>
          <ul>
            {book.subjects.slice(0, 10).map((sub, i) => (
              <li key={i}>{sub}</li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

export default BookDetails;
