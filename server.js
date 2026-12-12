
const express = require("express");
const app = express();

app.use(express.json());
app.use(express.static("public"));

const ADMIN_USERNAME = "DEBAADMIN";
const ADMIN_PASSWORD = "DEBAADMIN1";

app.post("/api/admin/login", (req, res) => {
  const { username, password } = req.body || {};

  if (
    username === ADMIN_USERNAME &&
    password === ADMIN_PASSWORD
  ) {
    return res.json({ success: true });
  }

  res.status(401).json({ error: "Invalid login" });
});

app.get("/api/status", (req, res) => {
  res.json({ status: "Online" });
});

app.listen(process.env.PORT || 3000);
"pg": "^8.13.1"
"dependencies": {
  "express": "^4.21.2",
  "pg": "^8.13.1"
}
