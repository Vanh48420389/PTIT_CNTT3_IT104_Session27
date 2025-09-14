import { useParams, Link } from "react-router-dom";
import { products } from "./ProductList";

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <div style={{ padding: "20px" }}>
        <h2>Sản phẩm không tồn tại.</h2>
        <Link to="/products">Quay lại danh sách</Link>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>{product.name}</h1>
      <img src={product.image} alt={product.name} style={{ width: "400px" }} />
      <h3>Giá: {product.price.toLocaleString()} đ</h3>
      <p>{product.detail}</p>
      <Link to="/products"> Quay lại danh sách</Link>
    </div>
  );
}
