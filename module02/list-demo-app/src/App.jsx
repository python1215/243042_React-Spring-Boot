import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import FriendsList from './Components/FriendsList'
import CourseList from './Components/CourseList'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <h1>My List Demo App</h1>
      <FriendsList />
      <CourseList />
    </div>
  )
}

export default App
