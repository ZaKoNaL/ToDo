"use client";
import { Input, Button } from "antd";

interface Props {
    inputValue: string;
    addItem: () => void;
    setInputValue: (text: string) => void;
    buttonText?: string;
    placeholder?: string;
    className?: string;
}
export default function InputArea ({
    inputValue,
    addItem,
    setInputValue, 
    buttonText = "buttonText", 
    placeholder = "Введите текст",
    className = "input-area" }: Props) {
    return(
        <>
            <div className={className}>
                <Input
                maxLength={200}
                type="text"
                placeholder={placeholder}
                value={inputValue}
                onKeyDown={(e) => e.key === "Enter" && addItem()}
                onChange={(e) => setInputValue(e.target.value)}
                />
                <Button className="add-button" onClick={addItem}>
                {buttonText}
                </Button>
            </div>
        </>
    )
}