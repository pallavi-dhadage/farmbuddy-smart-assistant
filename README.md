# FarmBuddy – Smart Farm Assistant

FarmBuddy is a lightweight, privacy-first web application designed specifically for farmers to manage daily farm operations without internet dependency (once loaded). Built with plain HTML, CSS, and JavaScript.

## Features

- **Crop Management** – Add, edit, delete crops with planting & harvest dates. Automatic countdown to harvest.
- **Task Scheduler** – Create farm tasks, set due dates, link tasks to specific crops. Mark tasks as completed.
- **Weather Widget** – Fetches real-time weather based on your location (using Open-Meteo API). Refresh anytime.
- **Offline-Ready** – All data saved to browser localStorage – no server, no signup, full privacy.
- **Mobile-first UI** – Large buttons, responsive grid, easy touch interactions for use in the field.

## How to use

1. Clone or download the `index.html` file.
2. Open it in any modern browser (Chrome, Firefox, Safari, Edge).
3. Allow location access for local weather (optional but recommended).
4. Start adding your crops and daily tasks!

No build steps, no dependencies – just open and farm.

## Tech stack

- HTML5 / CSS3 (Flexbox + Grid)
- Vanilla JavaScript (ES6)
- Font Awesome 6 icons
- Open-Meteo Weather API (free, no API key required)
- LocalStorage for persistence
