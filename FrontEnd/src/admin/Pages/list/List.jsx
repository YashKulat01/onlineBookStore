import "./List.css";

const books = [
  { title: "Atomic Habits", author: "James Clear", category: "Self Help", price: "299.00" },
  { title: "The Psychology of Money", author: "Morgan Housel", category: "Business", price: "349.00" },
  { title: "Dune", author: "Frank Herbert", category: "Science Fiction", price: "492.00" },
];

export default function BookList() {
  return (
    <section className="bookAdminPage cataloguePage">
      <header className="adminPageHeader catalogueHeader">
        <div>
          <p className="adminEyebrow">Catalogue</p>
          <h1>Book catalogue</h1>
          <p>Manage the books currently available in your store.</p>
        </div>
        <span className="catalogueCount">{books.length} books</span>
      </header>

      <div className="catalogueTableWrap">
        <table className="catalogueTable">
          <thead>
            <tr>
              <th scope="col">Book</th>
              <th scope="col">Author</th>
              <th scope="col">Category</th>
              <th scope="col">Price</th>
              <th scope="col"><span className="visuallyHidden">Actions</span></th>
            </tr>
          </thead>
          <tbody>
            {books.map((book) => (
              <tr key={book.title}>
                <td><strong>{book.title}</strong></td>
                <td>{book.author}</td>
                <td>{book.category}</td>
                <td className="cataloguePrice">₹{book.price}</td>
                <td className="catalogueAction">
                  <button type="button" className="adminDeleteButton">Remove</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
