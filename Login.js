import { useState } from "react";

function Login() {

const [user,setUser] = useState({
email:"",
password:""
});

const handleChange = (e) => {
setUser({
...user,
[e.target.name]:e.target.value
});
};

const handleLogin = (e) => {

e.preventDefault();

let users = JSON.parse(localStorage.getItem("users")) || [];

const foundUser = users.find(
(u) => u.email === user.email && u.password === user.password
);

if(foundUser){

localStorage.setItem("currentUser", JSON.stringify(foundUser));

alert("Login Successful");

window.location.href = "/";   

}
else{
alert("Invalid Email or Password");
}

};

return(

<div className="form-container">

<h2>Login</h2>

<form onSubmit={handleLogin}>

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

<button type="submit">Login</button>

</form>

</div>

);

}

export default Login;