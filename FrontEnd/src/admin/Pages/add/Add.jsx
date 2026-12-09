import "./Add.css";

const categories = [
  "Fiction",
  "Non-fiction",
  "Science fiction",
  "Fantasy",
  "History",
  "Science & technology",
  "Biography & autobiography",
  "Business & management",
  "Comics",
  "Children",
];

export default function AddBook() {
  return (
    <section className="bookAdminPage addBookPage">
      <header className="adminPageHeader">
        <p className="adminEyebrow">Catalogue</p>
        <h1>Add a book</h1>
        <p>Add a title and its details to your bookstore catalogue.</p>
      </header>

      <form className="bookForm">
        <div className="bookCoverField">
          <label htmlFor="bookImage">Cover image</label>
          <label className="bookImagePicker" htmlFor="bookImage">
            <span>Choose a cover image</span>
          </label>
          <input id="bookImage" type="file" accept="image/*" hidden />
        </div>

        <div className="bookFormFields">
          <label>
            Book title <span aria-hidden="true">*</span>
            <input name="bookTitle" type="text" maxLength="160" placeholder="e.g. The Midnight Library" />
          </label>
          <label>
            Author <span aria-hidden="true">*</span>
            <input name="bookAuthor" type="text" maxLength="120" placeholder="Author name" />
          </label>
          <label>
            Publisher
            <input name="bookPublisher" type="text" maxLength="120" placeholder="Publisher name" />
          </label>
          <label>
            ISBN
            <input name="bookIsbn" type="text" maxLength="32" placeholder="ISBN (optional)" />
          </label>
          <label>
            Category <span aria-hidden="true">*</span>
            <select name="bookCategory" defaultValue="">
              <option value="" disabled>Select a category</option>
              {categories.map((category) => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </label>
          <label>
            Price (₹) <span aria-hidden="true">*</span>
            <input name="bookPrice" type="number" min="0.01" step="0.01" placeholder="299.00" />
          </label>
          <label className="bookDescriptionField">
            Description
            <textarea name="bookDescription" rows="4" maxLength="2000" placeholder="A short description of the book" />
          </label>
        </div>

        <button className="adminPrimaryButton" type="button">Add book</button>
      </form>
    </section>
  );
}
