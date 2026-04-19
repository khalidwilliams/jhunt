import { db } from '../db/index.js';
import { Task, CreateTaskInput, UpdateTaskInput, TaskStatus } from '../entities/Task.js';

export class TaskService {
  create(input: CreateTaskInput): Task {
    const stmt = db.prepare(`
      INSERT INTO tasks (name, type, status, due_date, notes, job_posting_id, contact_id, interview_date)
      VALUES (@name, @type, @status, @due_date, @notes, @job_posting_id, @contact_id, @interview_date)
    `);
    const result = stmt.run({
      name: input.name,
      type: input.type,
      status: input.status || 'NOT_STARTED',
      due_date: input.due_date || null,
      notes: input.notes || null,
      job_posting_id: input.job_posting_id || null,
      contact_id: input.contact_id || null,
      interview_date: input.interview_date || null,
    });
    return this.getById(result.lastInsertRowid as number)!;
  }

  getById(id: number): Task | undefined {
    const stmt = db.prepare('SELECT * FROM tasks WHERE id = ?');
    return stmt.get(id) as Task | undefined;
  }

  getAll(): Task[] {
    const stmt = db.prepare('SELECT * FROM tasks ORDER BY created_at DESC');
    return stmt.all() as Task[];
  }

  getByType(type: string): Task[] {
    const stmt = db.prepare('SELECT * FROM tasks WHERE type = ? ORDER BY created_at DESC');
    return stmt.all(type) as Task[];
  }

  getByStatus(status: TaskStatus): Task[] {
    const stmt = db.prepare('SELECT * FROM tasks WHERE status = ? ORDER BY created_at DESC');
    return stmt.all(status) as Task[];
  }

  update(id: number, input: UpdateTaskInput): Task | undefined {
    const fields: string[] = [];
    const values: Record<string, unknown> = { id };

    if (input.name !== undefined) {
      fields.push('name = @name');
      values.name = input.name;
    }
    if (input.type !== undefined) {
      fields.push('type = @type');
      values.type = input.type;
    }
    if (input.status !== undefined) {
      fields.push('status = @status');
      values.status = input.status;
    }
    if (input.due_date !== undefined) {
      fields.push('due_date = @due_date');
      values.due_date = input.due_date;
    }
    if (input.notes !== undefined) {
      fields.push('notes = @notes');
      values.notes = input.notes;
    }
    if (input.job_posting_id !== undefined) {
      fields.push('job_posting_id = @job_posting_id');
      values.job_posting_id = input.job_posting_id;
    }
    if (input.contact_id !== undefined) {
      fields.push('contact_id = @contact_id');
      values.contact_id = input.contact_id;
    }
    if (input.interview_date !== undefined) {
      fields.push('interview_date = @interview_date');
      values.interview_date = input.interview_date;
    }

    if (fields.length === 0) {
      return this.getById(id);
    }

    fields.push('updated_at = CURRENT_TIMESTAMP');
    const stmt = db.prepare(`UPDATE tasks SET ${fields.join(', ')} WHERE id = @id`);
    stmt.run(values);
    return this.getById(id);
  }

  updateStatus(id: number, status: TaskStatus): Task | undefined {
    return this.update(id, { status });
  }

  delete(id: number): boolean {
    const stmt = db.prepare('DELETE FROM tasks WHERE id = ?');
    const result = stmt.run(id);
    return result.changes > 0;
  }
}

export const taskService = new TaskService();