import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.join(__dirname, '../../data/jhunt.db');
export const db = new Database(dbPath);

db.pragma('journal_mode = WAL');

export function initializeDatabase(): void {
  db.exec(`
    CREATE TABLE IF NOT EXISTS companies (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      website TEXT,
      notes TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS job_postings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      company_id INTEGER NOT NULL,
      status TEXT NOT NULL DEFAULT 'NOT_APPLIED',
      url TEXT,
      salary TEXT,
      location TEXT,
      notes TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (company_id) REFERENCES companies(id)
    );

    CREATE TABLE IF NOT EXISTS contacts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      company_id INTEGER,
      job_id INTEGER,
      email TEXT,
      phone TEXT,
      linkedin TEXT,
      notes TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (company_id) REFERENCES companies(id),
      FOREIGN KEY (job_id) REFERENCES job_postings(id),
      CHECK (company_id IS NOT NULL OR job_id IS NOT NULL)
    );

    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      type TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'NOT_STARTED',
      due_date DATE,
      notes TEXT,
      job_posting_id INTEGER,
      contact_id INTEGER,
      interview_date DATETIME,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (job_posting_id) REFERENCES job_postings(id),
      FOREIGN KEY (contact_id) REFERENCES contacts(id)
    );
  `);

  migrateContactsTable();
}

function migrateContactsTable(): void {
  const tableInfo = db.prepare('PRAGMA table_info(contacts)').all() as { name: string }[];
  const columns = tableInfo.map(c => c.name);

  if (!columns.includes('job_id')) {
    db.exec('ALTER TABLE contacts ADD COLUMN job_id INTEGER REFERENCES job_postings(id)');
  }

  const triggers = db.prepare("SELECT name FROM sqlite_master WHERE type='trigger' AND name='contacts_require_reference'").all();
  if (triggers.length === 0) {
    db.exec(`
      CREATE TRIGGER IF NOT EXISTS contacts_require_reference
      BEFORE INSERT ON contacts
      WHEN NEW.company_id IS NULL AND NEW.job_id IS NULL
      BEGIN
        SELECT RAISE(ABORT, 'Contact must have either company_id or job_id');
      END
    `);
  }

  const updateTriggers = db.prepare("SELECT name FROM sqlite_master WHERE type='trigger' AND name='contacts_update_require_reference'").all();
  if (updateTriggers.length === 0) {
    db.exec(`
      CREATE TRIGGER IF NOT EXISTS contacts_update_require_reference
      BEFORE UPDATE ON contacts
      WHEN NEW.company_id IS NULL AND NEW.job_id IS NULL
      BEGIN
        SELECT RAISE(ABORT, 'Contact must have either company_id or job_id');
      END
    `);
  }
}