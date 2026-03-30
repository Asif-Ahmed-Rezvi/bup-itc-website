const API_BASE =
  (window.location.hostname === "localhost" ||
   window.location.hostname === "127.0.0.1")
    ? "http://localhost:3000"
    : window.location.origin;

/* Helper to include token */
function getHeaders() {
  return {
    "Content-Type": "application/json",
    "Authorization": "Bearer " + localStorage.getItem("adminToken")
  };
}

/* GET registrations */
export async function getRegistrations() {
  const res = await fetch(`${API_BASE}/admin/registrations`, {
    headers: getHeaders()
  });

  if (!res.ok) throw new Error("Failed to fetch");

  return res.json();
}

/* UPDATE status */
export async function updateRegistration(id, status) {
  const res = await fetch(`${API_BASE}/admin/registrations/${id}`, {
    method: "PATCH",
    headers: getHeaders(),
    body: JSON.stringify({ status })
  });

  if (!res.ok) throw new Error("Update failed");

  return res.json();
}