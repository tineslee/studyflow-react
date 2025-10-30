import React, { useState, useEffect } from "react";
import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";
import ProgressBar from "./components/ProgressBar";
import "./styles.css";

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  return (

    <div className={darkMode ? "app dark" : "app"}>
      <h1>📝 Lista de Tarefas</h1>
      <button onClick={() => setDarkMode(!darkMode)}>🌙 Alternar Tema</button>
      <TaskInput onAddTask={(task) => setTasks([...tasks, task])} />
      <TaskList tasks={tasks} setTasks={setTasks} />
      <ProgressBar tasks={tasks} />
    </div>
  );
}

export default App;

