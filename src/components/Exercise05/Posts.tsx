import React from "react";
import { Link } from "react-router-dom";
import { posts } from "./Post";

export default function Posts() {
  return (
    <div>
      <h2>Danh sách bài viết</h2>
      <ul>
        {posts.map((post) => (
          <li key={post.id} style={{ marginBottom: "10px" }}>
            <Link to={`/blog/posts/${post.id}`}>
              <strong>{post.title}</strong>
            </Link>
            <p>{post.excerpt}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
