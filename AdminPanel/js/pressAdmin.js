const API_BASE =
  (window.location.hostname === "localhost" ||
   window.location.hostname === "127.0.0.1")
    ? "http://localhost:3000"
    : window.location.origin;

const API = `${API_BASE}/admin/press`;

let editingId = null;

// FETCH
async function fetchPress() {
  const res = await fetch(API);
  const data = await res.json();

  const container = document.getElementById("pressList");
  container.innerHTML = "";

  data.forEach(item => {
    const div = document.createElement("div");

    div.className = "bg-gray-800 p-4 rounded";

    div.innerHTML = `
      <h3 class="text-white text-lg">${item.title}</h3>
      <p class="text-gray-400">${item.date}</p>

      <div class="flex gap-2 mt-2">
        <button onclick="editPress('${item._id}')"
        class="bg-yellow-500 px-3 py-1 rounded">
        Edit
        </button>

        <button onclick="deletePress('${item._id}')"
        class="bg-red-500 px-3 py-1 rounded">
        Delete
        </button>
      </div>
    `;

    container.appendChild(div);
  });
}

// EDIT
async function editPress(id) {
  const res = await fetch(`${API}/${id}`);
  const item = await res.json();

  editingId = item._id;

  document.getElementById("title").value = item.title;
  document.getElementById("description").value = item.description;
  document.getElementById("date").value = item.date;
  document.getElementById("category").value = item.category;

  document.getElementById("submitBtn").innerText = "Update Press";
}

// SUBMIT
document.getElementById("pressForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = new FormData();

  formData.append("title", document.getElementById("title").value);
  formData.append("description", document.getElementById("description").value);
  formData.append("date", document.getElementById("date").value);
  formData.append("category", document.getElementById("category").value);

  const file = document.getElementById("imageFile").files[0];
  if (file) formData.append("image", file);

  if (editingId) {
    await fetch(`${API}/${editingId}`, {
      method: "PUT",
      body: formData
    });

    editingId = null;
    document.getElementById("submitBtn").innerText = "Add Press";

  } else {
    await fetch(API, {
      method: "POST",
      body: formData
    });
  }

  e.target.reset();
  fetchPress();
});

// DELETE
async function deletePress(id) {
  await fetch(`${API}/${id}`, {
    method: "DELETE"
  });

  fetchPress();
}

fetchPress();