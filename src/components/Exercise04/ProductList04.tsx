import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { products } from "./products";

export default function ProductList04() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [keyword, setKeyword] = useState(searchParams.get("search") || "");

  useEffect(() => {
    setKeyword(searchParams.get("search") || "");
  }, [searchParams]);

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(keyword.toLowerCase())
  );

  const handleSearch = () => {
    if (keyword.trim() !== "") {
      setSearchParams({ search: keyword });
    } else {
      setSearchParams({});
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Danh sách sản phẩm</h2>
      <input
        type="text"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        placeholder="Nhập từ khóa..."
      />
      <button onClick={handleSearch}>Search</button>

      <ul style={{ marginTop: "20px" }}>
        {filteredProducts.map((p) => (
          <li key={p.id}>
            <strong>{p.name}</strong> - {p.price.toLocaleString()} VND
            <p>{p.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
