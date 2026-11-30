# DevSpace — Developer Blog Platform

A modern developer blogging platform built with React, JavaScript, React Router, Context API, and REST API integration. DevSpace helps developers discover programming articles, explore technical topics, and save useful resources.

## 🌐 Live Demo

**Live Website:** https://developer-blog-platform-xi.vercel.app/

**Backend API:** https://developer-blog-api.onrender.com/articles

**GitHub Repository:** https://github.com/alfiyaanas-136/developer-blog-platform

## ✨ Features

- **Home Page:** Hero section, featured articles, latest articles, and category browsing.
- **Articles:** Browse articles with search, category filters, tag filters, sorting, and pagination.
- **Article Details:** Read complete articles with table of contents, reading progress, code examples, and related articles.
- **Categories:** Explore articles organized by technical topics.
- **Tags:** Discover articles through a tag cloud.
- **Bookmarks:** Save and remove favorite articles with localStorage persistence.
- **About Page:** Learn about the platform, its mission, and features.
- **Contact Page:** Contact form with input validation and frontend demonstration of submission.
- **Responsive UI:** Designed for desktop, tablet, and mobile devices.
- **REST API Integration:** Retrieve article data from a deployed JSON Server backend.
- **Reusable Components:** Organized component architecture and centralized bookmark state management.

## 📸 Project Screenshots

### Home Page
![DevSpace Home Page](screenshots/homepage.png)

### Articles Page
![DevSpace Articles Page](screenshots/articles.png)

### Article Details
![DevSpace Article Details](screenshots/article-details.png)

### Bookmarks Page
![DevSpace Bookmarks](screenshots/bookmarks.png)

## 🛠️ Technologies Used

### Frontend
- React
- JavaScript (ES6+)
- React Router DOM
- React Bootstrap
- Bootstrap 5
- Context API
- Lucide React
- Custom CSS
- Vite

### Backend
- Node.js
- JSON Server
- REST API
- Native Fetch API

### Tools & Deployment
- Git and GitHub
- Visual Studio Code
- ESLint
- Render (Backend Hosting)
- Vercel (Frontend Hosting)

## 📁 Project Structure

```text
developer-blog-platform/
├── public/
├── screenshots/
│   ├── homepage.png
│   ├── articles.png
│   ├── article-details.png
│   └── bookmarks.png
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── articles/
│   │   ├── common/
│   │   └── layout/
│   ├── context/
│   ├── data/
│   ├── hooks/
│   ├── pages/
│   ├── services/
│   ├── utils/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── db.json
├── .env.example
├── package.json
└── vite.config.js
```

## 🚀 Getting Started

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/alfiyaanas-136/developer-blog-platform.git
```

### 2. Navigate to the project directory

```bash
cd developer-blog-platform
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the backend server

Open a terminal and run:

```bash
npm run server
```

The JSON Server API will be available at:

```text
http://localhost:3000/articles
```

### 5. Start the React development server

Open a second terminal in the project directory and run:

```bash
npm run dev
```

Open the local development URL provided by Vite.

## ⚙️ Environment Variables

The application uses an environment variable to configure the backend API URL.

Create a `.env.local` file in the project root if you want to override the default local API URL.

```env
VITE_API_URL=http://localhost:3000
```

For production, configure:

```env
VITE_API_URL=https://developer-blog-api.onrender.com
```

The `.env.example` file contains the sample configuration.

## 📡 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/articles` | Retrieve all articles |
| GET | `/articles/:id` | Retrieve an article by ID |

## 🧪 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite development server |
| `npm run server` | Start the JSON Server backend |
| `npm run build` | Build the production frontend |
| `npm run lint` | Run ESLint checks |
| `npm run preview` | Preview the production build |

## 📌 Project Highlights

- Built reusable React components for maintainable development.
- Implemented client-side routing with React Router.
- Managed application-wide bookmark state using Context API.
- Integrated REST APIs using the Fetch API.
- Implemented search, filtering, sorting, and pagination.
- Added persistent bookmarks using localStorage.
- Deployed the frontend and backend independently.

## 👩‍💻 Author

**Alfiya Anas**

GitHub: https://github.com/alfiyaanas-136

---

*Built with React and JavaScript as a developer blogging platform project.*