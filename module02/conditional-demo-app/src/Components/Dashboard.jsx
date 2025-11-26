import React, { useState } from 'react'

export default function Dashboard() {

    const [isLoggedIn, setIsLoggedIn] = useState(false);

    const handleLogin = () => {
        setIsLoggedIn(!isLoggedIn);
    }

    const showMessage = () => {
        if (isLoggedIn) {
            return <h2>Welcome back, User!</h2>;
        } else {
            return <h2>Please log in to continue.</h2>;
        }
    }

  return (
    <div>
        <button onClick={handleLogin}>{isLoggedIn ? 
        'Logout' : 'Login'}</button>
        {showMessage()}

        {isLoggedIn && "Your name is : " + "John Doe"}
        
            
    </div>
  )
}
