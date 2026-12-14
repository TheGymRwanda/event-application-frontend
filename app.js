// =====================================================
// Configuration
// =====================================================

// The address of the backend. Change it if your backend runs somewhere else.
const API_URL = "https://fictional-garbanzo-beta.vercel.app/api";

// =====================================================
// Talking to the backend (one function per endpoint)
// =====================================================

async function getEvents() {
  const response = await fetch(`${API_URL}/events`);

  if (!response.ok) {
    throw new Error("Could not load the events.");
  }

  return response.json();
}

async function createEvent(event) {
  const response = await fetch(`${API_URL}/events`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(event),
  });

  if (!response.ok) {
    throw new Error("Could not create the event.");
  }

  return response.json();
}

async function deleteEvent(eventId) {
  const response = await fetch(`${API_URL}/events/${eventId}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Could not delete the event.");
  }
}

// =====================================================
// Displaying things on the page
// =====================================================

const eventList = document.getElementById("event-list");
const message = document.getElementById("message");
const eventCount = document.getElementById("event-count");

// Shows a message to the user. type is "success" or "error".
function showMessage(text, type) {
  message.textContent = text;
  message.className = type;
}

// Turns "2026-12-24T18:00" into something readable like "24/12/2026, 18:00"
function formatDate(dateTime) {
  return new Date(dateTime).toLocaleString();
}

// Builds the HTML for one event and returns it
function createEventElement(event) {
  const item = document.createElement("li");
  item.className = "card";

  const title = document.createElement("h3");
  title.textContent = event.name;

  const id = document.createElement("p");
  id.className = "event-id";
  id.textContent = `ID: ${event.id}`;

  const date = document.createElement("p");
  date.className = "event-date";
  date.textContent = formatDate(event.dateTime);

  const description = document.createElement("p");
  description.textContent = event.description;

  const deleteButton = document.createElement("button");
  deleteButton.className = "delete-button";
  deleteButton.textContent = "Delete event";

  deleteButton.addEventListener("click", async function () {
    if (!confirm(`Delete "${event.name}"?`)) {
      return;
    }
    try {
      await deleteEvent(event.id);
      showMessage("Event deleted.", "success");
      loadEvents();
    } catch (error) {
      showMessage(error.message, "error");
    }
  });

  const actions = document.createElement("div");
  actions.className = "event-actions";
  actions.append(deleteButton);

  item.append(title, id, date, description, actions);
  return item;
}

async function loadEvents() {
  try {
    const events = await getEvents();

    eventCount.textContent = `Number of events: ${events.length}`;
    eventList.innerHTML = "";

    if (events.length === 0) {
      eventList.textContent = "No events yet. Create the first one!";
      return;
    }

    for (const event of events) {
      eventList.append(createEventElement(event));
    }
  } catch (error) {
    showMessage(error.message, "error");
  }
}

// =====================================================
// Create event form
// =====================================================

const createEventForm = document.getElementById("create-event-form");

createEventForm.addEventListener("submit", async function (e) {
  e.preventDefault(); // stop the page from reloading

  const newEvent = {
    name: document.getElementById("event-name").value,
    description: document.getElementById("event-description").value,
    dateTime: document.getElementById("event-date").value,
  };

  try {
    await createEvent(newEvent);
    showMessage("Event created.", "success");
    createEventForm.reset();
    loadEvents();
  } catch (error) {
    showMessage(error.message, "error");
  }
});

// =====================================================
// Start the app
// =====================================================

loadEvents();
