# 🌤️ SkycastR

SkycastR is a modern, responsive weather application built with **React + Vite + TypeScript**.  
It allows users to search for city weather, save multiple cities for quick access, and view detailed current conditions in a clean, user-friendly interface.

---

## Features

- 🔍 **City Search** – Search weather for any city worldwide  
- 💾 **Saved Cities** – Add/remove cities and persist them in localStorage  
- 🌡 **Current Weather** – Temperature, feels like, precipitation, UV index, and description  
- 🗂 **Responsive Sidebar** – Quickly switch between saved cities  
- ⚡ **LocalStorage Persistence** – Your saved cities stay across sessions  
- ⏳ **Loading State** – Smooth spinner while fetching data  
- 🗑 **Delete Confirmation Modal** – Prevents accidental deletions  

---

## Tech Stack & External Libraries

- **Frontend Framework:** React (with Hooks)  
- **Build Tool:** Vite  
- **Language:** TypeScript  
- **Styling:** Custom CSS (including responsive design)  
- **API:** [WeatherAPI](https://www.weatherapi.com/)  
- **Hosting:** Netlify  

**NPM Packages Used:**  
- `react` & `react-dom` – Core React libraries  
- `vite` – Fast build and development tool  
- `typescript` – Static typing support  

---

## Installation & Setup

Clone the repo and install dependencies:

```bash
git clone https://github.com/Kehyde/SkycastR.git
cd SkycastR
npm install
```

Run locally:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

---

## Environment Variables

You’ll need a WeatherAPI key. Create a `.env` file in the project root:

```env
VITE_API_KEY=your_weatherapi_key_here
```

---

## Project Structure

```
src/
  ├── components/
  │   ├── Weather.tsx       # Weather display + input bar
  │   ├── Sidebar.tsx       # Sidebar with saved cities
  │   ├── Modal.tsx         # Delete confirmation modal
  │   ├── Modal.css
  │
  ├── App.tsx               # Main app wrapper
  ├── App.css
  └── main.tsx              # React entry
```

**Code Organization:**  
- `App.tsx` is the main entry for rendering the application.  
- `Weather.tsx` handles city search and displaying weather details.  
- `Sidebar.tsx` lists saved cities and allows switching between them.  
- `Modal.tsx` ensures user confirmation before deleting a city.  
- Global and component-specific styles are stored in CSS files.  
- Data persistence is managed via **localStorage**.  

---

## Roadmap / Possible Improvements

- [ ] Add hourly & 5-day forecast  
- [ ] Geolocation: show user’s current city by default  
- [ ] Weather icons (animated) for better visualization  
- [ ] Drag & drop reordering of saved cities  
- [ ] Settings page (unit toggle: °C / °F)  

---

## Author

Built by **Ken Hyde** 🚀  
Feedback & contributions welcome!
