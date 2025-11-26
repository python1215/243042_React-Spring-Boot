import React, { useState } from 'react'

export default function NameInput() {

    const [name, setName] = useState("");

    const handleInputChange = (event) => {
        setName(event.target.value);
        
    }

  return (
    <div>
         <p>Your name is: {name}</p>
        <input type="text"  onChange={handleInputChange} value={name} />
       
    </div>
  )
}
