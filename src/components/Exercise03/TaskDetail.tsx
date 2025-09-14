import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { tasks } from "./Tasks";

export default function TaskDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const task = tasks.find((t) => t.id === Number(id));

  if (!task) {
    return <h3>Không tìm thấy công việc!</h3>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>{task.title}</h2>
      <p>{task.description}</p>
      <button onClick={() => navigate("/")}>Quay lại</button>
    </div>
  );
}
