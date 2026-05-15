import { db } from "../db/index.ts";
import {
  Company,
  CreateCompanyInput,
  UpdateCompanyInput,
} from "../entities/Company.ts";

export class CompanyService {
  create(input: CreateCompanyInput): Company {
    const stmt = db.prepare(`
      INSERT INTO companies (name, website, notes)
      VALUES (@name, @website, @notes)
    `);
    const result = stmt.run({
      name: input.name,
      website: input.website || null,
      notes: input.notes || null,
    });
    return this.getById(result.lastInsertRowid as number)!;
  }

  getById(id: number): Company | undefined {
    const stmt = db.prepare("SELECT * FROM companies WHERE id = ?");
    return stmt.get(id) as Company | undefined;
  }

  getAll(): Company[] {
    const stmt = db.prepare("SELECT * FROM companies ORDER BY created_at DESC");
    return stmt.all() as Company[];
  }

  update(id: number, input: UpdateCompanyInput): Company | undefined {
    const fields: string[] = [];
    const values: Record<string, unknown> = { id };

    if (input.name !== undefined) {
      fields.push("name = @name");
      values.name = input.name;
    }
    if (input.website !== undefined) {
      fields.push("website = @website");
      values.website = input.website;
    }
    if (input.notes !== undefined) {
      fields.push("notes = @notes");
      values.notes = input.notes;
    }

    if (fields.length === 0) {
      return this.getById(id);
    }

    fields.push("updated_at = CURRENT_TIMESTAMP");
    const stmt = db.prepare(
      `UPDATE companies SET ${fields.join(", ")} WHERE id = @id`,
    );
    stmt.run(values);
    return this.getById(id);
  }

  delete(id: number): boolean {
    const stmt = db.prepare("DELETE FROM companies WHERE id = ?");
    const result = stmt.run(id);
    return result.changes > 0;
  }
}

export const companyService = new CompanyService();

