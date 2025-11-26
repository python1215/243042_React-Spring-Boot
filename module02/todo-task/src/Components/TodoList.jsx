export default function TodoList({ tasks, onDelete }) { 
  return ( 
    <ul className="todo-list"> 
      {tasks.map((task, index) => ( 
        <li key={index}> 
          {task} 
          <button onClick={() => onDelete(index)}> delete</button> 
        </li> 
      ))} 
    </ul> 
  ); 
}