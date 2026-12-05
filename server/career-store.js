import { mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';
import { archivedCareerRoles } from '../src/career-archive.js';

const defaultPath = fileURLToPath(new URL('../data/careers.sqlite', import.meta.url));
let listRoles;

export function readCareerRoles() {
  if (!listRoles) {
    const databasePath = resolve(process.env.CAREERS_DB_PATH || defaultPath);
    mkdirSync(dirname(databasePath), { recursive: true });
    const database = new DatabaseSync(databasePath, { timeout: 5000 });

    try {
      database.exec(`
        CREATE TABLE IF NOT EXISTS career_roles (
          slug TEXT PRIMARY KEY NOT NULL,
          title TEXT NOT NULL,
          department TEXT NOT NULL,
          location TEXT NOT NULL,
          type TEXT NOT NULL,
          overview TEXT NOT NULL,
          responsibilities TEXT NOT NULL,
          requirements TEXT NOT NULL,
          display_order INTEGER NOT NULL
        )
      `);
      const insert = database.prepare(`
        INSERT INTO career_roles
          (slug, title, department, location, type, overview, responsibilities, requirements, display_order)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT (slug) DO NOTHING
      `);

      database.exec('BEGIN IMMEDIATE');
      archivedCareerRoles.forEach((role, index) => {
        insert.run(
          role.slug, role.title, role.department, role.location, role.type, role.overview,
          JSON.stringify(role.responsibilities ?? []), JSON.stringify(role.requirements ?? []), index,
        );
      });
      database.exec('COMMIT');
      listRoles = database.prepare(`
        SELECT slug, title, department, location, type, overview, responsibilities, requirements
        FROM career_roles ORDER BY display_order, slug
      `);
    } catch (error) {
      database.close();
      throw error;
    }
  }

  return listRoles.all().map(role => ({
    ...role,
    responsibilities: JSON.parse(role.responsibilities),
    requirements: JSON.parse(role.requirements),
  }));
}
