import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import EventsDemo from './Components/EventsDemo'
import Counter from './Components/Counter'
import NameInput from './Components/NameInput'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>Working with state management and event handling</h1>
      {/* <EventsDemo/> */}
      <Counter/>
      <NameInput/>

    </>
  )
}

export default App
