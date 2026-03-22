import express from "express";
import authMiddleware from "./auth.js";

const app = express();
const PORT = 5000;

app.use(authMiddleware);

// protected by apiKey Authentication
app.get("/", (req, res) => {
  res.json({
    message: `Access granted for ${req.user.name}`,
  });
});

app.listen(PORT, () => console.log(`App listening on port ${PORT}`));
