import { useState } from "react";
import { api, getErrorMessage } from "../../../api";
import { useAuth } from "../../../AuthContext";
import { useToast } from "../../../ToastContext";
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
  const showToast = useToast();
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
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
        const requiredFields = ["bookTitle", "bookAuthor", "bookPublisher", "bookCategory", "bookIsbn", "bookDescription"];
        if (requiredFields.some((field) => !String(data.get(field) || "").trim())) {
          setError("Complete every book detail before adding the book.");
          return;
        }
        if (!image || !image.type.startsWith("image/")) {
          setError("Choose a valid image file for the book cover.");
          return;
        }
        const bookPrice = Number(data.get("bookPrice"));
        if (!Number.isFinite(bookPrice) || bookPrice <= 0) {
          setError("Enter a valid price greater than zero.");
          return;
        }
    const bookDTO = {
      bookTitle: data.get("bookTitle").trim(),
      bookAuthor: data.get("bookAuthor").trim(),
      bookPublisher: data.get("bookPublisher").trim(),
      bookCategory: data.get("bookCategory"),
      bookIsbn: data.get("bookIsbn").trim(),
      bookDescription: data.get("bookDescription").trim(),
      bookPrice,
    };
    const payload = new FormData();
    payload.append("bookDTO", new Blob([JSON.stringify(bookDTO)], { type: "application/json" }));
    payload.append("image", image);

    setLoading(true);
    try {
      await api.post("/book/add_book", payload);
      form.reset();
      setImage(null);
      showToast("Book added to the catalogue.");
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
          <label htmlFor="bookImage">Cover image <span aria-hidden="true">*</span></label>
          <label className="bookImagePicker" htmlFor="bookImage">
            {image ? image.name : "Choose a cover image"}
          </label>
          <input id="bookImage" type="file" accept="image/*" aria-required="true" hidden onChange={(event) => setImage(event.target.files?.[0] || null)} />
        </div>
        <div className="bookFormFields">
          <label>Book title <span aria-hidden="true">*</span><input name="bookTitle" type="text" required maxLength="160" pattern=".*\S.*" title="Enter a title with at least one non-space character." placeholder="e.g. The Midnight Library" /></label>
          <label>Author <span aria-hidden="true">*</span><input name="bookAuthor" type="text" required maxLength="120" pattern=".*\S.*" title="Enter an author with at least one non-space character." placeholder="Author name" /></label>
          <label>Publisher <span aria-hidden="true">*</span><input name="bookPublisher" type="text" required maxLength="120" pattern=".*\S.*" title="Enter a publisher name with at least one non-space character." placeholder="Publisher name" /></label>
          <label>ISBN <span aria-hidden="true">*</span><input name="bookIsbn" type="text" required maxLength="32" pattern=".*\S.*" title="Enter an ISBN with at least one non-space character." placeholder="ISBN" /></label>
          <label>
            Category <span aria-hidden="true">*</span>
            <select name="bookCategory" defaultValue="" required>
              <option value="" disabled>Select a category</option>
              {categories.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
          </label>
          <label>Price (₹) <span aria-hidden="true">*</span><input name="bookPrice" type="number" min="0.01" step="0.01" required placeholder="299.00" /></label>
          <label className="bookDescriptionField">Description <span aria-hidden="true">*</span><textarea name="bookDescription" rows="4" required maxLength="2000" placeholder="A short description of the book" /></label>
        </div>
        {error && <p className="adminFormMessage error" role="alert">{error}</p>}
        <button className="adminPrimaryButton" type="submit" disabled={loading}>{loading ? "Adding book..." : "Add book"}</button>
      </form>
    </section>
  );
}
