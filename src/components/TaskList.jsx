"use client";
import { Button } from "antd";
import { DeleteFilled, ArrowUpOutlined, ArrowDownOutlined } from "@ant-design/icons";

export default function TaskList({tasks = [], deleteTask, moveTaskUp, moveTaskDown}) {
    return(
        <>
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
        </>
    )
}