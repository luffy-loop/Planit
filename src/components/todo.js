import React, { useState } from "react";
import "./todo.css";

function Todo() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [added, setAdded] = useState(0);
  const [completed, setCompleted] = useState(0);

  const addTask = () => {
    if (!task.trim()) return;
    setTasks([...tasks, { text: task, done: false }]);
    setAdded(added + 1);
    setTask("");
  };

  const toggleTask = (index) => {
    const updated = [...tasks];
    updated[index].done = !updated[index].done;
    setTasks(updated);
    setCompleted(
      updated[index].done ? completed + 1 : completed - 1
    );
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <div className="page">
      <div className="todo-app">
        <h1 className="logo">✅ Todoist</h1>

        <div className="input-box">
          <input
            placeholder="What's up ?..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />
          <button onClick={addTask}>+</button>
        </div>

        <ul className="task-list">
          {tasks.map((t, i) => (
            <li key={i} className={t.done ? "done" : ""}>
              <span onClick={() => toggleTask(i)}>✔</span>
              {t.text}
              <button onClick={() => deleteTask(i)}>✖</button>
            </li>
          ))}
        </ul>

        <hr />

        <div className="stats">
          <div className="card">
            <p>Added</p>
            <h3>{added} items</h3>
          </div>
          <div className="card">
            <p>Completed</p>
            <h3>{completed} items</h3>
          </div>
          <div className="card">
            <p>Pending</p>
            <h3>{tasks.length - completed} items</h3>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Todo;
