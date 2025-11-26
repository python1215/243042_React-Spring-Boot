import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Person from './Components/person'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>Working with PROPS in react</h1>
      <Person fistName="John" lastName="Doe" age={30} />
      <Person fistName="Jane" lastName="Smith" age={25} />
    </>
  )
}

export default App
