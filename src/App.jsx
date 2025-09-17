import { useState, useRef } from 'react'

function App() {
  let taskText = "Задача";

  const [tasks, setTasks] = useState(["Покушать", "Покодить", "Пойти спать"]);
  const [inputValue, setInputValue] = useState("");

  const addItem = () => {

    if (!inputValue.trim()) return;

    setTasks([...tasks, inputValue]);
    setInputValue("");

  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => index !== i));
  }

  const moveTaskUp = (index) => {
    if(index > 0){
      const switchedTasks = [...tasks];
      [switchedTasks[index], switchedTasks[index - 1]] = [switchedTasks[index - 1], switchedTasks[index]];
      setTasks(switchedTasks);
    }
  }

  const moveTaskDown = (index) => {
    if(index < tasks.length - 1){
      const switchedTasks = [...tasks];
      [switchedTasks[index], switchedTasks[index + 1]] = [switchedTasks[index + 1], switchedTasks[index]];
      setTasks(switchedTasks);
    }
  }

  return (
    <div className="to-do-list">

      <h1>Список задач</h1>

      <div>
        <input
          type="text"
          placeholder="Введите текст"
          value = {inputValue}
          onKeyDown = {event => event.key === "Enter" && addItem()}
          onChange = {event => setInputValue(event.target.value)}/>
        <button
          className="add-button"
          onClick={addItem}>
          Добавить задачу
        </button>
      </div>

      <ol>
        {tasks.map((task, index) =>
          <li key={index}>
            <span className="text">{task}</span>
            <button
              className='delete-button'
              onClick={() => deleteTask(index)}>
              Удалить
            </button>
            <button
              className='move-button'
              onClick={() => moveTaskUp(index)}>
              ⬆️
            </button>
            <button
              className='move-button'
              onClick={() => moveTaskDown(index)}>
              ⬇️
            </button>
          </li>)}
      </ol>


    </div>
  )
    
  }


export default App
