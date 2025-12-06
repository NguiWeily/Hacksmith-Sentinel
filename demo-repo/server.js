const express = require("express");
const app = express();

app.get("/", (req, res) => {
  const name = req.query.name || "World";
  res.send(`<h1>Hello ${name}</h1>`); // vulnerable reflection
});

app.get("/debug/config", (req, res) => {
  res.json({
    env: process.env,
    cwd: process.cwd(),
    uptime: process.uptime()
  });
});

app.post("/api/echo", express.json(), (req, res) => {
  res.json({ ok: true, received: req.body });
});

app.listen(3001, () => console.log("Demo vulnerable app running on :3001"));
