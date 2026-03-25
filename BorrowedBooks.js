import { useEffect, useState } from "react";

function BorrowedBooks(){

const [borrowed,setBorrowed] = useState([]);

useEffect(()=>{

let data = JSON.parse(localStorage.getItem("borrowedBooks")) || [];
setBorrowed(data);

},[]);

const returnBook = (index)=>{

let updated = [...borrowed];

updated.splice(index,1);

setBorrowed(updated);

localStorage.setItem("borrowedBooks",JSON.stringify(updated));

alert("Book Returned");

};

return(

<div style={{padding:"30px"}}>

<h2>Borrowed Books (Staff)</h2>

<table border="1" cellPadding="10" style={{width:"100%",textAlign:"center"}}>

<thead>
<tr>
<th>Title</th>
<th>Author</th>
<th>Student</th>
<th>Borrow Date</th>
<th>Return Date</th>
<th>Action</th>
</tr>
</thead>

<tbody>

{borrowed.length === 0 ? (

<tr>
<td colSpan="6">No books borrowed</td>
</tr>

) : (

borrowed.map((book,index)=>(
<tr key={index}>

<td>{book.book}</td>
<td>{book.author}</td>
<td>{book.student}</td>
<td>{book.borrowDate}</td>
<td>{book.returnDate}</td>

<td>
<button onClick={()=>returnBook(index)}>
Return
</button>
</td>

</tr>
))

)}

</tbody>

</table>

</div>

);

}

export default BorrowedBooks;