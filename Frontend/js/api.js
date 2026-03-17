const BASE_URL =
  (window.location.hostname === "localhost" ||
   window.location.hostname === "127.0.0.1")
    ? "http://localhost:3000/api"
    : "/api";


export async function getEvents() {
  const res = await fetch(`${BASE_URL}/events`);
  return res.json();
}

export async function getPress() {
  const res = await fetch(`${BASE_URL}/press`);
  return res.json();
}

export async function getExecutives() {
  const res = await fetch(`${BASE_URL}/executives`);
  return res.json();
}

export async function getAlumni() {
  const res = await fetch(`${BASE_URL}/alumni`);
  return res.json();
}