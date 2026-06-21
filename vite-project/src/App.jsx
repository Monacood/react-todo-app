import { useState } from "react";

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  function addTask() {
    if (input.trim() === "") {
      alert("Please write a task");
      return;
    }
  
    setTasks([...tasks, input]);
    setInput("");
  }
  function deleteTask(indexToDelete) {
    const newTasks = tasks.filter((_, index) => index !== indexToDelete);
    setTasks(newTasks);
  }
  return (
    <div className="container">
      <h1>To Do List</h1>
  
      <input
  type="text"
  value={input}
  onChange={(e) => setInput(e.target.value)}
  onKeyDown={(e) => {
    if (e.key === "Enter") {
      addTask();
    }
  }}
  placeholder="Write a task..."
/>
      <button onClick={addTask}>Add</button>
      {tasks.length === 0 ? (
  <p>No tasks yet 📝</p>
) : (
  <ul>
    {tasks.map((task, index) => (
      <li key={index}>
        {task}
        <button onClick={() => deleteTask(index)}>❌</button>
      </li>
    ))}
  </ul>
)}
    </div>
  );
}

export default App;