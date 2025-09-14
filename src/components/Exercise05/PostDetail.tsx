import React from "react";
import { useParams } from "react-router-dom";
import { posts } from "./Post";

export default function PostDetail() {
  const { id } = useParams();
  const post = posts.find((p) => p.id === Number(id));

  if (!post) return <h3>Không tìm thấy bài viết</h3>;

  return (
    <div>
      <h2>{post.title}</h2>
      <p>{post.content}</p>
    </div>
  );
}
