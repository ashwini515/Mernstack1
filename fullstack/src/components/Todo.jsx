import React, { useState } from 'react'
        
const Todo = () => {
    const [todo, setTodo] = useState([]);
    const [task, setTask] = useState("");
    const [editing, setEditing] = useState(null);
    const handleAddorUpdate = (e) => {
        e.preventDefault();
        setTodo([...todo,{task:task,completed:false}])
     }
    const handleEdit = () => { }
    const handleDelete = () => { }
    const handleToggleComplete = (index) => {
    updateTodo[index].completed=updateTodo[Todo].completed
    setTodo(updateTodo);
};
    return (
        <div>
            <h1>Todo</h1>
            <label>Task:</label>
            <input type="text" placeholder='enter the task' value={task} onChange={(e) => setTask(e.target.value)} />
            <button onClick={handleAddorUpdate}>{editing === null ? "Add" : "update"}</button>
            <ul>
                {todo.map((todos, index) => (
                    <li key={index}>
                        <span style={{textDecoration:todos.completed?"line-through":"none",cursor:"pointer"}} onClick={(handleToggleComplete(index))}>{todos.task}</span>
                        <button onClick={()=>handleEdit(index)}>Edit</button>
                        <button onClick={()=>handleDelete(index)}>Delete</button>
                    </li>

                ))}
            </ul>
        </div>
    )
}

export default Todo
