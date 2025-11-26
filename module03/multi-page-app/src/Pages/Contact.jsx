import { useRef, useState } from "react"; 
 
export default function Contact() { 
  const nameRef = useRef(); 
  const messageRef = useRef(); 
  const [error, setError] = useState(""); 
 
  const handleSubmit = (e) => { 
    e.preventDefault(); 
 
    if (!nameRef.current.value || !messageRef.current.value) { 
      setError("All fields are required"); 
      return; 
    } 
 
    setError(""); 
    alert("Message sent!"); 
  }; 
 
  return ( 
    <> 
      <h2>Contact Us</h2> 
 
      <form onSubmit={handleSubmit}> 
        <label>Name</label><br /> 
        <input type="text" ref={nameRef} /> 
 
        <label>Message</label><br /> 
        <textarea ref={messageRef}></textarea> 
 
        <p style={{ color: "red" }}>{error}</p> 
        <button>Send</button> 
      </form> 
    </> 
  ); 
} 
