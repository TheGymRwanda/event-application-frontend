# Event App – Practice Tasks

Tasks to practise on the Event App, from small to advanced.
They use two projects:

| Project                      | What it is                                    |
|------------------------------|-----------------------------------------------|
| `event-app`                  | The frontend: `index.html`, `style.css`, `app.js` |
| `event-application-backend`  | The backend: `server.js`, `db/db.js`, `db/seed.sql` |

Each task shows where you work:

- **[FE]** frontend only
- **[BE]** backend only
- **[FS]** full stack: backend and frontend

## Before you start

1. Start the backend: in `event-application-backend`, run `npm install` (first time only), then `npm run dev`.
2. Open <http://localhost:3000/api/events>. You should see the events as JSON.
3. Open `event-app/index.html` in your browser. You should see the same events.
4. Make a new git branch for each task: `git checkout -b task-1-1`.

**Tip:** keep the browser DevTools open (F12). The **Console** shows errors, and the **Network** tab shows every request to the backend.

When a task changes the API, also update the contract in `API.md` (frontend) and `README.md` (backend). The frontend and the backend must always agree.

---

## Level 0 – First steps

Very small changes, to get to know the files. Change one thing, save, reload the page, and look at the result. About 5 minutes each.

**Tip:** to find where something is, search for its text with **Ctrl + F** (Mac: **Cmd + F**) in VS Code.

### Colours [FE] – in `style.css`

| #    | Task                                                        | Where to look                |
|------|-------------------------------------------------------------|------------------------------|
| 0.1  | Change the colour of the header (the blue bar at the top)   | `header` → `background-color` |
| 0.2  | Change the background colour of the page                    | `body` → `background-color`  |
| 0.3  | Change the colour of the **Delete event** button            | `.delete-button`             |
| 0.4  | Make the **Create event** button green                      | `button` → `background-color` |
| 0.5  | Change the colour of the date on each card                  | `.event-date`                |
| 0.6  | Change the colour of the success message ("Event created.") | `.success`                   |
| 0.7  | Change the border colour of the inputs                      | `input, textarea` → `border` |

### Size and shape [FE] – in `style.css`

| #    | Task                                                  | Where to look                    |
|------|-------------------------------------------------------|----------------------------------|
| 0.8  | Change the font of the whole page                     | `body` → `font-family`           |
| 0.9  | Make the corners of the cards more round              | `.card` → `border-radius`        |
| 0.10 | Make the page wider                                   | `main` → `max-width`             |
| 0.11 | Make the buttons bigger                               | `button` → `padding`, `font-size` |
| 0.12 | Add more space between the event cards                | `.card` → `margin-bottom`        |
| 0.13 | Make the shadow of the cards stronger                 | `.card` → `box-shadow`           |

### Positioning [FE]

| #    | Task                                                            | Where to look                          |
|------|-----------------------------------------------------------------|----------------------------------------|
| 0.14 | Move the title "Event Manager" to the left                      | `style.css` → `header` → `text-align`  |
| 0.15 | Move the **Delete event** button to the right of the card       | `style.css` → `.event-actions` → `text-align` |
| 0.16 | Show the date **above** the event name on each card             | `app.js` → `item.append(...)` (change the order) |
| 0.17 | Show the list of events **above** the form                      | `index.html` → swap the two `<section>` |
| 0.18 | Put the form and the list **side by side** on a big screen      | `style.css` → `main` → `display: flex` |

### Texts [FE]

| #    | Task                                                         | Where to look                    |
|------|--------------------------------------------------------------|----------------------------------|
| 0.19 | Change the name of the app, in the header and the browser tab | `index.html` → `<h1>` and `<title>` |
| 0.20 | Change the button text "Create event" to "Add event"         | `index.html`                     |
| 0.21 | Add a placeholder in the inputs, like "Ex: Football match"   | `index.html` → `placeholder="..."` |
| 0.22 | Change the messages "Event created." and "Event deleted."    | `app.js` → `showMessage(...)`    |
| 0.23 | Change the text shown when there are no events               | `app.js` → `loadEvents()`        |
| 0.24 | Add a footer at the bottom with your name                    | `index.html` → after `</main>`   |

### Backend [BE] – in `event-application-backend`

| #    | Task                                                                | Where to look              |
|------|---------------------------------------------------------------------|----------------------------|
| 0.25 | Change the text printed in the terminal when the server starts      | `server.js` → `console.log` |
| 0.26 | Change the name of the first event, then run `npm run reset`        | `db/seed.sql`              |
| 0.27 | Run the server on port `4000` instead of `3000`. What breaks in the app? Fix it. | `server.js` → `PORT`, and `app.js` → `API_URL` |

### Your first endpoints [BE] – in `server.js`

Copy the `app.get("/api/events", ...)` endpoint and change it. Test each one by opening the URL in the browser.

| #    | New endpoint            | It returns                                              |
|------|-------------------------|---------------------------------------------------------|
| 0.28 | `GET /api/hello`        | `{ "message": "Hello from the Event App" }`             |
| 0.29 | `GET /api/about`        | `{ "name": "Event App", "author": "<your name>" }`      |
| 0.30 | `GET /api/time`         | The time of the server: `{ "time": "2026-12-02T10:30:00.000Z" }` (use `new Date()`) |
| 0.31 | `GET /api/hello/:name`  | `/api/hello/Amina` returns `{ "message": "Hello Amina" }` (use `req.params`) |
| 0.32 | `GET /api/events/count` | The number of events: `{ "count": 2 }` (SQL: `SELECT COUNT(*) AS count FROM events`) |
| 0.33 | `GET /api/events/latest`| The last event created (SQL: `ORDER BY id DESC LIMIT 1`) |

**Bonus:** show the result of `/api/events/count` in the page, next to "All events".

---

## Level 1 – Warm-up

Small changes. You read the code and change one thing. About 15–30 minutes each.

### 1.1 Add your own events [BE]

Add 3 new events to `db/seed.sql`, then reset the database (`npm run reset`, then `npm run dev`).

**Done when:**
- [ ] The 5 events appear at `/api/events` and in the app.

**Learn:** SQL `INSERT`, how the database is created the first time.

### 1.2 Change the look [FE]

In `style.css`, change the main colour, the font and the space between the cards.

**Done when:**
- [ ] The page looks different, and still looks good on a phone (DevTools → device toolbar).

### 1.3 Hide the ID [FE]

The ID of each event is shown on the card. Users do not need it. Remove it from the page, but keep using it for the delete button.

**Done when:**
- [ ] The ID is no longer visible.
- [ ] Deleting an event still works.

**Learn:** the difference between data you show and data you only use.

### 1.4 Count the events [FE]

Show the number of events next to the title, for example: **All events (5)**.

**Done when:**
- [ ] The number is correct after creating and after deleting an event.

### 1.5 Better date format [FE]

`formatDate()` uses `toLocaleString()`. Change it so the date looks like **Thursday, 24 December 2026 at 18:00**.

**Hint:** look up `toLocaleString` options on MDN (`weekday`, `month: "long"`, …).

### 1.6 Messages that disappear [FE]

The success message stays on the page forever. Make it disappear after 3 seconds. Error messages should stay.

**Hint:** `setTimeout`.

### 1.7 Explore the API by hand [BE]

Without the frontend, call all 3 endpoints with a tool (Postman, Thunder Client, or `curl`).

**Done when:**
- [ ] You created, listed and deleted an event without the browser page.
- [ ] You can explain what status code each endpoint returns and why.

---

## Level 2 – Beginner

New small features. You write new functions. About 30–60 minutes each.

### 2.1 Sort the events by date [BE]

Today the events come back in the order they were created. Return them sorted by date, the soonest first.

**Hint:** `ORDER BY` in the SQL query in `server.js`.

**Done when:**
- [ ] A new event with an early date appears at the top of the list.

### 2.2 Get one event [BE]

Add a new endpoint:

```
GET /api/events/:id
```

- `200 OK` with the event
- `404 Not Found` if there is no event with this id

**Hint:** `.get()` returns `undefined` when nothing is found.

**Done when:**
- [ ] `/api/events/1` returns one event.
- [ ] `/api/events/9999` returns `404`.

### 2.3 Delete an event that does not exist [BE]

Today `DELETE /api/events/9999` returns `204`, even though nothing was deleted. Return `404 Not Found` instead.

**Hint:** `.run()` returns an object with `changes`. Print it with `console.log` to see what is inside.

### 2.4 Disable the button while saving [FE]

Click **Create event** many times very fast. What happens? Fix it: disable the button while the request is running, and enable it again when it is finished (success or error).

**Hint:** `button.disabled = true`, and `finally` in `try / catch / finally`.

### 2.5 Show a loading text [FE]

While the events are loading, show **Loading events…** in the list. To test it, use DevTools → Network → **Slow 3G**.

### 2.6 Past and upcoming events [FE]

Give past events a different style (for example grey), and add a **Past** label on them.

**Hint:** compare `new Date(event.dateTime)` with `new Date()`.

### 2.7 Search [FE]

Add a search box above the list. When the user types, only show events whose name or description contains the text. Do not call the backend again: filter the events you already have.

**Done when:**
- [ ] Searching is not case-sensitive ("music" finds "Music Night").
- [ ] When nothing matches, show **No events found**.

---

## Level 3 – Intermediate

Features that touch both projects, or need more thinking. About 1–3 hours each.

### 3.1 Validate the new event [BE]

Today you can create an event with no name: send `POST /api/events` with `{}` and look at the result.
Add checks in the backend:

- `name` is required and not empty
- `description` is required
- `dateTime` is required and is a valid date

If something is wrong, return `400 Bad Request` with a message:

```json
{ "error": "name is required" }
```

**Done when:**
- [ ] All the wrong requests return `400`, and nothing is saved in the database.
- [ ] Correct requests still return `201`.

**Learn:** never trust the frontend. Anyone can call your API without it (see task 1.7).

### 3.2 Show the backend error message [FE]

After 3.1, the backend says *what* is wrong. Today the frontend always shows "Could not create the event.". Show the backend's `error` message instead, and keep the generic message if there is none.

**Hint:** read the JSON body even when `response.ok` is `false`.

### 3.3 Edit an event [FS]

Users can only create and delete. Add editing.

Backend:

```
PUT /api/events/:id
```

- Request body: `name`, `description`, `dateTime`
- `200 OK` with the updated event
- `400 Bad Request` if a field is wrong (reuse your checks from 3.1)
- `404 Not Found` if there is no event with this id

Frontend:

- Add an **Edit** button on each card.
- When clicked, fill the form with the event, and change the button text to **Save changes**.
- Add a **Cancel** button to go back to creating a new event.

**Done when:**
- [ ] You can edit an event, reload the page, and the change is still there.
- [ ] Update `API.md` and the backend `README.md` with the new endpoint.

### 3.4 Filter in the backend [BE + FE]

Move the filtering from the browser to the backend:

```
GET /api/events?search=music
GET /api/events?upcoming=true
```

Then use these parameters in the frontend.

**Hint:** `req.query`. Use `?` placeholders in SQL, **never** put user text directly in the query.

**Learn:** SQL injection. Try to explain what could happen with `"SELECT * FROM events WHERE name LIKE '%" + search + "%'"`.

### 3.5 Add a location [FS]

Events need a place. Add a `location` field (for example `"Room 12"`).

- Add the column to the table in `db/db.js` and to `db/seed.sql`.
- Accept it in `POST` (and `PUT` if you did 3.3).
- Add the input in the form and show it on the card.

**Done when:**
- [ ] The whole flow works: create → list → (edit) → delete.
- [ ] The contract in `API.md` shows the new field.

**Learn:** changing the data model touches every layer: database, API, contract, UI.

### 3.6 Handle a backend that is down [FE]

Stop the backend and reload the page. What does the user see? Make it clear: show **The server is not reachable. Try again later.** and a **Retry** button.

**Hint:** when the server is down, `fetch` itself throws. That is different from a `404` or `500`.

---

## Level 4 – Advanced

Bigger features. Plan before you code. About half a day each.

### 4.1 Subscriptions [FS]

People want to subscribe to an event with their email.

Backend – new table `subscriptions` (`id`, `eventId`, `email`) and new endpoint:

```
POST /api/events/:id/subscriptions
```

Request body:

```json
{ "email": "student@example.com" }
```

Response `201 Created`:

```json
{ "eventId": "1", "email": "student@example.com" }
```

Errors:

- `400 Bad Request` – email is missing or not valid
- `404 Not Found` – no event with this id
- `409 Conflict` – this email is already subscribed to this event

Frontend – on each card, a small form with an email input and a **Subscribe** button.

**Done when:**
- [ ] All 4 responses (`201`, `400`, `404`, `409`) work and the frontend shows a clear message for each.
- [ ] Each card shows the number of subscribers ("3 people subscribed").

**Think about:** what should happen to the subscriptions when an event is deleted?

### 4.2 Unsubscribe and list subscribers [FS]

Continue 4.1:

```
GET    /api/events/:id/subscriptions
DELETE /api/events/:id/subscriptions/:email
```

Add a **See subscribers** button on each card that shows the list, with a remove button next to each email.

### 4.3 Capacity [FS]

Add a `capacity` field to events (for example 30 places).

- Subscribing to a full event returns `409 Conflict` with `{ "error": "This event is full" }`.
- The card shows **12 / 30 places** and a **Full** label when there is no place left.

**Think about:** two people subscribe at the same time for the last place. Can both succeed? How would you prevent it?

### 4.4 Pagination [FS]

Imagine 10,000 events. Loading all of them is slow.

```
GET /api/events?page=1&limit=10
```

Return the events and the total, for example:

```json
{ "events": [ ... ], "total": 42, "page": 1, "limit": 10 }
```

Add **Previous** / **Next** buttons in the frontend.

**Warning:** this changes the shape of the response. Every place that calls `GET /api/events` must be updated. Write this breaking change in `API.md`.

### 4.5 Organise the backend code [BE]

`server.js` will get long after the tasks above. Split it:

```
routes/events.js          the endpoints (Express Router)
routes/subscriptions.js
validation.js             the checks from 3.1
```

Also add one error middleware that catches any unexpected error and returns `500` with `{ "error": "Something went wrong" }`, instead of crashing or showing the stack trace.

**Done when:**
- [ ] Everything works exactly like before (same requests, same responses).

**Learn:** refactoring means changing the structure, not the behaviour.

### 4.6 Automatic tests [BE]

Write tests for the API with Node's built-in test runner (`node --test`) and `fetch`.

Test at least:

- `GET /api/events` returns `200` and an array
- `POST` with valid data returns `201` and an `id`
- `POST` with missing `name` returns `400`
- `DELETE` of an unknown id returns `404`

**Hint:** use a separate database file for tests, so tests never delete your real data. Add `"test": "node --test"` in `package.json`.

---

## Level 5 – Capstone projects

Choose one. Work alone or in a team of 2–3. Several days. Present it at the end.

### 5.1 Users and login [FS]

- `POST /api/register` and `POST /api/login`.
- Save passwords **hashed** (`crypto.scrypt` in Node), never as plain text.
- After login, the backend gives a token. The frontend sends it in the `Authorization` header.
- Only logged-in users can create events. Only the creator of an event can edit or delete it (`403 Forbidden` otherwise).
- Subscriptions use the logged-in user instead of typing an email.

### 5.2 Categories and a calendar view [FS]

- Events have a category (Workshop, Music, Sport, …) stored in its own `categories` table.
- Filter by category.
- Add a **calendar view**: a month grid with the events on their day, and buttons to change month.

### 5.3 Rebuild the frontend with a framework [FE]

Rebuild the frontend with React (or Vue) and Vite, with the same features. Keep the backend as it is.

**Write a short comparison:** what was easier, what was harder than plain JavaScript?

### 5.4 Put it online [FS]

- Read the backend port and the allowed CORS origin from environment variables instead of writing them in the code.
- Deploy the backend (Render, Railway, Fly.io, …) and the frontend (Netlify, GitHub Pages, Vercel, …).
- Make `API_URL` work for local and online.
- Write in the README how someone else can deploy it.

**Think about:** SQLite saves data in a file. What happens to that file when the server restarts on the hosting platform?

---

## Self-check after each task

- [ ] No errors in the browser Console.
- [ ] I tested the normal case **and** the wrong cases (empty input, unknown id, server stopped).
- [ ] `API.md` and the backend `README.md` match what the code does.
- [ ] My code follows the style of the existing code (names, comments, one function per endpoint).
- [ ] I can explain every line I wrote.
