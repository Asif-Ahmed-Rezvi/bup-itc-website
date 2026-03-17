import { getEvents } from "./api.js";
import { createEventCard } from "./cards/eventCard.js";

document.addEventListener("DOMContentLoaded", async () => {

  const container = document.getElementById("eventsContainer");
  if (!container) return;

  try {

    const result = await getEvents();

    if (!result.success) throw new Error("Failed to fetch events");

    let events = result.data || [];

    const isHome = window.location.pathname.includes("index");

    if (isHome) {
      events = events.slice(0, 3);
    }

    container.innerHTML = "";

    events.forEach(event => {
      const card = createEventCard(event);
      container.appendChild(card);
    });

  } catch (error) {

    container.innerHTML =
      "<p class='text-center text-gray-500'>Unable to load events.</p>";

    console.error(error);

  }

});