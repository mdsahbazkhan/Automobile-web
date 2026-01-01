# AutoCare Ranchi - Car Service Website

A full-stack car service website with React frontend and Node.js backend.

## Project Structure

```
car-service-garage/
├── frontend/          # React frontend application
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── ...
├── backend/           # Node.js backend API
│   ├── routes/
│   ├── models/
│   ├── server.js
│   └── package.json
└── README.md
```

## Quick Start

### Backend Setup
```bash
cd backend
npm install
npm start
```

### Frontend Setup
```bash
cd frontend
npm install
npm start
```

## Features

- **Admin Panel**: Manage services, team, gallery, videos, FAQ, and contact info
- **Image & Video Upload**: Cloudinary integration for media storage
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Multi-language Support**: English and Hindi
- **Google Maps Integration**: Location and reviews
- **Contact Forms**: WhatsApp and phone integration

## Deployment

### Frontend (Vercel/Netlify)
```bash
cd frontend
npm run build
# Deploy dist/ folder
```

### Backend (Railway/Heroku)
```bash
cd backend
# Deploy backend folder
```

## Environment Variables

### Backend (.env)
```
MONGODB_URI=your_mongodb_connection_string
PORT=5000
OUTSCRAPER_API_KEY=your_outscraper_key (optional)
```

### Frontend
Update API base URL in `src/services/api.ts` for production.

## Tech Stack

- **Frontend**: React, TypeScript, Tailwind CSS, Vite
- **Backend**: Node.js, Express, MongoDB, Mongoose
- **Storage**: Cloudinary for images/videos
- **Deployment**: Vercel (frontend), Railway (backend)