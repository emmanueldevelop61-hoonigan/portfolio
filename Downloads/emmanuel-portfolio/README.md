# Emmanuel Kiprop — Portfolio Website

> Cinematic 3D portfolio built with React, Node.js, Express, and MySQL (via Laragon)

---

## 🚀 Tech Stack

| Layer     | Technology              |
|-----------|-------------------------|
| Frontend  | React 18, Three.js, GSAP|
| Backend   | Node.js, Express        |
| Database  | MySQL (via Laragon)     |
| Dev Tools | VS Code, Nodemon        |

---

## 🛠 Setup Instructions

### 1. Prerequisites
- [Node.js](https://nodejs.org) v18+
- [Laragon](https://laragon.org) (for MySQL + local server)
- [VS Code](https://code.visualstudio.com)
- Git

---

### 2. Start Laragon
1. Open Laragon → click **Start All**
2. MySQL will run on `localhost:3306`
3. Open **HeidiSQL** or **phpMyAdmin** from Laragon menu

---

### 3. Set Up the Database
1. In HeidiSQL / phpMyAdmin, open a new query window
2. Copy and paste the contents of `backend/config/schema.sql`
3. Run the query — it creates the database, tables, and seed data

---

### 4. Configure Backend Environment
Edit `backend/.env`:
```
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=          ← leave blank for default Laragon
DB_NAME=emmanuel_portfolio
PORT=5000
```

---

### 5. Install & Run Backend
```bash
cd backend
npm install
npm run dev        # starts with nodemon on http://localhost:5000
```

Test: open http://localhost:5000/api/health — should return `{ "status": "OK" }`

---

### 6. Install & Run Frontend
```bash
cd frontend
npm install
npm start          # starts on http://localhost:3000
```

The React app proxies API calls to `:5000` automatically.

---

### 7. Open in VS Code
Double-click `emmanuel-portfolio.code-workspace` to open both
frontend and backend folders in one VS Code window with recommended extensions.

---

## 📁 Project Structure

```
emmanuel-portfolio/
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── StarCanvas.js      ← 3D Three.js star background
│   │   │   ├── Navbar.js
│   │   │   ├── Hero.js
│   │   │   ├── About.js
│   │   │   ├── Skills.js          ← fetches from /api/skills
│   │   │   ├── Projects.js        ← fetches from /api/projects
│   │   │   ├── Contact.js         ← posts to /api/contact
│   │   │   └── Footer.js
│   │   ├── styles/
│   │   │   └── global.css         ← grey cinematic theme
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
│
├── backend/
│   ├── config/
│   │   ├── db.js                  ← MySQL pool connection
│   │   └── schema.sql             ← run this in Laragon
│   ├── routes/
│   │   ├── projects.js
│   │   ├── skills.js
│   │   └── contact.js
│   ├── server.js
│   ├── .env                       ← configure this first
│   └── package.json
│
├── emmanuel-portfolio.code-workspace
└── README.md
```

---

## 🌐 API Endpoints

| Method | Endpoint             | Description              |
|--------|----------------------|--------------------------|
| GET    | /api/health          | Server health check      |
| GET    | /api/projects        | All projects             |
| GET    | /api/projects/featured | Featured projects only |
| GET    | /api/skills          | Skills grouped by category|
| POST   | /api/contact         | Submit contact message   |
| GET    | /api/contact         | View all messages (admin)|

---

## ✨ Features

- **Cinematic 3D star field** with mouse parallax, scroll warp, shooting stars & nebula
- **Custom cursor** with hover effects (desktop)
- **Animated loading screen** on page entry
- **Grey cinematic theme** throughout (CSS custom properties)
- **Glassmorphism cards** for projects, skills, contact info
- **Animated skill bars** with tab filtering by category
- **Contact form** saves to MySQL + optional email notification
- **Fully responsive** down to mobile
- **VS Code workspace** with recommended extensions pre-configured

---

## 📧 Customisation

- Update your info in `About.js`
- Add projects in HeidiSQL / via the database
- Update GitHub URL and email in `.env` and components
- Add your CV PDF to `frontend/public/` as `emmanuel-kiprop-cv.pdf`
