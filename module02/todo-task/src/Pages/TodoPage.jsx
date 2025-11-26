import TodoList from "../components/TodoList"; 
import TodoInput from "../components/TodoInput"; 
import { useState } from "react"; 

export default function TodoPage() {
    
    const [tasks, setTasks] = useState([]); 
    
    function addTask(task) { 
    setTasks([...tasks, task]); 
    
}

function deleteTask(index) { 
     setTasks(tasks.filter((_, i) => i !== index)); 
  } 


   return ( 
    <div className="container"> 
      <h1>Task Manager</h1> 
 
      <TodoInput onAdd={addTask} /> 
 
      <TodoList tasks={tasks} onDelete={deleteTask} /> 
    </div> 
  ); 
} 
