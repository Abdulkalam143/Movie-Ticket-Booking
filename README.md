# 🎬 CinePass — Movie Ticket Booking App

A modern, location-aware movie ticket booking platform built with **React + Vite**, powered by the **TMDB API**. Browse real-time movies playing near you, select seats, and simulate a full ticket booking experience.

---

## ✨ Features

- 🌍 **Location-Based Discovery** — Auto-detect your city or manually pick from major global cities
- 🎥 **Live Movie Data** — Fetches real now-playing, trending, and upcoming movies via TMDB
- 🔍 **Instant Search** — Real-time movie search with auto-complete suggestions
- 🎟️ **Interactive Seat Map** — Choose your seats on a visual theatre layout
- 💳 **Payment Simulation** — UPI, Card, and Net Banking mock payment flow
- 📱 **Mobile OTP Login** — Login with mobile number + OTP or email/password
- 👤 **Account Settings** — Update your name, email, mobile number, and gender
- 📋 **Booking History** — View all past bookings in your profile
- 🌗 **Dark / Light Mode** — Full theme support

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/cinepass.git
cd cinepass
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Copy the example env file and add your own TMDB API key:

```bash
cp .env.example .env
```

Open the `.env` file and replace `your_tmdb_api_key_here` with your real key:

```env
VITE_TMDB_API_KEY=your_tmdb_api_key_here
```

> **Get a free TMDB API key:** Go to [https://www.themoviedb.org/settings/api](https://www.themoviedb.org/settings/api), create a free account, and generate an API key.

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | UI Framework |
| Vite | Build Tool & Dev Server |
| React Router | Client-Side Routing |
| Framer Motion | Animations |
| Lucide React | Icons |
| TMDB API | Live Movie Data |
| BigDataCloud API | Reverse Geocoding (Free, no key needed) |

---

## 📁 Project Structure

```
src/
├── components/      # Reusable UI components (Header, Footer, AuthModal...)
├── context/         # React Context (Auth, Booking, Theme, Location)
├── hooks/           # Custom hooks (useDebounce)
├── pages/           # Page components (Home, Movies, MovieDetails, Profile...)
└── services/        # API layer (tmdbApi.js, mockData.js)
```

---

## ⚠️ Important: API Key Security

- **Never** commit your `.env` file to GitHub. It is already listed in `.gitignore`.
- The `.env.example` file is safe to commit — it contains no real secrets.
- If you accidentally commit a real API key, **revoke it immediately** from your TMDB account settings and generate a new one.

---

## 📄 License

This project is for educational/demonstration purposes only.
