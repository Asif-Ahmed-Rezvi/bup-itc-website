document.addEventListener("DOMContentLoaded", () => {

const registrationOpen = true; // change to true when recruitment opens

const status = document.getElementById("registrationStatus");
const form = document.getElementById("registrationForm");

if (registrationOpen) {

status.innerHTML = `
<span class="inline-block bg-green-900 text-green-400 px-4 py-2 rounded-full text-sm">
Registration Open
</span>
`;

form.classList.remove("hidden");

} else {

status.innerHTML = `
<span class="inline-block bg-gray-800 text-gray-400 px-4 py-2 rounded-full text-sm">
Registration Closed
</span>
`;

}

const joinForm = document.getElementById("joinForm");

if (joinForm) {

joinForm.addEventListener("submit", (e) => {

e.preventDefault();

document.getElementById("formMessage").innerHTML =
"<span class='text-green-400'>Application submitted successfully.</span>";

joinForm.reset();

});

}

});