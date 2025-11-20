# 🎨 Branding & Marketing Request System - Ini Lho ITS! 2026

## 📋 Deskripsi Proyek

Website sistem request untuk divisi **Branding & Marketing** di event **Ini Lho ITS! 2026**. Aplikasi ini memungkinkan divisi lain untuk mengajukan request ke 4 sub divisi:
- **Content Creator** - Untuk konten kreatif dan copywriting
- **Creative Design** - Untuk desain visual dan grafis
- **Media Production** - Untuk produksi video dan media
- **Marketing Strategist** - Untuk strategi dan analisis marketing

Aplikasi ini menggantikan sistem spreadsheet Excel dengan platform web yang lebih modern, efisien, dan user-friendly dengan desain yang eye-catching untuk Gen Z dan mengikuti tren Web3.

## 🎯 Problem Statement

Sebelumnya, divisi Branding & Marketing menggunakan Google Spreadsheet untuk mengelola request dari divisi lain. Masalah yang dihadapi:

1. **Tidak Terorganisir** - Request tersebar di spreadsheet yang sulit di-track
2. **Tidak Ada Notifikasi** - Tidak ada sistem notifikasi untuk update status
3. **Sulit Melacak Progress** - Status request sulit di-monitor secara real-time
4. **Tidak Ada Upload File** - File referensi harus di-share secara terpisah
5. **Tidak User-Friendly** - Interface spreadsheet kurang menarik dan kurang intuitif
6. **Tidak Ada Authentication** - Semua orang bisa edit tanpa kontrol akses

## 💡 Solution Overview

Aplikasi web berbasis **React.js + Express.js + MongoDB** yang menyediakan:

1. **Sistem Authentication** - Register/Login dengan JWT untuk keamanan
2. **Dashboard Terpusat** - Semua request terlihat dalam satu dashboard dengan filter dan search
3. **CRUD Request** - Create, Read, Update, Delete request dengan mudah
4. **Upload File** - Upload attachment langsung ke server (gambar, PDF, dokumen, video)
5. **Status Tracking** - Real-time tracking status request (Pending, In Progress, Review, Completed, Rejected)
6. **Priority System** - Sistem prioritas (Low, Medium, High, Urgent)
7. **Desain Modern** - UI/UX yang eye-catching dengan tema Web3 dan Gen Z friendly
8. **Responsive Design** - Bisa diakses dari mobile dan desktop

## 🛠 Tech Stack

### Frontend
- **React.js 18** - UI Framework
- **React Router DOM** - Routing
- **Axios** - HTTP Client
- **Tailwind CSS** - Styling dengan custom Web3 theme
- **Framer Motion** - Animations (optional)
- **React Icons** - Icon library
- **Vite** - Build tool
- **date-fns** - Date formatting

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM untuk MongoDB
- **JWT (jsonwebtoken)** - Authentication
- **bcryptjs** - Password hashing
- **Multer** - File upload handling
- **express-validator** - Input validation
- **CORS** - Cross-origin resource sharing

## ✨ Fitur Utama

### 1. Authentication
- ✅ Register user baru dengan validasi
- ✅ Login dengan JWT token
- ✅ Password hashing dengan bcrypt
- ✅ Token disimpan di localStorage
- ✅ Protected routes

### 2. CRUD Request
- ✅ **Create** - Buat request baru dengan form lengkap
- ✅ **Read** - Lihat semua request di dashboard dengan filter
- ✅ **Update** - Edit request yang sudah dibuat
- ✅ **Delete** - Hapus request (dengan konfirmasi)

### 3. Upload File
- ✅ Upload multiple files (gambar, PDF, dokumen, video)
- ✅ File size limit 10MB per file
- ✅ Preview dan download attachment
- ✅ Support berbagai format file

### 4. Dashboard Features
- ✅ Search request berdasarkan title/description
- ✅ Filter berdasarkan:
  - Sub Division (Content Creator, Creative Design, Media Production, Marketing Strategist)
  - Status (Pending, In Progress, Review, Completed, Rejected)
  - Priority (Low, Medium, High, Urgent)
- ✅ Card-based layout dengan informasi lengkap
- ✅ Responsive grid layout

### 5. Request Detail
- ✅ View detail lengkap request
- ✅ Lihat semua attachment
- ✅ Informasi requester dan due date
- ✅ Status dan priority tracking

### 6. UI/UX Features
- ✅ **Web3 Design** - Gradient colors, glassmorphism, neon effects
- ✅ **Gen Z Friendly** - Modern, colorful, eye-catching
- ✅ **Responsive** - Mobile & desktop friendly
- ✅ **Smooth Animations** - Hover effects, transitions
- ✅ **Dark Theme** - Purple/pink gradient background
- ✅ **Glass Morphism** - Modern glass effect UI

## 🚀 Cara Menjalankan Project

### Prerequisites
- Node.js (v16 atau lebih baru)
- MongoDB (local atau MongoDB Atlas)
- npm atau yarn

### 1. Clone Repository
```bash
git clone <repository-url>
cd branding-marketing-request
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Buat file `.env` di folder `backend`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/branding-marketing
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NODE_ENV=development
```

Jalankan MongoDB (jika local):
```bash
# Pastikan MongoDB sudah running
# Atau gunakan MongoDB Atlas dan update MONGODB_URI di .env
```

Jalankan backend:
```bash
npm run dev
# atau
npm start
```

Backend akan berjalan di `http://localhost:5000`

### 3. Setup Frontend

Buka terminal baru:
```bash
cd frontend
npm install
npm run dev
```

Frontend akan berjalan di `http://localhost:3000`

### 4. Akses Aplikasi

1. Buka browser ke `http://localhost:3000`
2. Register akun baru atau login
3. Mulai membuat request!

## 📁 Struktur Project

```
branding-marketing-request/
├── backend/
│   ├── models/
│   │   ├── User.js          # User model
│   │   └── Request.js       # Request model
│   ├── routes/
│   │   ├── auth.js          # Authentication routes
│   │   └── requests.js      # Request CRUD routes
│   ├── middleware/
│   │   └── auth.js          # JWT authentication middleware
│   ├── uploads/             # Uploaded files (auto-created)
│   ├── server.js            # Express server
│   ├── package.json
│   └── .env                 # Environment variables
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   └── PrivateRoute.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── RequestForm.jsx
│   │   │   └── RequestDetail.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## 🔐 API Endpoints

### Authentication
- `POST /api/auth/register` - Register user baru
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Requests
- `GET /api/requests` - Get all requests (dengan filter query params)
- `GET /api/requests/:id` - Get single request
- `POST /api/requests` - Create new request (with file upload)
- `PUT /api/requests/:id` - Update request
- `DELETE /api/requests/:id` - Delete request

## 🎨 Design Features

### Color Palette (Web3 Theme)
- **Purple**: `#8B5CF6` (web3-purple)
- **Pink**: `#EC4899` (web3-pink)
- **Cyan**: `#06B6D4` (web3-cyan)
- **Blue**: `#3B82F6` (web3-blue)

### UI Components
- Glass morphism effects
- Gradient backgrounds
- Neon text effects
- Smooth hover transitions
- Responsive grid layouts
- Modern card designs

## 📝 Catatan Penting

1. **File Upload**: File disimpan di folder `backend/uploads/`. Pastikan folder ini ada atau akan dibuat otomatis.
2. **JWT Secret**: Ganti `JWT_SECRET` di production dengan secret key yang kuat.
3. **MongoDB**: Bisa menggunakan MongoDB local atau MongoDB Atlas (cloud).
4. **CORS**: Backend sudah dikonfigurasi untuk menerima request dari frontend.

## 🚀 Deployment (Bonus)

### Frontend (Vercel/Netlify)
1. Build project: `npm run build`
2. Deploy folder `dist/` ke Vercel atau Netlify
3. Update API URL di frontend untuk production

### Backend (Render/Railway)
1. Push code ke GitHub
2. Connect ke Render/Railway
3. Set environment variables
4. Deploy!

## 🏆 Fitur Bonus yang Bisa Ditambahkan

- [ ] Real-time notifications
- [ ] Email notifications
- [ ] Comment/chat system
- [ ] File preview
- [ ] Export to PDF
- [ ] Analytics dashboard
- [ ] Admin panel
- [ ] Role-based permissions
- [ ] Request templates

## 👥 Kontributor

Dibuat untuk **Ini Lho ITS! 2026 - Branding & Marketing Division**

## 📄 License

ISC

---

**Selamat menggunakan! 🎉**
