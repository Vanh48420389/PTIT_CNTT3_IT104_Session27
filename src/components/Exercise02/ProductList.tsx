import { Link } from "react-router-dom";

export const products = [
  {
    id: 1,
    name: "Laptop Dell XPS 13",
    price: 25000000,
    description: "Laptop mỏng nhẹ, hiệu năng mạnh mẽ.",
    detail:
      "Dell XPS 13 sở hữu màn hình viền siêu mỏng, hiệu năng cao với Intel Core i7, RAM 16GB. Rất phù hợp cho lập trình và công việc văn phòng.",
    image: "https://bizweb.dktcdn.net/thumb/grande/100/512/769/products/dell-xps-13-9340-2.webp?v=1716793972937",
  },
  {
    id: 2,
    name: "iPhone 14 Pro",
    price: 30000000,
    description: "Điện thoại cao cấp của Apple.",
    detail:
      "iPhone 14 Pro với màn hình Super Retina XDR, chip A16 Bionic, camera 48MP cho chất lượng ảnh xuất sắc.",
    image: "https://cdn2.fptshop.com.vn/unsafe/828x0/filters:format(webp):quality(75)/2022_10_28_638025697711023686_iPhone%2014%20Promax%20(8).jpg",
  },
  {
    id: 3,
    name: "Samsung Galaxy S23",
    price: 27000000,
    description: "Smartphone flagship của Samsung.",
    detail:
      "Galaxy S23 có thiết kế sang trọng, màn hình AMOLED 120Hz và cụm camera mạnh mẽ, hỗ trợ quay video 8K.",
    image: "https://cdn2.cellphones.com.vn/insecure/rs:fill:0:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/s/2/s23-ultra-xanh_4_1_3.png",
  },
  {
    id: 4,
    name: "Sony WH-1000XM5",
    price: 9000000,
    description: "Tai nghe chống ồn cao cấp.",
    detail:
      "Sony WH-1000XM5 nổi bật với khả năng chống ồn vượt trội, pin 30 giờ, âm thanh Hi-Res Audio.",
    image: "https://product.hstatic.net/1000340975/product/1652444420_1706394_82065d51a6154d8eb6f825eda2c07536_master.jpg",
  },
  
];

export default function ProductList() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Danh sách sản phẩm</h1>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        {products.map((p) => (
          <div
            key={p.id}
            style={{
              border: "1px solid #ccc",
              borderRadius: "8px",
              padding: "15px",
              background: "#fafafa",
              textAlign: "center",
            }}
          >
            <img src={p.image} alt={p.name} style={{ width: "300px", height: "200px", objectFit: "cover" }} />
            <h3>{p.name}</h3>
            <p>Giá: {p.price.toLocaleString()} đ</p>
            <p>{p.description}</p>
            <Link to={`/products/${p.id}`}>Xem chi tiết</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
