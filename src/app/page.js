"use client";
import { useState } from "react";
import { Input, Button } from "antd";
import { DeleteFilled, ArrowUpOutlined, ArrowDownOutlined } from "@ant-design/icons";

export default function Page() {
  const [tasks, setTasks] = useState(["Покушать", "Покодить", "Пойти спать"]);
  const [inputValue, setInputValue] = useState("");

  const addItem = () => {
    if (!inputValue.trim()) return;
    setTasks([...tasks, inputValue]);
    setInputValue("");
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  const moveTaskUp = (index) => {
    if (index > 0) {
      const switchedTasks = [...tasks];
      [switchedTasks[index], switchedTasks[index - 1]] = [switchedTasks[index - 1], switchedTasks[index]];
      setTasks(switchedTasks);
    }
  };

  const moveTaskDown = (index) => {
    if (index < tasks.length - 1) {
      const switchedTasks = [...tasks];
      [switchedTasks[index], switchedTasks[index + 1]] = [switchedTasks[index + 1], switchedTasks[index]];
      setTasks(switchedTasks);
    }
  };

  return (
    <div className="to-do-list">
      <h1>Список задач</h1>

      <div>
        <Input
          type="text"
          placeholder="Введите текст"
          value={inputValue}
          onKeyDown={(e) => e.key === "Enter" && addItem()}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <Button className="add-button" onClick={addItem}>
          Добавить задачу
        </Button>
      </div>

      <ol>
        {tasks.map((task, index) => (
          <li key={index}>
            <span className="text">{task}</span>
            <Button className="delete-button" onClick={() => deleteTask(index)}>
              <DeleteFilled />
            </Button>
            <Button className="move-button" onClick={() => moveTaskUp(index)}>
              <ArrowUpOutlined />
            </Button>
            <Button className="move-button" onClick={() => moveTaskDown(index)}>
              <ArrowDownOutlined />
            </Button>
          </li>
        ))}
      </ol>
    </div>
  );
}