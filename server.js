
const express = require("express");
const crypto = require("crypto");

const app = express();
app.use(express.json());
app.use(express.static("public"));

const sessions = new Set();

app.post("/api/admin/login", (req, res) => {
  const { username, password } = req.body || {};

  if (
    username !== process.env.ADMIN_USERNAME ||
    !process.env.ADMIN_PASSWORD ||
    !password ||
    !crypto.timingSafeEqual(
      Buffer.from(String(password)),
      Buffer.from(process.env.ADMIN_PASSWORD)
    )
  ) {
    return res.status(401).json({ error: "Invalid login" });
  }

  const token = crypto.randomBytes(32).toString("hex");
  sessions.add(token);

  res.json({ success: true, token });
});

app.get("/api/status", (req, res) => {
  res.json({ name: "DEBA X OFC PROXY PANEL", status: "Online" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Panel running on " + PORT));
