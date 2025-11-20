# Backend - Branding & Marketing Request System

## Setup

1. Install dependencies:
```bash
npm install
```

2. Copy `.env.example` ke `.env`:
```bash
cp .env.example .env
```

3. Edit `.env` dengan konfigurasi Anda

4. Pastikan MongoDB sudah running

5. Jalankan server:
```bash
npm run dev
```

## API Documentation

Base URL: `http://localhost:5000/api`

### Authentication Endpoints

#### Register
```
POST /auth/register
Body: {
  name: string,
  email: string,
  password: string,
  division: string
}
```

#### Login
```
POST /auth/login
Body: {
  email: string,
  password: string
}
```

#### Get Current User
```
GET /auth/me
Headers: Authorization: Bearer <token>
```

### Request Endpoints

#### Get All Requests
```
GET /requests
Headers: Authorization: Bearer <token>
Query params: ?status=Pending&subDivision=Content Creator&priority=High
```

#### Get Single Request
```
GET /requests/:id
Headers: Authorization: Bearer <token>
```

#### Create Request
```
POST /requests
Headers: Authorization: Bearer <token>
Body: FormData {
  title: string,
  description: string,
  subDivision: string,
  priority: string,
  deadline: string (YYYY-MM-DD),
  attachments: File[] (optional)
}
```

#### Update Request
```
PUT /requests/:id
Headers: Authorization: Bearer <token>
Body: FormData (same as create)
```

#### Delete Request
```
DELETE /requests/:id
Headers: Authorization: Bearer <token>
```

#### Add Note to Request
```
POST /requests/:id/notes
Headers: Authorization: Bearer <token>
Body: {
  text: string
}
```
