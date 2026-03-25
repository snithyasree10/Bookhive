import { useState } from "react";
import "./App.css";

function Register(){

const[user,setUser]=useState({
name:"",
email:"",
password:"",
role:"student"
});

const handleChange=(e)=>{
setUser({
...user,
[e.target.name]:e.target.value
});
};

const handleRegister = (e) => {
  e.preventDefault();

  let users = JSON.parse(localStorage.getItem("users")) || [];

  users.push(user);

  localStorage.setItem("users", JSON.stringify(users));

  alert("Registration Successful");
};

return(

<div className="auth-page">

<div className="form-box">

<h2>Register</h2>

<form onSubmit={handleRegister}>

<input
type="text"
name="name"
placeholder="Enter Name"
onChange={handleChange}
/>

<input
type="email"
name="email"
placeholder="Enter Email"
onChange={handleChange}
/>

<input
type="password"
name="password"
placeholder="Enter Password"
onChange={handleChange}
/>

<select name="role" onChange={handleChange}>
<option value="student">Student</option>
<option value="staff">Staff</option>
</select>

<button type="submit">Register</button>

</form>

</div>

</div>

);

}

export default Register;