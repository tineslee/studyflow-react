import React, { useState } from "react";

function TaskInput({ onAddTask }) {
  const [text, setText] = useState("");
  const [category, setCategory] = useState("Geral");

  const handleAdd = () => {
    if (!text.trim()) return;
    onAddTask({ text, category, done: false });
    setText("");
  };

  return (
    <div>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Digite uma tarefa..."
      />
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="Geral">Geral</option>
        <option value="Matemática">Matemática</option>
        <option value="História">História</option>
        <option value="Biologia">Biologia</option>
      </select>
      <button onClick={handleAdd}>Adicionar</button>
    </div>
  );
}

export default TaskInput;
