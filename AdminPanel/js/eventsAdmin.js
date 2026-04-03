const API_BASE =
  (window.location.hostname === "localhost" ||
   window.location.hostname === "127.0.0.1")
    ? "http://localhost:3000"
    : window.location.origin;

const API = `${API_BASE}/admin/events`;

let editingId = null;

// ✅ Image Upload Elements
const dropZone = document.getElementById("dropZone");
const fileInput = document.getElementById("image");
const preview = document.getElementById("previewImage");

// Click to choose
dropZone.addEventListener("click", () => fileInput.click());

// File select
fileInput.addEventListener("change", () => {
  handleFile(fileInput.files[0]);
});

// Drag over
dropZone.addEventListener("dragover", (e) => {
  e.preventDefault();
  dropZone.classList.add("border-blue-500");
});

// Drag leave
dropZone.addEventListener("dragleave", () => {
  dropZone.classList.remove("border-blue-500");
});

// Drop
dropZone.addEventListener("drop", (e) => {
  e.preventDefault();
  dropZone.classList.remove("border-blue-500");

  const file = e.dataTransfer.files[0];
  fileInput.files = e.dataTransfer.files;

  handleFile(file);
});

// Preview
function handleFile(file) {
  if (!file) return;

  const reader = new FileReader();

  reader.onload = (e) => {
    preview.src = e.target.result;
    preview.classList.remove("hidden");
  };

  reader.readAsDataURL(file);
}


// ✅ Fetch events
async function fetchEvents() {
  const res = await fetch(API);
  const data = await res.json();

  const container = document.getElementById("eventsList");
  container.innerHTML = "";

  data.forEach(event => {
    const div = document.createElement("div");
    div.className = "bg-gray-800 p-4 rounded";

    div.innerHTML = `
      <h3 class="text-white text-lg font-semibold">${event.title}</h3>
      <p class="text-gray-400">${new Date(event.date).toLocaleDateString()}</p>

      <div class="flex gap-2 mt-2">
        <button onclick="editEvent('${event._id}')"
        class="bg-yellow-500 px-3 py-1 rounded">
        Edit
        </button>

        <button onclick="deleteEvent('${event._id}')"
        class="bg-red-500 px-3 py-1 rounded">
        Delete
        </button>
      </div>
    `;

    container.appendChild(div);
  });
}


// ✅ Edit
async function editEvent(id) {
  const res = await fetch(`${API}/${id}`);
  const event = await res.json();

  editingId = event._id;

  document.getElementById("title").value = event.title || "";
  document.getElementById("description").value = event.description || "";
  document.getElementById("date").value = event.date?.split("T")[0] || "";
  document.getElementById("time").value = event.time || "";
  document.getElementById("location").value = event.location || "";
  document.getElementById("tags").value = event.tags?.join(", ") || "";
  document.getElementById("attendees").value = event.attendees || "";

  document.getElementById("submitBtn").innerText = "Update Event";
}


// ✅ Submit
document.getElementById("eventForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = new FormData();

  formData.append("title", document.getElementById("title").value);
  formData.append("description", document.getElementById("description").value);
  formData.append("date", document.getElementById("date").value);
  formData.append("time", document.getElementById("time").value);
  formData.append("location", document.getElementById("location").value);
  formData.append("tags", document.getElementById("tags").value);
  formData.append("attendees", document.getElementById("attendees").value);

  const file = fileInput.files[0];
  if (file) {
    formData.append("image", file);
  }

  if (editingId) {
    await fetch(`${API}/${editingId}`, {
      method: "PUT",
      body: formData
    });

    editingId = null;
    document.getElementById("submitBtn").innerText = "Add Event";

  } else {
    await fetch(API, {
      method: "POST",
      body: formData
    });
  }

  e.target.reset();
  preview.classList.add("hidden");
  fetchEvents();
});


// ✅ Delete
async function deleteEvent(id) {
  await fetch(`${API}/${id}`, {
    method: "DELETE"
  });

  fetchEvents();
}


// Load
fetchEvents();