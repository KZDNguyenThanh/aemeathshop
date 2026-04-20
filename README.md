# Aemeathshop

E-commerce website build with **Next.js 15 (App Router)**, **Prisma + PostgreSQL**, and **NextAuth (Google OAuth)**.

## 1) Yêu cầu môi trường

- **Node.js**: `>= 20`
- **npm**: `>= 10`
- **PostgreSQL**: `>= 14`

Kiểm tra nhanh:

```powershell
node -v
npm -v
```

## 2) Cài đặt dependencies

Trong thư mục gốc dự án:

```powershell
npm install
```

## 3) Cấu hình biến môi trường

### Cấu hình Google OAuth

Trong Google Cloud Console, thêm đúng Redirect URI:

```text
http://localhost:3000/api/auth/callback/google
```

## 4) Khởi tạo database bằng Prisma

Chạy migrate để tạo schema:

```powershell
npm run prisma:migrate
```

Generate Prisma Client:

```powershell
npm run prisma:generate
```

Seed dữ liệu mẫu:

```powershell
npm run prisma:seed
```

Tài khoản mẫu sau khi seed:

- Admin: `admin@aemeathshop.com` / `Admin@12345`
- Customer: `customer@aemeathshop.com` / `Customer@12345`

## 5) Chạy dự án local

Development:

```powershell
npm run dev
```

Mở trình duyệt tại:

```text
http://localhost:3000
```

