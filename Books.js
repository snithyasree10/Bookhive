import books from "./books.json";

function Books(){

const borrowBook = (book) => {

const currentUser = JSON.parse(localStorage.getItem("currentUser"));

let borrowed = JSON.parse(localStorage.getItem("borrowedBooks")) || [];

const newBorrow = {
  book: book.title,
  author: book.author,
  student: currentUser.name,
  borrowDate: new Date().toDateString(),
  returnDate: new Date(Date.now() + 7*24*60*60*1000).toDateString()
};

borrowed.push(newBorrow);

localStorage.setItem("borrowedBooks", JSON.stringify(borrowed));

alert("Book Borrowed");

window.location.reload(); 
};



const isBorrowed = (title) => {
let borrowed = JSON.parse(localStorage.getItem("borrowedBooks")) || [];
return borrowed.some((b) => b.book === title);
};

return(

<div className="books-container">

<h2>Books List</h2>

<div className="book-grid">

{books.map((book)=>(

<div key={book.id} className="book-card">

<img src={book.image} alt={book.title} className="book-img" />

<h3>{book.title}</h3>
<p>Author: {book.author}</p>
<p>Category: {book.category}</p>

{
isBorrowed(book.title) ? (
<button disabled style={{background:"gray"}}>
Not Available
</button>
) : (
<button onClick={()=>borrowBook(book)}>
Borrow Book
</button>
)
}

</div>

))}

</div>

</div>

);

}

export default Books;