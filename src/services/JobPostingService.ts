import { db } from '../db/index.js';
import { JobPosting, CreateJobPostingInput, UpdateJobPostingInput, JobStatus } from '../entities/JobPosting.js';

export class JobPostingService {
  create(input: CreateJobPostingInput): JobPosting {
    const stmt = db.prepare(`
      INSERT INTO job_postings (title, company_id, status, url, salary, location, notes)
      VALUES (@title, @company_id, @status, @url, @salary, @location, @notes)
    `);
    const result = stmt.run({
      title: input.title,
      company_id: input.company_id,
      status: input.status || 'NOT_APPLIED',
      url: input.url || null,
      salary: input.salary || null,
      location: input.location || null,
      notes: input.notes || null,
    });
    return this.getById(result.lastInsertRowid as number)!;
  }

  getById(id: number): JobPosting | undefined {
    const stmt = db.prepare('SELECT * FROM job_postings WHERE id = ?');
    return stmt.get(id) as JobPosting | undefined;
  }

  getAll(): JobPosting[] {
    const stmt = db.prepare(`
      SELECT jp.*, c.name as company_name
      FROM job_postings jp
      JOIN companies c ON jp.company_id = c.id
      ORDER BY jp.created_at DESC
    `);
    return stmt.all() as JobPosting[];
  }

  getByCompanyId(companyId: number): JobPosting[] {
    const stmt = db.prepare('SELECT * FROM job_postings WHERE company_id = ? ORDER BY created_at DESC');
    return stmt.all(companyId) as JobPosting[];
  }

  update(id: number, input: UpdateJobPostingInput): JobPosting | undefined {
    const fields: string[] = [];
    const values: Record<string, unknown> = { id };

    if (input.title !== undefined) {
      fields.push('title = @title');
      values.title = input.title;
    }
    if (input.company_id !== undefined) {
      fields.push('company_id = @company_id');
      values.company_id = input.company_id;
    }
    if (input.status !== undefined) {
      fields.push('status = @status');
      values.status = input.status;
    }
    if (input.url !== undefined) {
      fields.push('url = @url');
      values.url = input.url;
    }
    if (input.salary !== undefined) {
      fields.push('salary = @salary');
      values.salary = input.salary;
    }
    if (input.location !== undefined) {
      fields.push('location = @location');
      values.location = input.location;
    }
    if (input.notes !== undefined) {
      fields.push('notes = @notes');
      values.notes = input.notes;
    }

    if (fields.length === 0) {
      return this.getById(id);
    }

    fields.push('updated_at = CURRENT_TIMESTAMP');
    const stmt = db.prepare(`UPDATE job_postings SET ${fields.join(', ')} WHERE id = @id`);
    stmt.run(values);
    return this.getById(id);
  }

  updateStatus(id: number, status: JobStatus): JobPosting | undefined {
    return this.update(id, { status });
  }

  delete(id: number): boolean {
    const stmt = db.prepare('DELETE FROM job_postings WHERE id = ?');
    const result = stmt.run(id);
    return result.changes > 0;
  }
}

export const jobPostingService = new JobPostingService();