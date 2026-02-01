import React, { useState } from "react";

const ToDoComponent = () => {
  const [tasks, setTasks] = useState(["Do Laundry", "Dishesh"]);
  const [newTask, setNewTask] = useState("");

  function handleInput(e) {
    setNewTask(e.target.value);
  }
  function addTask() {
    setTasks((t) => [...t, newTask]);
    setNewTask("");
  }

  return (
    <div className="ToDoList">
      <h1 className="main-heading">ToDo List</h1>
      <div className="Input">
        <input
          className="task-input"
          value={newTask}
          placeholder="Enter Task"
          onChange={handleInput}
        ></input>
        <button className="Submit_task" onClick={addTask}>
          Submit
        </button>
      </div>

      <ul>
        {tasks.map((task, index) => (
          <li key={index}>
            <span className="text">{task}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ToDoComponent;
