# 🏠 Smart Roommate Finder

A React web application to help individuals find compatible roommates based on location, budget, lifestyle, and habits.

**Team:** Bibika Basnet · Alija Chaudhary

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18 or higher
- npm v9 or higher

### Installation

```bash
# 1. Navigate into the project folder
cd smart-roommate-finder

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Then open **http://localhost:5173** in your browser.

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Sticky navigation bar
│   ├── Footer.jsx          # Site footer
│   └── ToastContainer.jsx  # Global toast notifications
│
├── context/
│   └── AppContext.jsx       # Global state: auth, requests, toasts
│
├── data/
│   └── roommates.js         # Mock roommate profiles (simulates API data)
│
├── pages/
│   ├── Home.jsx             # Landing page with hero and features
│   ├── Login.jsx            # Login form with validation
│   ├── Register.jsx         # Registration form with validation
│   ├── Find.jsx             # Browse + filter roommates
│   ├── Details.jsx          # Individual roommate profile page
│   ├── Profile.jsx          # Create / edit your own profile
│   ├── Matches.jsx          # Sent / received / matched requests
│   ├── Messages.jsx         # Notification centre
│   ├── About.jsx            # About the project and team
│   └── NotFound.jsx         # 404 page
│
├── App.jsx                  # Root component with all routes
├── main.jsx                 # React entry point
└── index.css                # Global styles with CSS variables
```

---

## ✅ Features Implemented

| Feature                          | Status |
|----------------------------------|--------|
| User registration & login        | ✅     |
| Create / edit roommate profile   | ✅     |
| Browse all roommate listings     | ✅     |
| Smart filters (city, gender, budget, lifestyle) | ✅ |
| Keyword search                   | ✅     |
| View detailed roommate profiles  | ✅     |
| Send roommate requests           | ✅     |
| Accept / decline received requests | ✅   |
| Matched connections tab          | ✅     |
| Notification / messages page     | ✅     |
| Global toast notifications       | ✅     |
| React Context for state management | ✅   |
| React Router v6 navigation       | ✅     |
| Simulated API data fetch         | ✅     |
| Responsive design                | ✅     |
| Form validation with error messages | ✅  |

---

## 🛠 Tech Stack

- **React 18** — UI library
- **React Router v6** — client-side routing
- **Context API** — global state management
- **Vite** — build tool and dev server
- **CSS Variables** — theming and design tokens
- **Google Fonts** — DM Serif Display + DM Sans

---

## 📜 Scripts

| Command         | Description                  |
|-----------------|------------------------------|
| `npm run dev`   | Start development server     |
| `npm run build` | Build for production         |
| `npm run preview` | Preview production build   |
