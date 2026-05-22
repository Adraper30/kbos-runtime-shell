const Database = require("better-sqlite3");

const db = new Database("./data/kbos_runtime_shell.sqlite");

db.prepare(`
  UPDATE operator_reviews
  SET review_note = ?
  WHERE id = ?
`).run(
  "TAMPERED_RECORD",
  2
);

console.log("TAMPER_WRITE_COMPLETE");
