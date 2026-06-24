const express = require("express");
const mysql = require("mysql2");
const path = require("path");

const app = express();
app.use(express.json());
app.use(express.static("public"));

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME
});

// GET
app.get("/users", (req, res) => {
  db.query("SELECT * FROM users", (err, result) => {
    if (err) return res.json(err);
    res.json(result);
  });
});

// INSERT
app.post("/users", (req, res) => {
  db.query("INSERT INTO users SET ?", req.body, (err) => {
    if (err) return res.json(err);
    res.json({ message: "Inserted" });
  });
});

// UPDATE
app.put("/users/:id", (req, res) => {
  db.query(
    "UPDATE users SET ? WHERE id=?",
    [req.body, req.params.id],
    (err) => {
      if (err) return res.json(err);
      res.json({ message: "Updated" });
    }
  );
});

// DELETE
app.delete("/users/:id", (req, res) => {
  db.query("DELETE FROM users WHERE id=?", req.params.id, (err) => {
    if (err) return res.json(err);
    res.json({ message: "Deleted" });
  });
});

app.listen(3000, () => console.log("App running"));