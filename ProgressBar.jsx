import React from "react";

function ProgressBar({ tasks }) {
  const total = tasks.length;
  const done = tasks.filter((t) => t.done).length;
  const percent = total ? Math.round((done / total) * 100) : 0;

  return <div id="progress">Progresso: {percent}%</div>;
}

export default ProgressBar;
