"use client"
import { useState } from "react";
import InputArea from "@/components/InputArea";
import TaskList from "@/components/TaskList";
import { Button } from "antd";
import { CloseOutlined } from "@ant-design/icons";

export default function ToDoListCard({ title = "Undefined title",
                                      tasksList,
                                      setTasksList,
                                      deleteCardFunction }) {

  const [inputValue, setInputValue] = useState("");

  const addItem = () => {
    if (!inputValue.trim()) return;
    const newTask = {
      id: crypto.randomUUID(),
      text: inputValue
    }
    setTasksList([...tasksList, newTask]);
    setInputValue("");
  };

  const deleteTask = (id) => {
    setTasksList(tasksList.filter((task) => task.id !== id));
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
            <h1>{title}</h1>
            <Button
              className="delete-card-btn"
              icon={<CloseOutlined />}
              onClick={deleteCardFunction}/>
            <InputArea
              inputValue={inputValue}
              addItem={addItem}
              setInputValue={setInputValue}
              buttonText="Добавить задачу"
            />
            
            <TaskList
              tasks={tasksList}
              deleteTask={deleteTask}
              moveTaskUp={moveTaskUp}
              moveTaskDown={moveTaskDown}/>
        </div>
    </>)
}