import { useState } from "react";
import { api, getErrorMessage } from "../../../api";
import { useAuth } from "../../../AuthContext";
import "./Add.css";

const categories = [
  ["BOOKCATE_FICTION", "Fiction"],
  ["BOOKCATE_NONFICTION", "Non-fiction"],
  ["BOOKCATE_SCIFICTION", "Science fiction"],
  ["BOOKCATE_FANTASY", "Fantasy"],
  ["BOOKCATE_HORROR", "Horror"],
  ["BOOKCATE_HISTORY", "History"],
  ["BOOKCATE_SCITECH", "Science & technology"],
  ["BOOKCATE_COMPPROG", "Computer & programming"],
  ["BOOKCATE_BIOAUTOBIO", "Biography & autobiography"],
  ["BOOKCATE_BUSINESSMNG", "Business & management"],
  ["BOOKCATE_COMICS", "Comics"],
  ["BOOKCATE_RELIGION", "Religion"],
  ["BOOKCATE_CHILDREN", "Children"],
];

export default function AddBook() {
  const { isAdmin } = useAuth();
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setMessage("");
    if (!isAdmin) {
      setError("Sign in with an administrator account to add books.");
      return;
    }
    if (!image) {
      setError("Choose a cover image for this book.");
      return;
    }

    const form = event.currentTarget;
    const data = new FormData(form);
    const bookDTO = {
      bookTitle: data.get("bookTitle").trim(),
      bookAuthor: data.get("bookAuthor").trim(),
      bookPublisher: data.get("bookPublisher").trim(),
      bookCategory: data.get("bookCategory"),
      bookIsbn: data.get("bookIsbn").trim(),
      bookDescription: data.get("bookDescription").trim(),
      bookPrice: Number(data.get("bookPrice")),
    };
    const payload = new FormData();
    payload.append("bookDTO", new Blob([JSON.stringify(bookDTO)], { type: "application/json" }));
    payload.append("image", image);

    setLoading(true);
    try {
      await api.post("/book/add_book", payload);
      form.reset();
      setImage(null);
      setMessage("Book added to the catalogue.");
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Could not add this book."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bookAdminPage addBookPage">
      <header className="adminPageHeader">
        <p className="adminEyebrow">Catalogue</p>
        <h1>Add a book</h1>
        <p>Add a title and its details to your bookstore catalogue.</p>
      </header>
      <form className="bookForm" onSubmit={handleSubmit}>
        <div className="bookCoverField">
          <label htmlFor="bookImage">Cover image</label>
          <label className="bookImagePicker" htmlFor="bookImage">
            {image ? image.name : "Choose a cover image"}
          </label>
          <input id="bookImage" type="file" accept="image/*" hidden onChange={(event) => setImage(event.target.files?.[0] || null)} />
        </div>
        <div className="bookFormFields">
          <label>Book title <span aria-hidden="true">*</span><input name="bookTitle" type="text" required maxLength="160" placeholder="e.g. The Midnight Library" /></label>
          <label>Author <span aria-hidden="true">*</span><input name="bookAuthor" type="text" required maxLength="120" placeholder="Author name" /></label>
          <label>Publisher<input name="bookPublisher" type="text" maxLength="120" placeholder="Publisher name" /></label>
          <label>ISBN<input name="bookIsbn" type="text" maxLength="32" placeholder="ISBN (optional)" /></label>
          <label>
            Category <span aria-hidden="true">*</span>
            <select name="bookCategory" defaultValue="" required>
              <option value="" disabled>Select a category</option>
              {categories.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
          </label>
          <label>Price (₹) <span aria-hidden="true">*</span><input name="bookPrice" type="number" min="0.01" step="0.01" required placeholder="299.00" /></label>
          <label className="bookDescriptionField">Description<textarea name="bookDescription" rows="4" maxLength="2000" placeholder="A short description of the book" /></label>
        </div>
        {error && <p className="adminFormMessage error" role="alert">{error}</p>}
        {message && <p className="adminFormMessage success" role="status">{message}</p>}
        <button className="adminPrimaryButton" type="submit" disabled={loading}>{loading ? "Adding book..." : "Add book"}</button>
      </form>
    </section>
  );
}
