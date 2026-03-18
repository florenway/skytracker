export function celsiusToFahrenheit(value) {
  if (typeof value !== 'number' || Number.isNaN(value)) return null;
  return Math.round((value * 9) / 5 + 32);
}

export function formatTemperature(value, unit = 'celsius') {
  if (value == null) return '—';
  if (unit === 'fahrenheit') {
    return `${celsiusToFahrenheit(value)}°F`;
  }
  return `${Math.round(value)}°C`;
}

