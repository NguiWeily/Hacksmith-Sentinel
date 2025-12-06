import Database from "better-sqlite3";
import fs from "fs";

export class EvidenceStore {
  constructor(dbPath = "./sentinel-evidence.sqlite") {
    this.dbPath = dbPath;
    const dir = require('path').dirname(dbPath);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    this.db = new Database(dbPath);
    this.db.prepare(`CREATE TABLE IF NOT EXISTS findings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      file TEXT,
      line INTEGER,
      rule TEXT,
      excerpt TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    )`).run();
  }

  saveFindings(findings) {
    const insert = this.db.prepare("INSERT INTO findings (file,line,rule,excerpt) VALUES (?, ?, ?, ?)");
    const tran = this.db.transaction((items) => {
      items.forEach(f => insert.run(f.file, f.line || 0, f.rule, f.excerpt || ""));
    });
    tran(findings);
  }

  allFindings() {
    return this.db.prepare("SELECT * FROM findings ORDER BY created_at DESC").all();
  }
}
