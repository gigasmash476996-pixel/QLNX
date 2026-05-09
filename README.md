# 🏍️ Hệ Thống Quản Lý Bãi Xe Máy Đại Học

Đây là dự án web quản lý bãi xe máy dành cho Sinh viên và Giảng viên, được thiết kế hiện đại, dễ sử dụng và sẵn sàng để phát triển thêm.

## 🚀 Công Nghệ Sử Dụng

### Frontend
- **Framework**: [React](https://reactjs.org/) (Khởi tạo bằng Vite)
- **Styling**: Vanilla CSS (Modern design, Light mode)
- **Routing**: React Router DOM
- **State Management**: React Hooks (useState)

### Backend
- **Framework**: [Spring Boot 3.2.5](https://spring.io/projects/spring-boot)
- **Ngôn ngữ**: Java 17
- **Database**: H2 (In-memory) để chạy nhanh, có cấu hình sẵn cho MySQL.
- **ORM**: Spring Data JPA
- **Công cụ**: Maven

---

## 🛠️ Hướng Dẫn Cài Đặt

### 1. Yêu cầu hệ thống
- **Java JDK 17** trở lên.
- **Node.js** (phiên bản LTS).
- **IntelliJ IDEA** hoặc **VS Code**.

### 2. Chạy Backend
1. Mở thư mục `backend` trong IntelliJ IDEA.
2. Đợi Maven tải các dependencies.
3. Chạy file `src/main/java/com/example/backend/BackendApplication.java`.
4. API sẽ chạy tại: `http://localhost:8080`
5. Truy cập Database Console: `http://localhost:8080/h2-console` (JDBC URL: `jdbc:h2:mem:bus_management`)

### 3. Chạy Frontend
1. Mở terminal tại thư mục `frontend`.
2. Chạy lệnh cài đặt: `npm install`
3. Khởi động project: `npm run dev`
4. Truy cập web tại: `http://localhost:5173`

---

## 🔑 Tài Khoản Thử Nghiệm

Hệ thống có 3 vai trò quản lý chính:

| Vai trò | Username | Password |
| :--- | :--- | :--- |
| **Admin hệ thống** | `admin` | `admin123` |
| **Quản lý bãi xe** | `manager` | `manager123` |
| **Nhân viên trực** | `staff` | `staff123` |

---

## 📂 Cấu Trúc Thư Mục

```text
NMCNPM/
├── frontend/             # Mã nguồn React
│   ├── src/
│   │   ├── pages/        # Các trang: Home, Login, Admin, Manager, Staff
│   │   ├── components/   # Các component dùng chung
│   │   └── App.jsx       # Điều hướng chính
└── backend/              # Mã nguồn Spring Boot
    ├── src/main/java/    # Logic xử lý Java
    │   ├── controllers/  # API Endpoints
    │   ├── models/       # Thực thể Database (User, Motorbike...)
    │   └── services/     # Logic nghiệp vụ
    └── pom.xml           # Cấu hình Maven
```

---

## 🌟 Hướng Phát Triển Tiếp Theo
- [ ] Kết nối thật với Database MySQL.
- [ ] Tích hợp bảo mật Spring Security & JWT.
- [ ] Xây dựng tính năng quét mã QR thực tế để check-in/out.
- [ ] Thêm tính năng thanh toán vé xe online cho sinh viên.
- [ ] Xây dựng Dashboard thống kê doanh thu theo biểu đồ.

---
*Chúc các bạn phát triển dự án thành công!*
