const express = require('express');
const app = express();

const books = [{ id: 1, title: "The Great Gatsby", author: "F. Scott Fitzgerald", year: 1925, available: true },
{ id: 2, title: "1984", author: "George Orwell", year: 1949, available: false },
{ id: 3, title: "Pride and Prejudice", author: "Jane Austen", year: 1813, available: true },
{ id: 4, title: "The Hobbit", author: "J.R.R. Tolkien", year: 1937, available: true },
{ id: 5, title: "To Kill a Mockingbird", author: "Harper Lee", year: 1960, available: false }
];

app.get('/books', (req, res) => {
    res.status(200).send(books);
});

app.get('/books/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const book = books[id - 1];
    if (!book) {
        res.status(404).send("Book not found");
    }
    res.status(200).send(book);
});

app.post('/books', (req, res) => {
    const { title, author } = req.body;
    if (!title || !author) {
        res.status(400).send("Title and Author are required!");
    }
    const newBook = {
        id: books.length + 1,
        title: title,
        author: author,
        year: 1955,
        available: true
    };

    books.push(newBook);
    res.status(201).send(newBook);
})

app.delete('/books/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const index = books.findIndex(b => b.id === id);
    if (index === -1) {
        res.status(404).send("Book not found");
    }
    const deletedBook = books.splice(index, 1);
    res.status(200).send("Book deleted!");

})

app.listen(5000, () => {
    console.log("server started listening on port 5000");
})