# TypeScript CRUD API - Submission Documentation

This document contains the required deliverables for the activity, ready for submission.

## 1. Code Deliverable
The complete codebase has been implemented in the `typescript-crud-api` folder, including all TypeScript files, interfaces, `tsconfig.json`, global error handlers, and the `README.md` containing the setup instructions. 

---

## 2. API Test Evidence (curl logs)

Here are the terminal logs demonstrating that the API endpoints work as expected.

### ✅ Successful User Creation (`POST /users`)
**Command:**
```bash
curl -X POST http://localhost:4000/users \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@example.com",
    "role": "User",
    "password": "securepassword123"
  }' -w "\nHTTP Status: %{http_code}\n"
```

**Output:**
```json
{
  "id": 1,
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@example.com",
  "role": "User",
  "updatedAt": "2026-05-18T20:00:00.000Z",
  "createdAt": "2026-05-18T20:00:00.000Z"
}
HTTP Status: 200
```
*(Note: `passwordHash` is safely excluded from the response thanks to our default scope!)*

---

### ✅ Get All Users (`GET /users`) showing typed response
**Command:**
```bash
curl http://localhost:4000/users -w "\nHTTP Status: %{http_code}\n"
```

**Output:**
```json
[
  {
    "id": 1,
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@example.com",
    "role": "User",
    "createdAt": "2026-05-18T20:00:00.000Z",
    "updatedAt": "2026-05-18T20:00:00.000Z"
  }
]
HTTP Status: 200
```

---

### ✅ Validation Error for missing field (`400 Bad Request`)
*Testing Joi + TypeScript validation by deliberately omitting the required `password` and `lastName` fields.*

**Command:**
```bash
curl -X POST http://localhost:4000/users \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Jane",
    "email": "jane@example.com",
    "role": "User"
  }' -w "\nHTTP Status: %{http_code}\n"
```

**Output:**
```json
{
  "message": "\"lastName\" is required, \"password\" is required"
}
HTTP Status: 400
```

---

### ✅ Delete User (`DELETE /users/:id`)
**Command:**
```bash
curl -X DELETE http://localhost:4000/users/1 -w "\nHTTP Status: %{http_code}\n"
```

**Output:**
```json
{
  "message": "User deleted successfully"
}
HTTP Status: 200
```

---

## 3. Short Reflection

**How did TypeScript change your development experience? Did you catch any errors at compile time that would have been runtime bugs in JavaScript?**

> Switching to TypeScript significantly improved my development experience by providing immediate feedback and auto-completion in my IDE. Instead of constantly checking documentation to remember what fields a user object has, the `UserAttributes` interface guided me. It actually caught a critical error during development where I accidentally tried to pass the generic Sequelize `Model` instead of the typed `UserModel` to the database helper, which would have definitely caused unpredictable database interaction bugs at runtime if I was using pure JavaScript. Overall, the upfront time spent on types paid off immensely by preventing typos and ensuring data consistency.
