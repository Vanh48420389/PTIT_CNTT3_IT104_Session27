import React from "react";
import { NavLink } from "react-router-dom";

export default function Header() {
  const linkStyle = ({ isActive }: { isActive: boolean }) => ({
    marginRight: "15px",
    padding: "8px 16px",
    textDecoration: "none",
    color: isActive ? "#fff" : "#000",
    backgroundColor: isActive ? "red" : "transparent",
    fontWeight: isActive ? "bold" : "normal",
  });

  return (
    <nav style={{ marginBottom: "20px" }}>
      <NavLink to="/" style={linkStyle} end>Home</NavLink>
      <NavLink to="/product" style={linkStyle}>Product</NavLink>
      <NavLink to="/detail" style={linkStyle}>Detail</NavLink>
    </nav>
  );
}
