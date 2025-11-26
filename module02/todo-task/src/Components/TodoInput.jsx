import { useState } from "react"; 
 
export default function TodoInput({ onAdd }) { 
  const [task, setTask] = useState(""); 
 
  function handleAdd() { 
    if (!task.trim()) return; 
    onAdd(task); 
    setTask(""); 
  } 
 
  return ( 
    <div className="todo-input"> 
      <input 
        type="text" 
        placeholder="Enter task" 
        value={task} 
        onChange={(e) => setTask(e.target.value)} 
      /> 
 
      <button onClick={handleAdd}>Add Task</button> 
    </div> 
  ); 
}