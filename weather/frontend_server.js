/**
 * Weather plugin, server side (loaded by the tuner as plugins/weather/frontend_server.js).
 *
 * The tuner fetches the current weather for its own position from Open-Meteo once per quarter hour and
 * writes it to web/js/plugins/weather/current.json, which the page reads from the tuner itself. Listeners'
 * browsers no longer contact Open-Meteo: their IP addresses stay with the tuner, and each tuner makes
 * about 96 requests a day however many people listen.
 *
 * The file holds only the weather values (no coordinates). Units are metric; the page converts to
 * Fahrenheit / mph for users who chose imperial units.
 */

const fs = require('fs');
const path = require('path');
const { logInfo, logWarn } = require('../../server/console');
const { serverConfig } = require('../../server/server_config');

const API_URL = 'https://api.open-meteo.com/v1/forecast';
const FIELDS = 'temperature_2m,relative_humidity_2m,is_day,weather_code,pressure_msl,wind_speed_10m,wind_direction_10m';
const INTERVAL_MS = 15 * 60 * 1000;
const RETRY_MS = 2 * 60 * 1000;
const TIMEOUT_MS = 15 * 1000;
const OUTPUT_DIR = path.join(__dirname, '../../web/js/plugins/weather');
const OUTPUT_FILE = path.join(OUTPUT_DIR, 'current.json');

let timer = null;
let lastWarning = '';

function warnOnce(message) {
  // One line per distinct problem, not one every two minutes while it lasts.
  if (message !== lastWarning) logWarn(`[Weather] ${message}`);
  lastWarning = message;
}

// The tuner's position, read on every fetch: admin-v2 can change it while the tuner runs.
function position() {
  const id = serverConfig.identification || {};
  const lat = Number(id.lat);
  const lon = Number(id.lon);
  if (!Number.isFinite(lat) || !Number.isFinite(lon) || Math.abs(lat) > 90 || Math.abs(lon) > 180 || (lat === 0 && lon === 0)) return null;
  return { lat, lon };
}

function writeAtomically(file, text) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const tmp = `${file}.${process.pid}.tmp`;
  fs.writeFileSync(tmp, text);
  fs.renameSync(tmp, file);
}

async function update() {
  const pos = position();
  if (!pos) {
    warnOnce('No tuner coordinates in config.json, weather not fetched.');
    return false;
  }
  try {
    const url = `${API_URL}?latitude=${pos.lat}&longitude=${pos.lon}&current=${FIELDS}`;
    const response = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS) });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    if (!data || typeof data.current !== 'object' || typeof data.current_units !== 'object') throw new Error('unexpected answer');
    // Only what the page shows; no latitude/longitude, since the file is served without login.
    const current = {};
    const units = {};
    for (const key of FIELDS.split(',')) {
      if (key in data.current) current[key] = data.current[key];
      if (key in data.current_units) units[key] = data.current_units[key];
    }
    writeAtomically(OUTPUT_FILE, JSON.stringify({ updatedAt: new Date().toISOString(), current, current_units: units }));
    if (lastWarning) logInfo('[Weather] Weather data available again.');
    lastWarning = '';
    return true;
  } catch (error) {
    warnOnce(`Could not fetch the weather: ${error.message}`);
    return false;
  }
}

// Next run at the next quarter hour (as the page used to do), or sooner after a failure.
function schedule(ok) {
  clearTimeout(timer);
  const now = Date.now();
  const delay = ok ? INTERVAL_MS - (now % INTERVAL_MS) + 5000 : RETRY_MS;
  timer = setTimeout(async () => schedule(await update()), delay);
  if (timer.unref) timer.unref();
}

(async () => schedule(await update()))();
