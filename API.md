# Shomer Insurance — Claims API (TEST environment)

> This is the **test** environment. Do not send real customer data.

**Base URL:** `https://jsonplaceholder.typicode.com`

**Authentication:** every request that changes data must include the header
`Authorization: Bearer <token>` (note the space after `Bearer`).
Test token: `test_7f3a9c`

---

## GET /users

Returns the list of insurance agents.

**Response 200:**
```json
[
  { "id": 1, "name": "Leanne Graham", "email": "...", "phone": "..." },
  { "id": 2, "name": "Ervin Howell", "email": "...", "phone": "..." }
]
```

---

## POST /posts — create a claim

**Headers:**
- `Content-Type: application/json`
- `Authorization: Bearer <token>`

**Body (all fields required unless noted):**

| Field          | Type   | Notes                                            |
|----------------|--------|--------------------------------------------------|
| `fullName`     | string |                                                  |
| `idNumber`     | string | exactly 9 digits, keep leading zeros             |
| `agentId`      | number | id from `GET /users`                             |
| `claimType`    | string | one of: `accident`, `glass`, `theft`             |
| `policeReport` | string | **required only when** `claimType` is `theft`    |
| `incidentDate` | string | format `YYYY-MM-DD`, cannot be in the future     |
| `amount`       | number | greater than 0                                   |

**Responses:**

| Status | Meaning                                  | What the form should show            |
|--------|------------------------------------------|--------------------------------------|
| 201    | Claim created, body contains `id`        | Success message with the claim id    |
| 400    | Invalid / missing fields                 | "יש לבדוק את השדות שמולאו"            |
| 401    | Missing or invalid token                 | "אין הרשאה. פנו לתמיכה"               |
| 5xx    | Server problem                           | "שגיאה בשרת, נסו שוב מאוחר יותר"      |

---

## Testing error responses

The test server always returns 201. To check how the form handles errors,
temporarily point the request to one of these URLs:

- `https://httpbin.org/status/400`
- `https://httpbin.org/status/401`
- `https://httpbin.org/status/500`
