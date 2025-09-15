
function Task({id, text = "Default text", deleteTaskFunc}){
    return <div>
            <label>
            <input type="checkbox"/>{text}
            </label>
            <button onClick={() => deleteTaskFunc(id)}>Х</button>
            </div>
        
}

export default Task;