# Event App

A small event manager written in plain HTML, CSS and JavaScript.
You can **create** an event, **subscribe** to an event and **delete** an event.

## Files

| File         | What it contains                                  |
| ------------ | ------------------------------------------------- |
| `index.html` | The structure of the page (form + list of events) |
| `style.css`  | The look of the page                              |
| `app.js`     | The logic: calls the backend and updates the page |
| `API.md`     | The endpoints the backend must implement          |

## How it works

1. When the page opens, `app.js` calls `GET /api/events` and shows the events.
2. Filling the form calls `POST /api/events`, then reloads the list.
3. The **Subscribe** button calls `POST /api/events/:id/subscriptions` with an email.
4. The **Delete event** button calls `DELETE /api/events/:id`, then reloads the list.

## Running it

1. Start the backend on `http://localhost:3000` (see `API.md`).
   If it runs elsewhere, change `API_URL` at the top of `app.js`.
2. Open `index.html` in your browser (or use the VS Code "Live Server" extension).
