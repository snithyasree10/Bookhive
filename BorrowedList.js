import { useEffect, useState } from "react";

function BorrowedList(){

const [borrowed,setBorrowed] = useState([]);

useEffect(()=>{

let data = JSON.parse(localStorage.getItem("borrowedBooks")) || [];
setBorrowed(data);

},[]);

const returnBook = (index) => {

let updated = [...borrowed];

updated.splice(index,1);

setBorrowed(updated);

localStorage.setItem("borrowedBooks", JSON.stringify(updated));

alert("Book Returned");

};

return(

<div className="borrow-container">

<h2>Borrowed Books</h2>

<table border="1" cellPadding="10">

<thead>
<tr>
<th>Title</th>
<th>Student</th>
<th>Borrow Date</th>
<th>Return Date</th>
<th>Action</th>
</tr>
</thead>

<tbody>

{borrowed.length === 0 ? (

<tr>
<td colSpan="5">No books borrowed</td>
</tr>

) : (

borrowed.map((book,index)=>(
<tr key={index}>

<td>{book.book}</td>
<td>{book.student}</td>
<td>{book.borrowDate}</td>
<td>{book.returnDate || "Not returned"}</td>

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

export default BorrowedList;