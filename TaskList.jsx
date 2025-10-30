import React from "react";

function TaskList({ tasks, setTasks }) {
  const toggleDone = (index) => {
    const updated = [...tasks];
    updated[index].done = !updated[index].done;
    setTasks(updated);
  };

  const removeTask = (index) => {
    const updated = tasks.filter((_, i) => i !== index);
    setTasks(updated);
  };

  return (
    <ul>
      {tasks.map((task, i) => (
        <li key={i} className={task.done ? "done" : ""}>
          <span onClick={() => toggleDone(i)}>
            {task.text} <em>({task.category})</em>
          </span>
          <button onClick={() => removeTask(i)}>🗑️</button>
        </li>
      ))}
    </ul>
  );
}

export default TaskList;
