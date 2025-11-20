# Branding & Marketing Request System - Ini Lho ITS! 2026

## 📋 Deskripsi Proyek

Website untuk sistem request dari divisi lain ke divisi **Branding & Marketing** di event **Ini Lho ITS! 2026**. Sistem ini memungkinkan divisi lain untuk membuat request ke beberapa sub divisi yaitu:
- **Content Creator**
- **Creative Design**
- **Media Production**
- **Marketing Strategist**

Website ini dibuat dengan desain yang eyecatching gen Z dan mengikuti tren web 3 dengan glassmorphism, gradient modern, dan animasi yang smooth.

## 🎯 Problem Statement

Sebelumnya, sistem request menggunakan spreadsheet Excel yang memiliki beberapa keterbatasan:
- Sulit untuk tracking status request secara real-time
- Tidak ada notifikasi atau update otomatis
- File attachment terbatas dan sulit diorganisir
- Tidak ada sistem komentar/catatan untuk komunikasi
- Akses terbatas dan tidak terpusat
- Tidak ada filter dan pencarian yang efisien

## 💡 Solusi yang Dibuat

Aplikasi web berbasis **React.js + Express.js + MongoDB** yang menyediakan:

1. **Sistem Authentication** - Register dan Login dengan JWT untuk keamanan
2. **CRUD Request** - Create, Read, Update, Delete request dengan lengkap
3. **Upload File/Gambar** - Support multiple file upload untuk attachment
4. **Tracking Status** - Real-time status tracking (Pending, In Progress, Review, Completed, Rejected)
5. **Sistem Prioritas** - Prioritas Low, Medium, High, Urgent
6. **Filter & Search** - Filter berdasarkan status dan sub divisi, search berdasarkan judul/deskripsi
7. **Sistem Catatan** - Komentar/catatan untuk komunikasi antar divisi
8. **Dashboard Interaktif** - UI/UX modern dengan desain gen Z dan vibe web 3

## 🛠 Tech Stack

### Frontend
- **React.js 18** - Library JavaScript untuk UI
- **React Router DOM** - Routing untuk SPA
- **Vite** - Build tool yang cepat
- **Axios** - HTTP client untuk API calls
- **Framer Motion** - Animasi yang smooth
- **React Icons** - Icon library
- **CSS3** - Styling dengan glassmorphism dan gradient

### Backend
- **Node.js** - Runtime JavaScript
- **Express.js** - Web framework
- **MongoDB** - Database NoSQL
- **Mongoose** - ODM untuk MongoDB
- **JWT** - Authentication token
- **Bcryptjs** - Password hashing
- **Multer** - File upload handling
- **Express Validator** - Input validation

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

### 3. Upload File/Gambar
- ✅ Multiple file upload (maksimal 5 file)
- ✅ Support berbagai format (image, PDF, document, video)
- ✅ Maksimal 10MB per file
- ✅ Preview dan download attachment
- ✅ Delete attachment

### 4. Frontend Pages
- ✅ **Login/Register** - Halaman authentication
- ✅ **Dashboard** - List semua request dengan filter dan search
- ✅ **Request Form** - Form untuk create/edit request
- ✅ **Request Detail** - Detail lengkap request dengan catatan

### 5. UI/UX Features
- ✅ Desain modern dengan glassmorphism
- ✅ Gradient background yang animated
- ✅ Responsif untuk mobile & desktop
- ✅ Smooth animations dengan Framer Motion
- ✅ Dark theme dengan accent colors
- ✅ Loading states dan error handling

## 🚀 Cara Menjalankan Project

### Prerequisites
- Node.js (v16 atau lebih baru)
- MongoDB (local atau MongoDB Atlas)
- npm atau yarn

### Setup Backend

1. Masuk ke folder backend:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Buat file `.env` dari `.env.example`:
```bash
cp .env.example .env
```

4. Edit file `.env` dan isi dengan konfigurasi Anda:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/branding-marketing-requests
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=7d
NODE_ENV=development
```

5. Pastikan MongoDB sudah running (jika menggunakan local MongoDB)

6. Jalankan server:
```bash
npm run dev
```

Server akan berjalan di `http://localhost:5000`

### Setup Frontend

1. Masuk ke folder frontend:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. (Opsional) Buat file `.env` jika ingin mengubah API URL:
```bash
cp .env.example .env
```

4. Edit file `.env` jika perlu:
```env
VITE_API_URL=http://localhost:5000/api
```

5. Jalankan development server:
```bash
npm run dev
```

Frontend akan berjalan di `http://localhost:3000`

### Build untuk Production

**Backend:**
```bash
cd backend
npm start
```

**Frontend:**
```bash
cd frontend
npm run build
```

File production akan ada di folder `frontend/dist`

## 📁 Struktur Project

```
branding-marketing-request/
├── backend/
│   ├── models/
│   │   ├── User.js          # Model User
│   │   └── Request.js        # Model Request
│   ├── routes/
│   │   ├── auth.js          # Routes authentication
│   │   ├── requests.js      # Routes CRUD request
│   │   └── users.js         # Routes users (admin)
│   ├── middleware/
│   │   └── auth.js          # JWT authentication middleware
│   ├── uploads/             # Folder untuk file upload
│   ├── server.js            # Entry point server
│   ├── package.json
│   └── .env                 # Environment variables
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── RequestForm.jsx
│   │   │   └── RequestDetail.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## 🎨 Desain & UI/UX

### Color Scheme
- **Primary Gradient**: Purple to Blue (`#667eea` → `#764ba2`)
- **Secondary Gradient**: Pink to Red (`#f093fb` → `#f5576c`)
- **Accent Gradient**: Blue to Cyan (`#4facfe` → `#00f2fe`)
- **Background**: Dark (`#0a0e27`, `#16213e`)

### Design Features
- **Glassmorphism**: Transparent cards dengan blur effect
- **Gradient Backgrounds**: Animated radial gradients
- **Smooth Animations**: Framer Motion untuk transitions
- **Modern Typography**: Inter font family
- **Responsive Design**: Mobile-first approach

## 🔐 Security Features

- Password hashing dengan bcrypt
- JWT token authentication
- Protected routes
- Input validation dengan express-validator
- File upload validation (type & size)
- CORS configuration

## 📊 Database Schema

### User
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  division: String,
  role: String (user/admin),
  timestamps
}
```

### Request
```javascript
{
  title: String,
  description: String,
  subDivision: String (enum),
  priority: String (enum),
  status: String (enum),
  deadline: Date,
  requester: ObjectId (ref: User),
  requesterName: String,
  requesterDivision: String,
  assignedTo: ObjectId (ref: User),
  attachments: Array,
  notes: Array,
  timestamps
}
```

## 🚀 Deployment

### Backend (Render/Railway)
1. Push code ke GitHub
2. Connect repository ke Render/Railway
3. Set environment variables
4. Deploy

### Frontend (Vercel/Netlify)
1. Build project: `npm run build`
2. Deploy folder `dist` ke Vercel/Netlify
3. Set environment variables untuk API URL

## 📝 API Endpoints

### Authentication
- `POST /api/auth/register` - Register user baru
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Requests
- `GET /api/requests` - Get all requests (protected)
- `GET /api/requests/:id` - Get single request (protected)
- `POST /api/requests` - Create request (protected)
- `PUT /api/requests/:id` - Update request (protected)
- `DELETE /api/requests/:id` - Delete request (protected)
- `POST /api/requests/:id/notes` - Add note to request (protected)

### Users
- `GET /api/users` - Get all users (admin only)

## 🎯 Fitur Bonus (Opsional untuk Development)

- [ ] Real-time notifications
- [ ] Email notifications
- [ ] File preview (images, PDFs)
- [ ] Export to PDF/Excel
- [ ] Analytics dashboard
- [ ] Role-based permissions lebih detail
- [ ] Drag & drop file upload
- [ ] Rich text editor untuk description

## 👥 Kontributor

Dibuat untuk **Vibe Coding Week - Problem Solving App**  
Event: **Ini Lho ITS! 2026**  
Divisi: **Branding & Marketing**

## 📄 License

MIT License

---

**Note**: Pastikan untuk mengubah `JWT_SECRET` di production dengan secret key yang kuat dan aman!
