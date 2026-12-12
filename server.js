
const express = require("express");
const { Pool } = require("pg");

const app = express();
app.use(express.json());
app.use(express.static("public"));

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DATABASE_URL
    ? { rejectUnauthorized: false }
    : false
});

async function setup() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS proxies (
      id SERIAL PRIMARY KEY,
      address TEXT NOT NULL,
      port INTEGER NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);
}

app.get("/api/proxies", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT id, address, port FROM proxies ORDER BY id DESC"
    );
    res.json(result.rows);
  } catch {
    res.status(500).json({ error: "Database error" });
  }
});

app.listen(process.env.PORT || 3000, async () => {
  try {
    await setup();
    console.log("DEBA X OFC database connected");
  } catch (err) {
    console.error("Database setup failed:", err.message);
  }
});
