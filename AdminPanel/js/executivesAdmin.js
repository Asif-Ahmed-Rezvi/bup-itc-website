const API_BASE =
  (window.location.hostname === "localhost" ||
   window.location.hostname === "127.0.0.1")
    ? "http://localhost:3000"
    : window.location.origin;

const API = `${API_BASE}/admin/executives`;

let editingId = null;

/* ================= FETCH ================= */
async function fetchExecutives() {
  try {
    const res = await fetch(API);
    const data = await res.json();

    const container = document.getElementById("executivesList");
    container.innerHTML = "";

    // ✅ FIX: ensure it's an array
    if (!Array.isArray(data)) {
      console.error("Invalid response:", data);
      container.innerHTML =
        "<p class='text-red-400'>Failed to load executives.</p>";
      return;
    }

    data.forEach(person => {
      const div = document.createElement("div");
      div.className = "bg-gray-800 p-4 rounded";

      div.innerHTML = `
        <h3 class="text-white text-lg font-semibold">${person.name}</h3>
        <p class="text-gray-400">${person.position}</p>

        <div class="flex gap-2 mt-2">
          <button onclick="editExecutive('${person._id}')"
          class="bg-yellow-500 px-3 py-1 rounded">
          Edit
          </button>

          <button onclick="deleteExecutive('${person._id}')"
          class="bg-red-500 px-3 py-1 rounded">
          Delete
          </button>
        </div>
      `;

      container.appendChild(div);
    });

  } catch (error) {
    console.error("Fetch error:", error);
  }
}

/* ================= ADD / UPDATE ================= */
document.getElementById("executiveForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  try {
    const formData = new FormData();

    formData.append("name", document.getElementById("name").value);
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
      document.getElementById("submitBtn").innerText = "Add Executive";

    } else {
      await fetch(API, {
        method: "POST",
        body: formData
      });
    }

    e.target.reset();
    fetchExecutives();

  } catch (error) {
    console.error("Submit error:", error);
  }
});

/* ================= DELETE ================= */
async function deleteExecutive(id) {
  try {
    await fetch(`${API}/${id}`, {
      method: "DELETE"
    });

    fetchExecutives();
  } catch (error) {
    console.error("Delete error:", error);
  }
}

/* ================= EDIT ================= */
async function editExecutive(id) {
  try {
    const res = await fetch(`${API}/${id}`);
    const data = await res.json();

    editingId = data._id;

    document.getElementById("name").value = data.name || "";
    document.getElementById("position").value = data.position || "";
    document.getElementById("batch").value = data.batch || "";
    document.getElementById("linkedin").value = data.linkedin || "";

    document.getElementById("submitBtn").innerText = "Update Executive";

  } catch (error) {
    console.error("Edit error:", error);
  }
}

/* ================= INIT ================= */
fetchExecutives();