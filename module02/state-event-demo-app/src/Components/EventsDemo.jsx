import React from 'react'

export default function EventsDemo() {

    const handleClick = () => {
        alert("Button clicked!")
    }

    const handleClickWithParams = (message) => {
        alert("button clicked! " + message)
    }

    const mouseOverHandler = () => {
        alert("Mouse over event triggered!")
    }
  return (
    
      <div>
        <button onClick={handleClick}>Click Me</button>
        <button onClick={() => handleClickWithParams("Hello from EventsDemo component")}>
            Click Me with Params</button>
        
        <p onMouseOver={mouseOverHandler}>Mouse over me! to trigger an event</p>
        
    </div>
    
  )
}
