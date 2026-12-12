import { useEffect, useState } from "react";
import { api, getErrorMessage, getImageUrl } from "../../../api";
import { useAuth } from "../../../AuthContext";
import { useToast } from "../../../ToastContext";
import "./List.css";

export default function BookList() {
  const { isAdmin } = useAuth();
  const showToast = useToast();
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState("");

  const loadBooks = async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await api.get("/book/get_books");
      setBooks(Array.isArray(data) ? data : []);
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Could not load the book catalogue."));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadBooks(); }, []);

  const handleDelete = async (book) => {
    if (!isAdmin) {
      setError("Sign in with an administrator account to remove books.");
      return;
    }
    if (!window.confirm(`Permanently delete "${book.bookTitle}"? It will be removed from customer carts; past orders will be kept.`)) return;
    setDeletingId(book.bookId);
    setError("");
    try {
      await api.delete(`/book/del_book/${encodeURIComponent(book.bookTitle)}`);
      setBooks((current) => current.filter((item) => item.bookId !== book.bookId));
      showToast("Book deleted from the catalogue.");
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Could not remove this book."));
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <section className="bookAdminPage cataloguePage">
      <header className="adminPageHeader catalogueHeader">
        <div><p className="adminEyebrow">Catalogue</p><h1>Book catalogue</h1><p>Manage the books currently available in your store.</p></div>
        <span className="catalogueCount">{books.length} {books.length === 1 ? "book" : "books"}</span>
      </header>
      {error && <p className="adminFormMessage error catalogueError" role="alert">{error}</p>}
      {loading ? <div className="catalogueEmpty" role="status">Loading books...</div> : books.length === 0 ? (
        <div className="catalogueEmpty"><h2>Your catalogue is empty</h2><p>Add your first book to start building the collection.</p></div>
      ) : (
        <div className="catalogueTableWrap">
          <table className="catalogueTable">
            <thead><tr><th scope="col">Book</th><th scope="col">Author</th><th scope="col">Category</th><th scope="col">Price</th><th scope="col"><span className="visuallyHidden">Actions</span></th></tr></thead>
            <tbody>{books.map((book) => (
              <tr key={book.bookId}>
                <td><div className="catalogueBook">{book.bookImage && <img src={getImageUrl(book.bookImage)} alt="" />}<strong>{book.bookTitle}</strong></div></td>
                <td>{book.bookAuthor || "-"}</td>
                <td>{(book.bookCategory || "").replace(/^BOOKCATE_/, "").replace(/_/g, " ") || "-"}</td>
                <td className="cataloguePrice">₹{Number(book.bookPrice || 0).toFixed(2)}</td>
                <td className="catalogueAction"><button type="button" className="adminDeleteButton" onClick={() => handleDelete(book)} disabled={deletingId !== null}>{deletingId === book.bookId ? "Deleting..." : "Delete"}</button></td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      )}
    </section>
  );
}
