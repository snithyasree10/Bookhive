import { useEffect, useState } from "react";

function MyBooks(){

const [myBooks,setMyBooks] = useState([]);

useEffect(()=>{

const currentUser = JSON.parse(localStorage.getItem("currentUser"));
const borrowed = JSON.parse(localStorage.getItem("borrowedBooks")) || [];

if(currentUser){

const userBooks = borrowed.filter(
(book)=> book.student === currentUser.name
);

setMyBooks(userBooks);

}

},[]);

return(

<div style={{padding:"30px"}}>

<h2>My Borrowed Books</h2>

<table border="1" cellPadding="10" style={{width:"100%",textAlign:"center"}}>

<thead>

<tr>
<th>Title</th>
<th>Author</th>
<th>Borrow Date</th>
<th>Return Date</th>
<th>Action</th>
</tr>

</thead>

<tbody>

{myBooks.length === 0 ? (
<tr>
<td colSpan="5">No books borrowed</td>
</tr>
) : (

myBooks.map((book,index)=>(
<tr key={index}>

<td>{book.book}</td>
<td>{book.author}</td>
<td>{book.borrowDate}</td>
<td>{book.returnDate}</td>

<td>
<button>Return</button>
</td>

</tr>
))

)}

</tbody>

</table>

</div>

);

}

export default MyBooks;