const express = require("express");
const { Pool } = require("pg");

const app = express();
app.use(express.json());

// BAD CODE — credentials hardcoded (SonarCloud will flag this as Vulnerability)
const pool = new Pool({
  host: "10.0.1.50",
  database: "shopdb",
  user: "shopapp",
  password: "shoppass123",   // <-- hardcoded password!
  port: 5432,
});

app.get("/api/products", async (req, res) => {
  // BAD CODE — SQL injection risk (SonarCloud will catch this)
  const category = req.query.category;
  const result = await pool.query(
    "SELECT * FROM products WHERE category = '" + category + "'"  // <-- injection!
  );
  res.json(result.rows);
});

app.listen(3000, () => console.log("API running on port 3000"));
