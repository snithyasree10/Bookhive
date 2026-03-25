import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";

import Home from "./Home";
import Books from "./Books";
import Categories from "./Categories";
import Login from "./Login";
import Register from "./Register";
import Navbar from "./Navbar";
import MyBooks from "./MyBooks";
import BorrowedList from "./BorrowedList";
import Footer from "./Footer";

function App() {

return (

<BrowserRouter>

<Routes>



<Route
path="/"
element={
<>
<Navbar />
<Home />
<Footer />
</>
}
/>

<Route
path="/books"
element={
<>
<Navbar />
<Books />
<Footer />
</>
}
/>

<Route
path="/categories"
element={
<>
<Navbar />
<Categories />
<Footer />
</>
}
/>



<Route
path="/borrowed"
element={
<>

<BorrowedList />
</>
}
/>



<Route
path="/mybooks"
element={
<>

<MyBooks />
</>
}
/>


<Route path="/login" element={<Login />} />
<Route path="/register" element={<Register />} />

</Routes>

</BrowserRouter>

);

}

export default App;