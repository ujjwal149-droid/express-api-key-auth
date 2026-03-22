# Express API Key Authentication Flow 🛡️

This project implements a secure API Key authentication middleware based on the standard request-response lifecycle. It handles missing keys, invalid keys, and successful authorization.

---

## 📑 Logic Flow
The implementation follows these specific steps:
1. **Client** sends a `GET http://localhost:5000` request.
2. **Middleware** checks for the `x-api-key` header.
3. **Missing:** If no key is present, return `400 Bad Request`.
4. **Invalid:** If the key doesn't match the database, return `401 Unauthorized`.
5. **Valid:** If the key is valid, attach user data to the request and proceed to the route (200 OK).

---

## How to Test

# Valid Request
curl -H "x-api-key: abc123" http://localhost:5000

# Missing Key (400)
curl http://localhost:3000/api/users

# Invalid Key (401)
curl -H "x-api-key: wrong_key" http://localhost:35000
