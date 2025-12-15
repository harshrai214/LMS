# Lead Management System (LMS)

A full-stack **Lead Management System (LMS)** built using **React (Vite)**, **Node.js (Express)**, and **MongoDB**.  
The application is designed to collect, manage, and analyze leads from multiple sources such as **Website**, **Meta Ads**, and **Google Ads** through a centralized admin dashboard.

The project is deployed using a **cloud-ready architecture** on **Vercel**, ensuring seamless frontend–backend integration and high performance.

---

## 🚀 Live Demo

🔗 **Live Application URL:**  
https://lms-phi-beige.vercel.app/

---

## 🏗️ Project Architecture

This project follows a **monorepo structure**, where both frontend and backend are maintained in a single GitHub repository.


---

## 🧩 Tech Stack

### Frontend
- React.js (Vite)
- Axios
- Material UI (Pagination)
- Custom CSS

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose)
- RESTful APIs

### Deployment & Tools
- Vercel (Frontend + Serverless Backend)
- GitHub (Version Control)
- MongoDB Atlas (Cloud Database)

---

## ✨ Key Features

- Multi-source lead creation (Website, Meta Ads, Google Ads)
- Admin dashboard for managing leads
- Filter leads by source and status
- Pagination for handling large datasets
- CSV export functionality
- Serverless backend APIs
- Secure database connection using environment variables

---

## 🔌 API Endpoints (Sample)

| Method | Endpoint | Description |
|------|---------|------------|
| GET | `/api/leads` | Fetch all leads |
| POST | `/api/leads/website` | Create website lead |
| POST | `/api/leads/meta` | Create Meta Ads lead |
| POST | `/api/leads/google` | Create Google Ads lead |
| GET | `/api/leads/export` | Export leads as CSV |
| GET | `/api/test` | Backend health check |

---

## 🔐 Environment Variables

The backend requires the following environment variable:


> Note: Environment variables are securely configured in the Vercel dashboard and are not committed to the repository.

---

## ⚙️ Local Development Setup

### 1️⃣ Clone the repository
```bash
git clone https://github.com/your-username/your-repo-name.git

Frontend Setup:
cd client/LMS_Frontend
npm install
npm run dev

Backend Setup:
cd api
npm install
npm run dev