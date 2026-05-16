import { describe, it, expect, beforeEach } from 'vitest';
import { taskService } from '../../src/services/TaskService.js';
import { companyService } from '../../src/services/CompanyService.js';
import { jobPostingService } from '../../src/services/JobPostingService.js';
import { contactService } from '../../src/services/ContactService.js';
import { clearTables } from '../db/testUtils.js';
import { testDb } from '../setup.js';

describe('TaskService', () => {
  let companyId: number;
  let jobPostingId: number;
  let contactId: number;

  beforeEach(() => {
    clearTables(testDb);
    const company = companyService.create({ name: 'Acme Corp' });
    companyId = company.id!;
    const job = jobPostingService.create({ title: 'Software Engineer', company_id: companyId });
    jobPostingId = job.id!;
    const contact = contactService.create({ name: 'John Doe', company_id: companyId });
    contactId = contact.id!;
  });

  describe('create', () => {
    it('should create a new task of type APPLICATION', () => {
      const input = {
        name: 'Apply to job',
        type: 'APPLICATION',
        job_posting_id: jobPostingId,
      };
      const task = taskService.create(input);

      expect(task).toBeDefined();
      expect(task.id).toBeDefined();
      expect(task.name).toBe('Apply to job');
      expect(task.type).toBe('APPLICATION');
      expect(task.status).toBe('NOT_STARTED');
      expect(task.job_posting_id).toBe(jobPostingId);
    });

    it('should create a new task of type INTERVIEW', () => {
      const input = {
        name: 'Technical interview',
        type: 'INTERVIEW',
        contact_id: contactId,
        interview_date: '2025-06-01 14:00:00',
      };
      const task = taskService.create(input);

      expect(task.type).toBe('INTERVIEW');
      expect(task.contact_id).toBe(contactId);
      expect(task.interview_date).toBe('2025-06-01 14:00:00');
    });

    it('should create a new task of type NETWORKING', () => {
      const input = {
        name: 'Coffee chat',
        type: 'NETWORKING',
        contact_id: contactId,
      };
      const task = taskService.create(input);

      expect(task.type).toBe('NETWORKING');
      expect(task.contact_id).toBe(contactId);
    });

    it('should create a task with custom status', () => {
      const input = {
        name: 'Urgent task',
        type: 'APPLICATION',
        status: 'IN_PROGRESS',
        job_posting_id: jobPostingId,
      };
      const task = taskService.create(input);

      expect(task.status).toBe('IN_PROGRESS');
    });

    it('should create a task with due_date', () => {
      const input = {
        name: 'Task with deadline',
        type: 'APPLICATION',
        due_date: '2025-06-15',
        job_posting_id: jobPostingId,
      };
      const task = taskService.create(input);

      expect(task.due_date).toBe('2025-06-15');
    });
  });

  describe('getById', () => {
    it('should retrieve a task by id', () => {
      const created = taskService.create({ name: 'Test Task', type: 'APPLICATION', job_posting_id: jobPostingId });
      const retrieved = taskService.getById(created.id!);

      expect(retrieved).toBeDefined();
      expect(retrieved?.name).toBe('Test Task');
    });

    it('should return undefined for non-existent id', () => {
      const result = taskService.getById(9999);
      expect(result).toBeUndefined();
    });
  });

  describe('getAll', () => {
    it('should retrieve all tasks', () => {
      taskService.create({ name: 'Task A', type: 'APPLICATION', job_posting_id: jobPostingId });
      taskService.create({ name: 'Task B', type: 'INTERVIEW', contact_id: contactId });

      const tasks = taskService.getAll();

      expect(tasks).toHaveLength(2);
    });
  });

  describe('getByType', () => {
    it('should retrieve tasks by type', () => {
      taskService.create({ name: 'App Task 1', type: 'APPLICATION', job_posting_id: jobPostingId });
      taskService.create({ name: 'App Task 2', type: 'APPLICATION', job_posting_id: jobPostingId });
      taskService.create({ name: 'Interview Task', type: 'INTERVIEW', contact_id: contactId });

      const applications = taskService.getByType('APPLICATION');
      const interviews = taskService.getByType('INTERVIEW');

      expect(applications).toHaveLength(2);
      expect(interviews).toHaveLength(1);
    });
  });

  describe('getByStatus', () => {
    it('should retrieve tasks by status', () => {
      taskService.create({ name: 'Not Started', type: 'APPLICATION', status: 'NOT_STARTED', job_posting_id: jobPostingId });
      taskService.create({ name: 'In Progress 1', type: 'APPLICATION', status: 'IN_PROGRESS', job_posting_id: jobPostingId });
      taskService.create({ name: 'In Progress 2', type: 'APPLICATION', status: 'IN_PROGRESS', job_posting_id: jobPostingId });
      taskService.create({ name: 'Completed', type: 'APPLICATION', status: 'COMPLETED', job_posting_id: jobPostingId });

      const notStarted = taskService.getByStatus('NOT_STARTED');
      const inProgress = taskService.getByStatus('IN_PROGRESS');
      const completed = taskService.getByStatus('COMPLETED');

      expect(notStarted).toHaveLength(1);
      expect(inProgress).toHaveLength(2);
      expect(completed).toHaveLength(1);
    });
  });

  describe('update', () => {
    it('should update a task', () => {
      const created = taskService.create({ name: 'Original Name', type: 'APPLICATION', job_posting_id: jobPostingId });
      const updated = taskService.update(created.id!, { name: 'Updated Name', status: 'IN_PROGRESS' });

      expect(updated?.name).toBe('Updated Name');
      expect(updated?.status).toBe('IN_PROGRESS');
    });

    it('should update only specific fields', () => {
      const created = taskService.create({ name: 'Original', type: 'APPLICATION', status: 'NOT_STARTED', job_posting_id: jobPostingId });
      const updated = taskService.update(created.id!, { due_date: '2025-07-01' });

      expect(updated?.name).toBe('Original');
      expect(updated?.status).toBe('NOT_STARTED');
      expect(updated?.due_date).toBe('2025-07-01');
    });
  });

  describe('updateStatus', () => {
    it('should update status using updateStatus method', () => {
      const created = taskService.create({ name: 'Task', type: 'APPLICATION', job_posting_id: jobPostingId });
      const updated = taskService.updateStatus(created.id!, 'COMPLETED');

      expect(updated?.status).toBe('COMPLETED');
    });
  });

  describe('delete', () => {
    it('should delete a task', () => {
      const created = taskService.create({ name: 'ToDelete', type: 'APPLICATION', job_posting_id: jobPostingId });
      const deleted = taskService.delete(created.id!);

      expect(deleted).toBe(true);
      expect(taskService.getById(created.id!)).toBeUndefined();
    });

    it('should return false when deleting non-existent task', () => {
      const result = taskService.delete(9999);
      expect(result).toBe(false);
    });
  });
});