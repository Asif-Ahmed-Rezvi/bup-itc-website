const API_BASE =
  (window.location.hostname === "localhost" ||
   window.location.hostname === "127.0.0.1")
    ? "http://localhost:3000"
    : window.location.origin;

const token = localStorage.getItem("adminToken");

const statusDiv = document.getElementById("registrationStatus");
const toggleBtn = document.getElementById("toggleBtn");

let currentStatus = false;

/* Load current status */
async function loadStatus() {
  try {

    const res = await fetch(`${API_BASE}/api/settings`);
    const data = await res.json();

    currentStatus = data.registrationOpen;

    statusDiv.innerHTML = currentStatus
      ? `<span class="text-green-400">Registration is OPEN</span>`
      : `<span class="text-gray-400">Registration is CLOSED</span>`;

    toggleBtn.textContent = currentStatus
      ? "Close Registration"
      : "Open Registration";

  } catch (err) {
    console.error("Failed to load settings:", err);
  }
}

/* Toggle */
toggleBtn.addEventListener("click", async () => {

  try {

    const res = await fetch(`${API_BASE}/api/settings`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({
        registrationOpen: !currentStatus
      })
    });

    if (res.ok) {
      await loadStatus();
    }

  } catch (err) {
    console.error("Toggle failed:", err);
  }

});

/* Init */
loadStatus();