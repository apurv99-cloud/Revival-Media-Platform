#  Revival Platform

A full-stack video upload platform with authentication and cloud storage integration.

Revival allows users to:
-  Sign up and log in securely (JWT Authentication)
-  Upload videos directly to AWS S3 using pre-signed URLs
-  Store video metadata in PostgreSQL
-  Map videos to individual users (One-to-Many relationship)

---

##  Tech Stack

### Frontend
- React (Vite)
- React Router
- Axios
- Tailwind CSS

### Backend
- Node.js
- Express.js
- Prisma ORM
- PostgreSQL (Neon DB)
- JWT Authentication
- AWS SDK (S3)

---
revival-platform/
│
├── frontend/
│ ├── src/
│ └── package.json
│
├── backend/
│ ├── src/
│ ├── prisma/
│ └── package.json
│
└── README.md
---

##  Environment Variables

Create a `.env` file inside the backend folder:
DATABASE_URL=
JWT_SECRET=

AWS_REGION=
AWS_ACCESS_KEY=
AWS_SECRET_KEY=
AWS_BUCKET_NAME=

 Never commit your `.env` file.

---

## ⚙️ Backend Setup

```bash
cd backend
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run dev


