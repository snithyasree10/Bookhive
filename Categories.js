import books from "./books.json";

function Categories() {

const categories = ["Programming", "History", "Science", "Story"];

return (

<div style={{ padding: "60px" }}>

<h1 style={{ textAlign: "center" }}>Book Categories</h1>

{categories.map((category) => {

const filteredBooks = books.filter(
(book) => book.category === category
);

return (

<div key={category} style={{ marginTop: "40px" }}>

<h2>{category} Books</h2>

<div className="book-grid">

{filteredBooks.map((book) => (

<div className="book-card" key={book.id}>

<img src={book.image} alt={book.title} width="120"/>

<h3>{book.title}</h3>

<p>Author: {book.author}</p>

{book.available ? (
<button>Borrow</button>
) : (
<button disabled>Not Available</button>
)}

</div>

))}

</div>

</div>

);

})}

</div>

);

}

export default Categories;