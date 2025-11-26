import { useState } from "react"; 
 
export default function Register() { 
  const [form, setForm] = useState({ name: "", email: "", password: "" }); 
  const [errors, setErrors] = useState({}); 
 
  const validate = () => { 
    let temp = {}; 
 
    if (!form.name) temp.name = "Name is required"; 
    if (!form.email) temp.email = "Email is required"; 
    else if (!/\S+@\S+\.\S+$/.test(form.email)) temp.email = "Invalid email"; 
 
    if (!form.password) temp.password = "Password is required"; 
    else if (form.password.length < 6) 
      temp.password = "Minimum 6 characters required"; 
 
    setErrors(temp); 
    return Object.keys(temp).length === 0; 
  }; 
 
  const handleSubmit = (e) => { 
    e.preventDefault(); 
    if (validate()) alert("Registration Successful!"); 
  }; 
 
  return ( 
    <> 
      <h2>Register</h2> 
 
      <form onSubmit={handleSubmit}> 
        <label>Name</label><br /> 
        <input 
          type="text" 
          value={form.name} 
          onChange={(e) => setForm({ ...form, name: e.target.value })} 
        /> 
        <p style={{ color: "red" }}>{errors.name}</p> 
 
        <label>Email</label><br /> 
        <input 
          type="email" 
          value={form.email} 
          onChange={(e) => setForm({ ...form, email: e.target.value })} 
        /> 
        <p style={{ color: "red" }}>{errors.email}</p> 
 
        <label>Password</label><br /> 
        <input 
          type="password" 
          value={form.password} 
          onChange={(e) => setForm({ ...form, password: e.target.value })} 
        /> 
        <p style={{ color: "red" }}>{errors.password}</p> 
 
        <button>Register</button> 
      </form> 
    </> 
  ); 
} 