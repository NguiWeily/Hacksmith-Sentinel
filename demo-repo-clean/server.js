const express = require("express");
const helmet = require("helmet");
const app = express();

app.use(helmet());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("<h1>Hello World</h1>");
});

// No debug endpoint
// All environment variables filtered safely

app.post("/api/echo", (req, res) => {
  if (typeof req.body !== "object") {
    return res.status(400).json({ error: "Invalid JSON input" });
  }
  res.json({ ok: true, received: req.body });
});

app.listen(3001, () => console.log("Secure clean demo app running on :3001"));
