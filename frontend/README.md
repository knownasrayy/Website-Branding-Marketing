# Frontend - Branding & Marketing Request System

## Setup

1. Install dependencies:
```bash
npm install
```

2. (Opsional) Copy `.env.example` ke `.env`:
```bash
cp .env.example .env
```

3. Edit `.env` jika ingin mengubah API URL (default: http://localhost:5000/api)

4. Jalankan development server:
```bash
npm run dev
```

Frontend akan berjalan di `http://localhost:3000`

## Build untuk Production

```bash
npm run build
```

File production akan ada di folder `dist/`

## Tech Stack

- React 18
- React Router DOM
- Vite
- Axios
- Framer Motion
- React Icons

## Pages

- `/login` - Halaman login
- `/register` - Halaman registrasi
- `/dashboard` - Dashboard dengan list semua request
- `/request/new` - Form untuk membuat request baru
- `/request/:id` - Detail request
- `/request/:id/edit` - Form untuk edit request
