# Aemeathshop

Ứng dụng e-commerce xây bằng **Next.js 15 (App Router)**, **Prisma + PostgreSQL**, và **NextAuth (Google OAuth)**.

## 1) Yêu cầu môi trường

- **Node.js**: `22.20.x`
- **npm**: `>= 10`
- **PostgreSQL**: `>= 14`

Nếu bạn đang dùng `nvm-windows`, chuyển đúng version trước khi chạy dự án:

```powershell
nvm install 22.20.0
nvm use 22.20.0
```

Kiểm tra lại:

```powershell
node -v
```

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

Tạo file `.env` từ `.env.example`:

```powershell
Copy-Item .env.example .env
```

Nội dung tối thiểu cần có:

```dotenv
DATABASE_URL="postgresql://postgres:your_password@localhost:5432/aemeathshop?schema=public"
AUTH_JWT_SECRET="replace-with-a-long-random-secret"
AUTH_SECRET="replace-with-another-long-random-secret"
GOOGLE_CLIENT_ID="your-google-client-id.apps.googleusercontent.com"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
```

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

Generate Prisma Client (nếu cần):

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

## 6) Build production

```powershell
npm run build
npm run start
```

## 7) Lệnh hữu ích

```powershell
npm run lint
npm run prisma:migrate
npm run prisma:generate
npm run prisma:seed
```

## 8) Lỗi thường gặp

### Lỗi đăng nhập Google

- Kiểm tra `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` trong `.env`.
- Kiểm tra Redirect URI đã thêm đúng: `http://localhost:3000/api/auth/callback/google`.

### Lỗi database kết nối thất bại

- Kiểm tra `DATABASE_URL` đúng user/password/db/port.
- Đảm bảo PostgreSQL đang chạy.

### Lỗi build do cache `.next`

Nếu build lỗi bất thường, xóa cache rồi build lại:

```powershell
if (Test-Path ".next") { Remove-Item -Recurse -Force ".next" }
npm run build
```
