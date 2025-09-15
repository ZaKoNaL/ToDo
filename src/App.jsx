import { useState, useRef } from 'react'
import Task from './task'


function App() {
  let taskText = "Задача";

  const [tasks, setTasks] = useState([]);
  const inputRef = useRef(null);

  const addItem = (event) => {

    event.preventDefault();
    if (!inputRef.current.value.trim()) return;

    const newTask = {
      id: Date.now(),
      text: inputRef.current.value,
    };
    setTasks(t => [...t, newTask]);
    inputRef.current.value = null;

  };

  const deleteTask = (id) => {
    setTasks(t => t.filter(task => task.id !== id))
  }


  return (
    <div>
      <form onSubmit={addItem}>
        <input type="text" placeholder="Введите текст" ref = {inputRef}/><br/>
        <button type="submit">Добавить задачу</button>
      </form>
      <div>
        {tasks.map((task) => (
          <Task
          key={task.id}
          id={task.id}
          text={task.text}
          deleteTaskFunc={deleteTask}/>))}
      </div>


    </div>
  )
    
  }


export default App
