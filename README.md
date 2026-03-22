# 🔐 API Key Authentication Middleware (Node.js / Express)

A simple **API Key Authentication Middleware** for securing your Express.js APIs.
This middleware validates incoming requests using a custom `x-api-key` header.

---

## 📌 Features

* ✅ Simple and lightweight
* 🔑 API key-based authentication
* ⚡ Easy integration with Express apps
* 🧩 Middleware-based architecture

---

## 📂 Code Overview

```javascript id="code1"
// Fake Database
const API_KEYS = {
  'abc123': { name: 'Alice' },
  '12345': { name: 'Bob' }
};

function authMiddleware(req, res, next) {
    const apiKey = req.header("x-api-key");

    if(!apiKey) {
        return res.status(400).send("Api key is required!");
    }

    const user = API_KEYS[apiKey];

    if(!user) {
        return res.status(401).send("Unauthorized.. Invalid API key");
    }

    req.user = user;
    next();
}

export default authMiddleware;
```

---

## 🚀 Usage

### 1. Import Middleware

```javascript id="code2"
import authMiddleware from "./authMiddleware.js";
```

### 2. Protect Routes

```javascript id="code3"
app.get("/protected", authMiddleware, (req, res) => {
    res.send(`Welcome ${req.user.name}`);
});
```

---

## 📥 Request Example

```http id="code4"
GET /protected
x-api-key: abc123
```

---

## 📤 Response

### ✅ Success

```
Welcome Alice
```

### ❌ Missing API Key

```
Api key is required!
```

### ❌ Invalid API Key

```
Unauthorized.. Invalid API key
```

---

# 🧪 Testing

## 🔹 cURL Examples

### ✅ Valid API Key

```bash id="code5"
curl -X GET http://localhost:3000/protected \
  -H "x-api-key: abc123"
```

### ❌ Missing API Key

```bash id="code6"
curl -X GET http://localhost:3000/protected
```

### ❌ Invalid API Key

```bash id="code7"
curl -X GET http://localhost:3000/protected \
  -H "x-api-key: wrongkey"
```

## ⚠️ Notes

* This uses a **fake in-memory database**
* For production:

  * Use a real database
  * Hash API keys
  * Enable HTTPS

---

## 🛠️ Improvements

* 🔄 Rate limiting per API key
* 🔐 Secure storage (hashing)
* ⏳ Expiration & rotation of keys
* 📊 Logging & monitoring

---

## 📄 License

MIT License

---

## 👨‍💻 Author

Built for learning and demonstration 🚀
