"use client"
import { useState } from "react";
import InputTaskArea from "@/components/InputTaskArea";
import TaskList from "@/components/TaskList";

export default function ToDoListCard({ title, tasksList, setTasksList }) {

  const [inputValue, setInputValue] = useState("");

  const addItem = () => {
    if (!inputValue.trim()) return;
    setTasksList([...tasksList, inputValue]);
    setInputValue("");
  };

  const deleteTask = (index) => {
    setTasksList(tasksList.filter((_, i) => i !== index));
  };

  const moveTaskUp = (index) => {
    if (index > 0) {
      const switchedTasks = [...tasksList];
      [switchedTasks[index], switchedTasks[index - 1]] = [switchedTasks[index - 1], switchedTasks[index]];
      setTasksList(switchedTasks);
    }
  };

  const moveTaskDown = (index) => {
    if (index < tasksList.length - 1) {
      const switchedTasks = [...tasksList];
      [switchedTasks[index], switchedTasks[index + 1]] = [switchedTasks[index + 1], switchedTasks[index]];
      setTasksList(switchedTasks);
    }
  };

    return(<>
        <div className="to-do-list">
            <InputTaskArea
            title={title}
            inputValue={inputValue}
            addItem={addItem}
            setInputValue={setInputValue}/>
            
            <TaskList
            tasks={tasksList}
            deleteTask={deleteTask}
            moveTaskUp={moveTaskUp}
            moveTaskDown={moveTaskDown}/>
        </div>
    </>)
}