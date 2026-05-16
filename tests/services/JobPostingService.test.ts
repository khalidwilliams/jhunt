import { describe, it, expect, beforeEach } from 'vitest';
import { jobPostingService } from '../../src/services/JobPostingService.js';
import { companyService } from '../../src/services/CompanyService.js';
import { clearTables } from '../db/testUtils.js';
import { testDb } from '../setup.js';

describe('JobPostingService', () => {
  let companyId: number;

  beforeEach(() => {
    clearTables(testDb);
    const company = companyService.create({ name: 'Acme Corp' });
    companyId = company.id!;
  });

  describe('create', () => {
    it('should create a new job posting', () => {
      const input = {
        title: 'Software Engineer',
        company_id: companyId,
        status: 'APPLIED',
        url: 'https://acme.com/jobs/1',
        salary: '$100k - $120k',
        location: 'San Francisco, CA',
      };
      const job = jobPostingService.create(input);

      expect(job).toBeDefined();
      expect(job.id).toBeDefined();
      expect(job.title).toBe('Software Engineer');
      expect(job.company_id).toBe(companyId);
      expect(job.status).toBe('APPLIED');
      expect(job.url).toBe('https://acme.com/jobs/1');
      expect(job.salary).toBe('$100k - $120k');
      expect(job.location).toBe('San Francisco, CA');
    });

    it('should create a job posting with default status NOT_APPLIED', () => {
      const input = { title: 'Developer', company_id: companyId };
      const job = jobPostingService.create(input);

      expect(job.status).toBe('NOT_APPLIED');
    });
  });

  describe('getById', () => {
    it('should retrieve a job posting by id', () => {
      const created = jobPostingService.create({ title: 'Test Job', company_id: companyId });
      const retrieved = jobPostingService.getById(created.id!);

      expect(retrieved).toBeDefined();
      expect(retrieved?.title).toBe('Test Job');
    });

    it('should return undefined for non-existent id', () => {
      const result = jobPostingService.getById(9999);
      expect(result).toBeUndefined();
    });
  });

  describe('getAll', () => {
    it('should retrieve all job postings', () => {
      jobPostingService.create({ title: 'Job A', company_id: companyId });
      jobPostingService.create({ title: 'Job B', company_id: companyId });

      const jobs = jobPostingService.getAll();

      expect(jobs).toHaveLength(2);
    });
  });

  describe('getByCompanyId', () => {
    it('should retrieve job postings by company id', () => {
      const company2 = companyService.create({ name: 'Company 2' });
      jobPostingService.create({ title: 'Job 1', company_id: companyId });
      jobPostingService.create({ title: 'Job 2', company_id: companyId });
      jobPostingService.create({ title: 'Job 3', company_id: company2.id! });

      const jobs = jobPostingService.getByCompanyId(companyId);

      expect(jobs).toHaveLength(2);
    });
  });

  describe('update', () => {
    it('should update a job posting', () => {
      const created = jobPostingService.create({ title: 'Original Title', company_id: companyId });
      const updated = jobPostingService.update(created.id!, { title: 'Updated Title', status: 'INTERVIEWING' });

      expect(updated?.title).toBe('Updated Title');
      expect(updated?.status).toBe('INTERVIEWING');
    });

    it('should update only specific fields', () => {
      const created = jobPostingService.create({ title: 'Original', company_id: companyId, status: 'NOT_APPLIED' });
      const updated = jobPostingService.update(created.id!, { location: 'Remote' });

      expect(updated?.title).toBe('Original');
      expect(updated?.location).toBe('Remote');
      expect(updated?.status).toBe('NOT_APPLIED');
    });
  });

  describe('updateStatus', () => {
    it('should update status using updateStatus method', () => {
      const created = jobPostingService.create({ title: 'Job', company_id: companyId });
      const updated = jobPostingService.updateStatus(created.id!, 'REJECTED');

      expect(updated?.status).toBe('REJECTED');
    });
  });

  describe('delete', () => {
    it('should delete a job posting', () => {
      const created = jobPostingService.create({ title: 'ToDelete', company_id: companyId });
      const deleted = jobPostingService.delete(created.id!);

      expect(deleted).toBe(true);
      expect(jobPostingService.getById(created.id!)).toBeUndefined();
    });

    it('should return false when deleting non-existent job posting', () => {
      const result = jobPostingService.delete(9999);
      expect(result).toBe(false);
    });
  });
});