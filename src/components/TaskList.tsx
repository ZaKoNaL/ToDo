"use client";
import { Button } from "antd";
import { DeleteFilled, ArrowUpOutlined, ArrowDownOutlined } from "@ant-design/icons";
import type { TTask } from "@/types/types";
import { deleteTask } from "@/store/reducers/cards";

interface Props {
    tasks: TTask[];
    deleteTask: (id: string) => void;
    moveTaskUp: (index: number) => void;
    moveTaskDown: (index: number) => void;
}
export default function TaskList({tasks = [], deleteTask, moveTaskUp, moveTaskDown}: Props) {
    return(
        <>
            <ol>
                {tasks.map((task, index) => (
                <li key={task.id}>
                    <span className="text">{task.text}</span>
                    <Button className="delete-button" onClick={() => deleteTask(task.id)}>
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