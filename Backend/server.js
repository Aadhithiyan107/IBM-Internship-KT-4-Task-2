const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect("mongodb://localhost:27017/libraryDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

const bookSchema = new mongoose.Schema({
  title: String,
  author: String,
  category: String,
  publishedYear: Number,
  availableCopies: {
    type: Number,
    min: 0
  }
});

const Book = mongoose.model("Book", bookSchema);

/* CREATE */
app.post("/books", async (req, res) => {
  try {
    const book = new Book(req.body);
    await book.save();
    res.status(201).json(book);
  } catch {
    res.status(400).json({ error: "Invalid data" });
  }
});

/* READ */
app.get("/books", async (req, res) => {
  res.json(await Book.find());
});

app.get("/books/category/:category", async (req, res) => {
  res.json(await Book.find({ category: req.params.category }));
});

app.get("/books/after/2015", async (req, res) => {
  res.json(await Book.find({ publishedYear: { $gt: 2015 } }));
});

/* UPDATE */
app.put("/books/:id/copies", async (req, res) => {
  const book = await Book.findById(req.params.id);
  if (!book) return res.status(404).json({ error: "Book not found" });

  if (book.availableCopies + req.body.change < 0)
    return res.status(400).json({ error: "Negative stock not allowed" });

  book.availableCopies += req.body.change;
  await book.save();
  res.json(book);
});

app.put("/books/:id/category", async (req, res) => {
  const book = await Book.findByIdAndUpdate(
    req.params.id,
    { category: req.body.category },
    { new: true }
  );
  if (!book) return res.status(404).json({ error: "Book not found" });
  res.json(book);
});

/* DELETE */
app.delete("/books/:id", async (req, res) => {
  const book = await Book.findById(req.params.id);
  if (!book) return res.status(404).json({ error: "Book not found" });
  if (book.availableCopies !== 0)
    return res.status(400).json({ error: "Cannot delete book with copies" });

  await book.deleteOne();
  res.json({ message: "Book deleted" });
});

app.listen(5000, () => console.log("Server running on port 5000"));
