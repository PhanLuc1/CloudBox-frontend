# 🚀 Quick Start - CloudBox Frontend

## Chạy Local (5 phút)

### 1. Cài Dependencies

```bash
cd cloudbox-frontend
npm install
```

### 2. Cấu hình API

Tạo file `.env`:
```bash
cp .env.example .env
```

Sửa file `.env`:
```
VITE_API_URL=http://localhost:8000/v1
```

### 3. Chạy Development Server

```bash
npm run dev
```

App sẽ chạy tại: **http://localhost:5173**

### 4. Test

1. Mở browser: http://localhost:5173
2. Register tài khoản mới
3. Login và test upload file

---

## Build cho Production

```bash
npm run build
```

Output trong folder `dist/`

---

## Deploy

### Cách 1: Vercel (FREE - DỄ NHẤT)

```bash
npm i -g vercel
vercel
```

### Cách 2: AWS Amplify

Xem chi tiết trong file `DEPLOYMENT_AWS.md`

### Cách 3: AWS S3 + CloudFront

Xem chi tiết trong file `DEPLOYMENT_AWS.md`

---

## Kết nối với Backend

Backend phải:
1. ✅ Đang chạy tại http://localhost:8000
2. ✅ Enable CORS cho frontend URL

```python
# Backend: app/main.py
allow_origins=["http://localhost:5173"]
```

---

## Features

- ✅ Login / Register
- ✅ Upload files (drag & drop)
- ✅ View files (grid view)
- ✅ Download files
- ✅ Delete files
- ✅ Like & Favorite files
- ✅ Share files with friends
- ✅ Add friends
- ✅ Storage statistics

---

## Tech Stack

- React 18 + TypeScript
- Vite (build tool)
- Tailwind CSS (styling)
- Axios (API calls)
- React Query (data fetching)
- Zustand (state management)
- React Router (routing)

---

## Troubleshooting

### Port 5173 đã được sử dụng

```bash
# Chạy trên port khác
npm run dev -- --port 3000
```

### API connection failed

Check backend đang chạy:
```bash
curl http://localhost:8000/health
```

### CORS error

Backend cần enable CORS cho frontend URL

---

## Project Structure

```
src/
├── api/          # API calls
├── components/   # React components
├── pages/        # Page components
├── store/        # State management
├── types/        # TypeScript types
├── utils/        # Utilities
├── App.tsx       # Main app
└── main.tsx      # Entry point
```

---

**Enjoy coding! 🎉**
