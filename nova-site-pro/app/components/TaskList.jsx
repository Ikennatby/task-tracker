"use client"
import { useState } from "react";

function TaskList() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (!task.trim()) return;
    const newTask = { id: Date.now(), text: task };
    setTasks(prev => [...prev, newTask]);
    setTask("");
  };

  const deleteTask = (id) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  return (
    <div>
        <div className="input">
            <input className="input-area" value={task} onChange={e => setTask(e.target.value)} placeholder="New task" />
            <button className="add-button" onClick={addTask}> + </button>
        </div>
            <div>
                <ul>
                    {tasks.map(t => (
                    <li className="list" key={t.id}>
                        {t.text} <button className="del" onClick={() => deleteTask(t.id)}>Delete</button>
                    </li>
                    ))}
                </ul>
            </div>
    </div>
    
  );
}
export default TaskList;
