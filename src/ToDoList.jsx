import React, {useState} from "react"

function ToDoList () {

    const [tasks, setTasks] = useState([]);
    const [newTask, setNewTask] = useState("");
    const [editingIndex, setEditingIndex] = useState(null);
    const [editingTask, setEditingTask] = useState("");
    
    function handleInputChange(event) {

        setNewTask(event.target.value);

    }

    function addTask () {

        if(newTask.trim() !== ""){
            setTasks(t => [...t, newTask]);
            setNewTask("");
        }

    }

    function deleteTask (index) {
        const updatedTasks = tasks.filter((_,i) => i !== index);
        setTasks(updatedTasks);
    }

    function moveTaskUp (index) {

        if(index>0){
            const updatedTasks = [...tasks];
            [updatedTasks[index],updatedTasks[index-1]] = [updatedTasks[index-1],updatedTasks[index]];
            setTasks(updatedTasks);
        }

    }

    function moveTaskDown (index) {
        if(index < tasks.length-1){
            const updatedTasks = [...tasks];
            [updatedTasks[index],updatedTasks[index+1]] = [updatedTasks[index+1],updatedTasks[index]];
            setTasks(updatedTasks);
        }
    }

    function startEditing (index) {
        setEditingIndex(index);
        setEditingTask(tasks[index]);
    }

    function saveTask(index) {
        const updatedTasks = [...tasks];
        updatedTasks[index] = editingTask;
        setTasks(updatedTasks);
        setEditingIndex(null);
        setEditingTask("");
    }

    function cancelEditing () {
        setEditingIndex(null);
        setEditingTask("");
    }

    return (
        <div className="to-do-list">

            <h1>To-Do-List</h1>

            <div>
                <input type="text" placeholder="Enter a task..." value={newTask} onChange={handleInputChange} />
                <button className="add-button" onClick={addTask}>Add</button>
            </div>

            <ol>
                {tasks.map((task,index) => 
                <li key={index}>
                    {editingIndex === index ? (
                        <>
                            <input type="text" value={editingTask} onChange={(e) => setEditingTask(e.target.value)} />
                            <button className="save-button" onClick={() => saveTask(index)}>Save</button>
                            <button className="cancel-button" onClick={cancelEditing}>Cancel</button>
                        </>
                    ) : (
                        <>
                            <span className="text">{task}</span>
                            <button className="edit-button" onClick={() => startEditing(index)}>Edit</button>
                            <button className="delete-button" onClick={() => deleteTask(index)}>Delete</button>
                            <button className="move-button" onClick={() => moveTaskUp(index)}>👆</button>
                            <button className="move-button" onClick={() => moveTaskDown(index)}>👇</button>
                        </>
                     )}
                </li>
                )}
            </ol>

        </div>
    )
}

export default ToDoList