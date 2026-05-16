import { db } from '../db/index.ts';
import { Contact, CreateContactInput, UpdateContactInput } from '../entities/Contact.ts';

export class ContactService {
  create(input: CreateContactInput): Contact {
    const stmt = db.prepare(`
      INSERT INTO contacts (name, company_id, job_id, email, phone, linkedin, notes)
      VALUES (@name, @company_id, @job_id, @email, @phone, @linkedin, @notes)
    `);
    const result = stmt.run({
      name: input.name,
      company_id: input.company_id || null,
      job_id: input.job_id || null,
      email: input.email || null,
      phone: input.phone || null,
      linkedin: input.linkedin || null,
      notes: input.notes || null,
    });
    return this.getById(result.lastInsertRowid as number)!;
  }

  getById(id: number): Contact | undefined {
    const stmt = db.prepare('SELECT * FROM contacts WHERE id = ?');
    return stmt.get(id) as Contact | undefined;
  }

  getAll(): Contact[] {
    const stmt = db.prepare(`
      SELECT c.*, co.name as company_name, j.title as job_title
      FROM contacts c
      LEFT JOIN companies co ON c.company_id = co.id
      LEFT JOIN job_postings j ON c.job_id = j.id
      ORDER BY c.created_at DESC
    `);
    return stmt.all() as Contact[];
  }

  getByCompanyId(companyId: number): Contact[] {
    const stmt = db.prepare('SELECT * FROM contacts WHERE company_id = ? ORDER BY created_at DESC');
    return stmt.all(companyId) as Contact[];
  }

  update(id: number, input: UpdateContactInput): Contact | undefined {
    const fields: string[] = [];
    const values: Record<string, unknown> = { id };

    if (input.name !== undefined) {
      fields.push('name = @name');
      values.name = input.name;
    }
    if (input.company_id !== undefined) {
      fields.push('company_id = @company_id');
      values.company_id = input.company_id;
    }
    if (input.job_id !== undefined) {
      fields.push('job_id = @job_id');
      values.job_id = input.job_id;
    }
    if (input.email !== undefined) {
      fields.push('email = @email');
      values.email = input.email;
    }
    if (input.phone !== undefined) {
      fields.push('phone = @phone');
      values.phone = input.phone;
    }
    if (input.linkedin !== undefined) {
      fields.push('linkedin = @linkedin');
      values.linkedin = input.linkedin;
    }
    if (input.notes !== undefined) {
      fields.push('notes = @notes');
      values.notes = input.notes;
    }

    if (fields.length === 0) {
      return this.getById(id);
    }

    fields.push('updated_at = CURRENT_TIMESTAMP');
    const stmt = db.prepare(`UPDATE contacts SET ${fields.join(', ')} WHERE id = @id`);
    stmt.run(values);
    return this.getById(id);
  }

  delete(id: number): boolean {
    const stmt = db.prepare('DELETE FROM contacts WHERE id = ?');
    const result = stmt.run(id);
    return result.changes > 0;
  }
}

export const contactService = new ContactService();