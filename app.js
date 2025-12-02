import express from "express";
import * as db from "./data/doga.js"

const PORT = 3010;
const app = express();
app.use(express.json());

app.get("/books", (req,res)=>{
    const books = db.getBooks();
    res.status(200).json(books);
});

app.get("/books/id", (req,res)=>{
    const books = db.getBooks(req.params.id);
    if(!book) return res.status(400).json("Missing data!");
    res.status(200).json(books);
});
app.post("/books", (req,res)=>{
    const {title, author, year} =req.body;
    if (!title || !author || !year){
        return res.status(400).json("Missing data!");
    }
    const saved =db.saveBooks(title,author,year)
    const book = db.getBook(saved.lastInsertRowid);
    res.status(201).json(book);
});
app.put("/books/id", (req,res)=>{
    const id =req.params.id;
    const existing = db.getBook(id)
    if (!existing) return res.status(400).json("Book not found")



    const {title, author, year} =req.body;
    if (!title || !author || !year){
        return res.status(400).json("Missing data!");
    }

});
app.listen (PORT, () =>{
    console.log(`Server runs on${PORT}`)
})