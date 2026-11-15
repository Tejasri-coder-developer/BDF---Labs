const sqlite3 = require("sqlite3").verbose();
const path = require("path");
const fs = require("fs");

const databasePath = path.join(__dirname, "tooltown.db");
const db = new sqlite3.Database(databasePath);

const run = (sql, params = []) => new Promise((resolve, reject) => {
  db.run(sql, params, function (error) {
    if (error) reject(error);
    else resolve({ lastID: this.lastID, changes: this.changes });
  });
});

const get = (sql, params = []) => new Promise((resolve, reject) => {
  db.get(sql, params, (error, row) => error ? reject(error) : resolve(row));
});

const all = (sql, params = []) => new Promise((resolve, reject) => {
  db.all(sql, params, (error, rows) => error ? reject(error) : resolve(rows));
});

const initializeDatabase = async () => {
  const schema = fs.readFileSync(path.join(__dirname, "schema.sql"), "utf8");
  await new Promise((resolve, reject) => {
    db.exec(schema, error => error ? reject(error) : resolve());
  });

  const makerCount = await get("SELECT COUNT(*) AS count FROM makers");
  if (makerCount.count === 0) {
    await run("INSERT INTO makers (name, email) VALUES (?, ?)", ["Aarav Kumar", "aarav@example.com"]);
    await run("INSERT INTO makers (name, email) VALUES (?, ?)", ["Diya Sharma", "diya@example.com"]);
    await run("INSERT INTO makers (name, email) VALUES (?, ?)", ["Ishaan Rao", "ishaan@example.com"]);
  }

  const toolCount = await get("SELECT COUNT(*) AS count FROM tools");
  if (toolCount.count === 0) {
    await run("INSERT INTO tools (name, kind, description) VALUES (?, ?, ?)", ["Cordless Drill", "drill", "Rechargeable hand drill"]);
    await run("INSERT INTO tools (name, kind, description) VALUES (?, ?, ?)", ["Wood Saw", "saw", "Hand saw for woodworking"]);
    await run("INSERT INTO tools (name, kind, description) VALUES (?, ?, ?)", ["Soldering Iron", "electronics", "Temperature controlled soldering iron"]);
    await run("INSERT INTO tools (name, kind, description) VALUES (?, ?, ?)", ["Adjustable Wrench", "wrench", "Adjustable spanner"]);
  }
};

module.exports = { db, run, get, all, initializeDatabase };