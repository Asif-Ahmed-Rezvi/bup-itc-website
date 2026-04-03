const API_BASE =
  (window.location.hostname === "localhost" ||
   window.location.hostname === "127.0.0.1")
    ? "http://localhost:3000"
    : window.location.origin;

const API = `${API_BASE}/admin/alumni`;

let editingId = null;

/* ================= FETCH ================= */
async function fetchAlumni() {
  const res = await fetch(API);
  const data = await res.json();

  const container = document.getElementById("alumniList");
  container.innerHTML = "";

  data.forEach(person => {
    const div = document.createElement("div");
    div.className = "bg-gray-800 p-4 rounded";

    div.innerHTML = `
      <h3 class="text-white text-lg font-semibold">${person.name || "No Name"}</h3>
      <p class="text-gray-400">${person.position || ""}</p>

      <div class="flex gap-2 mt-2">
        <button onclick="editAlumni('${person._id}')"
        class="bg-yellow-500 px-3 py-1 rounded">
        Edit
        </button>

        <button onclick="deleteAlumni('${person._id}')"
        class="bg-red-500 px-3 py-1 rounded">
        Delete
        </button>
      </div>
    `;

    container.appendChild(div);
  });
}

/* ================= ADD / UPDATE ================= */
document.getElementById("alumniForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = new FormData();

  // 🔴 CRITICAL FIX
  const name = document.getElementById("name").value;

  console.log("Sending name:", name); // DEBUG

  formData.append("name", name);
  formData.append("position", document.getElementById("position").value);
  formData.append("batch", document.getElementById("batch").value);
  formData.append("linkedin", document.getElementById("linkedin").value);

  const fileInput = document.getElementById("imageFile");
  if (fileInput.files[0]) {
    formData.append("image", fileInput.files[0]);
  }

  if (editingId) {
    await fetch(`${API}/${editingId}`, {
      method: "PUT",
      body: formData
    });

    editingId = null;
    document.getElementById("submitBtn").innerText = "Add Alumni";

  } else {
    await fetch(API, {
      method: "POST",
      body: formData
    });
  }

  e.target.reset();
  fetchAlumni();
});

/* ================= DELETE ================= */
async function deleteAlumni(id) {
  await fetch(`${API}/${id}`, {
    method: "DELETE"
  });

  fetchAlumni();
}

/* ================= EDIT ================= */
async function editAlumni(id) {
  const res = await fetch(`${API}/${id}`);
  const data = await res.json();

  editingId = data._id;

  document.getElementById("name").value = data.name || "";
  document.getElementById("position").value = data.position || "";
  document.getElementById("batch").value = data.batch || "";
  document.getElementById("linkedin").value = data.linkedin || "";

  document.getElementById("submitBtn").innerText = "Update Alumni";
}

/* ================= INIT ================= */
fetchAlumni();