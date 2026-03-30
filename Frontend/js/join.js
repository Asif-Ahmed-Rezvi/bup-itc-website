import API_BASE_URL from "./api.js";

document.addEventListener("DOMContentLoaded", async () => {

  const status = document.getElementById("registrationStatus");
  const form = document.getElementById("registrationForm");

  try {

    const res = await fetch(`${API_BASE_URL}/api/settings`);
    const data = await res.json();

    if (data.registrationOpen) {

      status.innerHTML = `
      <span class="inline-block bg-green-900 text-green-400 px-4 py-2 rounded-full text-sm">
      Registration Open
      </span>
      `;

      form.classList.remove("hidden");

    } else {

      // ✅ UPDATED BLOCK (only here)
      status.innerHTML = `
      <span class="inline-block bg-gray-800 text-gray-400 px-4 py-2 rounded-full text-sm">
      Registration Closed
      </span>

      <div class="mt-6 text-center">
        <p class="text-gray-400 mb-3">
          Already applied? Check your application status.
        </p>
        <a href="check-status.html"
           class="inline-block bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-lg">
           Check Status
        </a>
      </div>
      `;

      form.classList.add("hidden"); // ✅ hide form when closed
    }

  } catch (err) {

    console.error("Failed to fetch registration status:", err);

    status.innerHTML = `
    <span class="inline-block bg-red-900 text-red-400 px-4 py-2 rounded-full text-sm">
    Unable to load registration status
    </span>
    `;

  }

  const joinForm = document.getElementById("joinForm");
  console.log("FORM FOUND:", joinForm);

  if (joinForm) {

    joinForm.addEventListener("submit", async (e) => {

      console.log("SUBMIT CLICKED");
      e.preventDefault();

      const formData = new FormData(joinForm);
      const data = Object.fromEntries(formData.entries());

      try {

        const res = await fetch(`${API_BASE_URL}/api/registration`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(data)
        });

        if (res.ok) {

          document.getElementById("formMessage").innerHTML =
            "<span class='text-green-400'>Application submitted successfully.</span>";

          joinForm.reset();

        } else {

          document.getElementById("formMessage").innerHTML =
            "<span class='text-red-400'>Submission failed. Please try again.</span>";

        }

      } catch (err) {

        console.error(err);

        document.getElementById("formMessage").innerHTML =
          "<span class='text-red-400'>Server error. Please try later.</span>";

      }

    });

  }

});