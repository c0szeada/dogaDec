import Database from "better-sqlite3";

const db=new Database('./data/database.sqlite')

db.prepare(`CREATE TABLE IF NOT EXISTS books ( 
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT
    author TEXT
    year TEXT)`).run();
    
export const getBooks = () => db.prepare("SELECT * FROM books").all();
export const getBook = () => db.prepare("SELECT * FROM books WHERE id = ?").get(id);
export const seveBooks = (title, author, year) => db.prepare("INSERT INTO books(title, author, year) VALUES(?,?,?)").run(title,author,year);
export const updateBooks = (id,title,author,year) => db.prepare("UPDATE books SET title = ?,author = ?, year = ? WHERE id = ?").run(id,title,author,year);

const books=getBooks();
if (books.length == 0){
    saveBooks("Kisbela2", "Michael Kors","1999");
    saveBooks("Kisbela4","Wayne Rooney","2010");
    saveBooks("Kisbela7","John Wick","2020");

}

export default db;
