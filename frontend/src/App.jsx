import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "http://localhost:5000/books";

function App() {
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState({
    title: "",
    author: "",
    category: "",
    publishedYear: "",
    availableCopies: "",
  });

  const fetchBooks = async () => {
    const res = await fetch(API_URL);
    const data = await res.json();
    setBooks(data);
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addBook = async () => {
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        publishedYear: Number(form.publishedYear),
        availableCopies: Number(form.availableCopies),
      }),
    });

    setForm({
      title: "",
      author: "",
      category: "",
      publishedYear: "",
      availableCopies: "",
    });

    fetchBooks();
  };

  const updateCopies = async (id, change) => {
    await fetch(`${API_URL}/${id}/copies`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ change }),
    });

    fetchBooks();
  };

  const deleteBook = async (id) => {
    await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });

    fetchBooks();
  };

  return (
    <div className="container">
      <h1>Library Book Management</h1>

      <h3>Add Book (POST)</h3>
      <form onSubmit={(e) => e.preventDefault()}>
        <input name="title" placeholder="Title" value={form.title} onChange={handleChange} />
        <input name="author" placeholder="Author" value={form.author} onChange={handleChange} />
        <input name="category" placeholder="Category" value={form.category} onChange={handleChange} />
        <input name="publishedYear" placeholder="Year" value={form.publishedYear} onChange={handleChange} />
        <input name="availableCopies" placeholder="Copies" value={form.availableCopies} onChange={handleChange} />
        <button onClick={addBook}>Add Book</button>
      </form>

      <h3>Book List (GET)</h3>
      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Category</th>
            <th>Copies</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.map((b) => (
            <tr key={b._id}>
              <td>{b.title}</td>
              <td>{b.category}</td>
              <td>{b.availableCopies}</td>
              <td>
                <button className="action plus" onClick={() => updateCopies(b._id, 1)}>+1</button>
                <button className="action minus" onClick={() => updateCopies(b._id, -1)}>-1</button>
                <button className="action delete" onClick={() => deleteBook(b._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
