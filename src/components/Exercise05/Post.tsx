export interface Post {
  id: number;
  title: string;
  excerpt: string;
  content: string;
}

export const posts: Post[] = [
  {
    id: 1,
    title: "Giới thiệu React Router",
    excerpt: "Làm quen với điều hướng trong ứng dụng React.",
    content:
      "React Router là thư viện phổ biến để điều hướng trong ứng dụng React. Nó cho phép chúng ta quản lý các route, truyền tham số qua URL, và xây dựng các ứng dụng single-page app một cách dễ dàng. Đây là công cụ quan trọng cho bất kỳ dự án React nào.",
  },
  {
    id: 2,
    title: "Hiểu về useState",
    excerpt: "Hook cơ bản để quản lý state trong function component.",
    content:
      "useState cho phép bạn khai báo biến state trong function component. Nó trả về một cặp giá trị: state hiện tại và hàm để cập nhật state đó. Đây là hook được dùng nhiều nhất khi làm việc với React.",
  },
  {
    id: 3,
    title: "Tìm hiểu useEffect",
    excerpt: "Hook dùng để xử lý side-effect trong React.",
    content:
      "useEffect cho phép bạn thực hiện các side-effect như gọi API, thao tác DOM, hoặc đăng ký sự kiện. Nó có thể được cấu hình để chạy sau mỗi lần render, hoặc chỉ chạy khi các dependency thay đổi.",
  },
  {
    id: 4,
    title: "Props trong React",
    excerpt: "Cách truyền dữ liệu từ component cha xuống component con.",
    content:
      "Props giúp các component trong React có thể tái sử dụng dễ dàng hơn. Thay vì viết lại cùng một component nhiều lần, bạn chỉ cần thay đổi props để hiển thị dữ liệu khác nhau. Đây là nền tảng quan trọng để phát triển ứng dụng React có cấu trúc tốt.",
  },
  {
    id: 5,
    title: "JSX là gì?",
    excerpt: "Ngôn ngữ cú pháp mở rộng của JavaScript.",
    content:
      "JSX cho phép bạn viết mã React theo cách gần giống HTML nhưng vẫn có thể nhúng JavaScript. JSX giúp code React dễ đọc hơn và được biên dịch thành các lệnh React.createElement phía sau.",
  },
];
