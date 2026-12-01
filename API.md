# Event App – Backend API

This is the contract between the frontend (`app.js`) and the backend.
The backend must implement these 4 endpoints.

- **Base URL:** `http://localhost:3000/api`
- All requests and responses use **JSON**.
- The backend must allow **CORS** so the browser can call it from the HTML page.

---

## The Event object

| Field         | Type   | Example                          |
|---------------|--------|----------------------------------|
| `id`          | string | `"1"`                            |
| `name`        | string | `"JavaScript Workshop"`          |
| `description` | string | `"Learn the basics of fetch()"`  |
| `dateTime`    | string | `"2026-12-24T18:00"`             |

`id` is created by the backend. The frontend never sends it when creating an event.

---

## 1. Get all events

```
GET /api/events
```

**Response** `200 OK`

```json
[
  {
    "id": "1",
    "name": "JavaScript Workshop",
    "description": "Learn the basics of fetch()",
    "dateTime": "2026-12-24T18:00"
  }
]
```

---

## 2. Create an event

```
POST /api/events
```

**Request body**

```json
{
  "name": "JavaScript Workshop",
  "description": "Learn the basics of fetch()",
  "dateTime": "2026-12-24T18:00"
}
```

**Response** `201 Created` – the new event, with its `id`

```json
{
  "id": "1",
  "name": "JavaScript Workshop",
  "description": "Learn the basics of fetch()",
  "dateTime": "2026-12-24T18:00"
}
```

**Errors**

- `400 Bad Request` – a field is missing

---

## 3. Delete an event

```
DELETE /api/events/:id
```

Example: `DELETE /api/events/1`

**Response** `204 No Content` (empty body)

**Errors**

- `404 Not Found` – no event with this id

---

## 4. Subscribe to an event

```
POST /api/events/:id/subscriptions
```

Example: `POST /api/events/1/subscriptions`

**Request body**

```json
{
  "email": "student@example.com"
}
```

**Response** `201 Created`

```json
{
  "eventId": "1",
  "email": "student@example.com"
}
```

**Errors**

- `400 Bad Request` – email is missing
- `404 Not Found` – no event with this id
- `409 Conflict` – this email is already subscribed to this event

---

## Summary

| Method | URL                                | What it does             |
|--------|------------------------------------|--------------------------|
| GET    | `/api/events`                      | List all events          |
| POST   | `/api/events`                      | Create an event          |
| DELETE | `/api/events/:id`                  | Delete an event          |
| POST   | `/api/events/:id/subscriptions`    | Subscribe to an event    |
