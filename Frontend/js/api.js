const API_BASE_URL =
  (window.location.hostname === "localhost" ||
   window.location.hostname === "127.0.0.1")
    ? "http://localhost:3000"
    : window.location.origin;

/* ✅ ADD THIS LINE */
export default API_BASE_URL;


/* Generic request helper */
async function request(endpoint, options = {}) {

  const res = await fetch(`${API_BASE_URL}${endpoint}`, options);

  if (!res.ok) {
    throw new Error(`API error: ${res.status}`);
  }

  return res.json();
}

/* Events */
export function getEvents() {
  return request("/api/events");
}

/* Press */
export function getPress() {
  return request("/api/press");
}

/* Executives */
export function getExecutives() {
  return request("/api/executives");
}

/* Alumni */
export function getAlumni() {
  return request("/api/alumni");
}

/* Registration status */
export function getSettings() {
  return request("/api/settings");
}

/* Submit registration form */
export function submitRegistration(data) {
  return request("/api/registration", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });
}