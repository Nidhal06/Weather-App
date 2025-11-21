# Weather App (Open-Meteo Style)

A modern, single-page weather application that fetches current conditions from the OpenWeather API and presents them in a polished UI with:
- Animated hero weather card (gradient, depth, subtle motion)
- Presenter illustration positioned beside the weather data
- Dark / Light theme toggle (sun / moon icons, persisted in localStorage)
- Responsive design for desktop and mobile
- Animated navbar background using lightweight canvas particles

## Features
- Search any city and display:
  - Temperature (°C)
  - Humidity (%)
  - Wind speed (km/h)
  - Condition icon (clouds / clear / rain / drizzle / mist)
- Dark mode remembers your preference.
- Enter key triggers search.
- Graceful error handling for unknown cities.

## Tech Stack
- HTML5 / CSS3 (custom gradients, shadows, animations)
- Vanilla JavaScript (fetch API + DOM manipulation)
- OpenWeather API (Current weather endpoint)

## Project Structure
```
index.html
style.css
script.js
images/ (icons, presenter, weather condition assets)
```

## Getting Started
1. Clone or copy the project folder.
2. Ensure you have an API key from https://openweathermap.org/ (free tier works).
3. Open `script.js` and replace the value of `apiKey` with your own.
4. Open `index.html` directly in a browser or use a simple local server.

### Optional: Run a Local Server (Windows PowerShell)
```powershell
# Python 3
python -m http.server 5500
# or using npx if you have Node.js installed
npx serve .
```
Visit: http://localhost:5500 (adjust port if needed).

## Usage
1. Type a city name in the search bar.
2. Click the search button (or press Enter).
3. Weather card updates with live data.
4. Click the moon icon to switch to Dark Mode; sun icon to return to Light Mode.

## Dark / Light Theme
- Implemented by toggling `body.dark` class.
- Persisted in `localStorage` under the key `theme`.
- CSS overrides adjust gradients, input backgrounds, and text colors.

## Navbar Particle Animation
- A `<canvas class="nav-bg">` sits behind navbar content.
- Lightweight custom particle lines spawned each frame.
- Automatically resizes with window.
- Can be disabled by removing the IIFE block in `script.js` (look for `initNavbarAnimation`).

## Error Handling
- If a city is not found (404), an error message appears and previous weather data is hidden.

## Customization
| Area              | File        | Notes |
|-------------------|------------|-------|
| Color theme       | style.css   | Adjust gradients in `.card`, `.hero`, and dark overrides |
| Particle density  | script.js   | Change `spawn` calc inside `loop()` of navbar animation |
| Presenter art     | images/     | Replace `report.png` keeping transparent background |
| Weather icons     | images/     | Provide PNGs: clouds.png, clear.png, rain.png, drizzle.png, mist.png |

## Future Improvements (Ideas)
- 5-day forecast panel below main card.
- Geolocation: auto-detect user city on load.
- Loading skeleton for weather card before fetch completes.
- Accessibility: ARIA labels and improved contrast in dark mode.
- Unit toggle (°C / °F).

## Security Notes
- Do not commit a paid-tier or sensitive API key to a public repository.
- Consider proxying requests server-side if you need to hide the key.

## License
Personal / educational use. Add a formal license (MIT, Apache 2.0, etc.) if you plan to publish.

## Credits
- Weather data: OpenWeather
- Inspiration: Broadcast-style weather UI / animated presenter concept.

---
Feel free to ask for enhancements (forecast, geolocation, or performance tweaks) and I can help implement them.
