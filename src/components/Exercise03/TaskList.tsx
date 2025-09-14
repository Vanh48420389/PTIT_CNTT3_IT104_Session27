import React from "react";
import { Link } from "react-router-dom";
import { tasks } from "./Tasks";

export default function TaskList() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Danh sách công việc</h2>
      <ul>
        {tasks.map((task) => (
          <li key={task.id} style={{ marginBottom: "10px" }}>
            <Link to={`/task/${task.id}`}>
              <strong>{task.title}</strong> - {task.description}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
