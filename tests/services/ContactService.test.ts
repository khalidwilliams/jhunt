import { describe, it, expect, beforeEach } from 'vitest';
import { contactService } from '../../src/services/ContactService.js';
import { companyService } from '../../src/services/CompanyService.js';
import { jobPostingService } from '../../src/services/JobPostingService.js';
import { clearTables } from '../db/testUtils.js';
import { testDb } from '../setup.js';

describe('ContactService', () => {
  beforeEach(() => {
    clearTables(testDb);
  });

  describe('create', () => {
    it('should create a contact with required fields only', () => {
      const contact = contactService.create({ name: 'John Doe' });

      expect(contact).toBeDefined();
      expect(contact.id).toBeDefined();
      expect(contact.name).toBe('John Doe');
      expect(contact.company_id).toBeNull();
      expect(contact.email).toBeNull();
      expect(contact.phone).toBeNull();
      expect(contact.linkedin).toBeNull();
      expect(contact.notes).toBeNull();
      expect(contact.created_at).toBeDefined();
    });

    it('should create a contact with all optional fields', () => {
      const company = companyService.create({ name: 'Acme Corp' });
      const job = jobPostingService.create({
        title: 'Software Engineer',
        company_id: company.id!,
        status: 'NOT_APPLIED',
      });

      const contact = contactService.create({
        name: 'Jane Smith',
        company_id: company.id,
        job_id: job.id,
        email: 'jane@example.com',
        phone: '555-1234',
        linkedin: 'https://linkedin.com/in/janesmith',
        notes: 'Met at conference',
      });

      expect(contact.name).toBe('Jane Smith');
      expect(contact.company_id).toBe(company.id);
      expect(contact.job_id).toBe(job.id);
      expect(contact.email).toBe('jane@example.com');
      expect(contact.phone).toBe('555-1234');
      expect(contact.linkedin).toBe('https://linkedin.com/in/janesmith');
      expect(contact.notes).toBe('Met at conference');
    });
  });

  describe('getById', () => {
    it('should retrieve an existing contact', () => {
      const created = contactService.create({ name: 'Test Contact' });
      const retrieved = contactService.getById(created.id!);

      expect(retrieved).toBeDefined();
      expect(retrieved?.name).toBe('Test Contact');
      expect(retrieved?.id).toBe(created.id);
    });

    it('should return undefined for non-existent ID', () => {
      const result = contactService.getById(9999);
      expect(result).toBeUndefined();
    });
  });

  describe('getAll', () => {
    it('should retrieve all contacts ordered by created_at DESC', () => {
      const c1 = contactService.create({ name: 'First Contact' });
      const c2 = contactService.create({ name: 'Second Contact' });
      const c3 = contactService.create({ name: 'Third Contact' });

      const contacts = contactService.getAll();

      expect(contacts).toHaveLength(3);
      expect(new Date(contacts[0].created_at!).getTime()).toBeGreaterThanOrEqual(new Date(contacts[1].created_at!).getTime());
      expect(new Date(contacts[1].created_at!).getTime()).toBeGreaterThanOrEqual(new Date(contacts[2].created_at!).getTime());
    });

    it('should include company_name from LEFT JOIN', () => {
      const company = companyService.create({ name: 'Tech Corp' });
      contactService.create({ name: 'Contact With Company', company_id: company.id });
      contactService.create({ name: 'Contact Without Company' });

      const contacts = contactService.getAll();

      const withCompany = contacts.find(c => c.name === 'Contact With Company');
      const withoutCompany = contacts.find(c => c.name === 'Contact Without Company');

      expect(withCompany?.company_name).toBe('Tech Corp');
      expect(withoutCompany?.company_name).toBeNull();
    });
  });

  describe('getByCompanyId', () => {
    it('should filter contacts by company ID', () => {
      const company1 = companyService.create({ name: 'Company A' });
      const company2 = companyService.create({ name: 'Company B' });

      contactService.create({ name: 'Contact A1', company_id: company1.id });
      contactService.create({ name: 'Contact A2', company_id: company1.id });
      contactService.create({ name: 'Contact B1', company_id: company2.id });

      const contacts = contactService.getByCompanyId(company1.id);

      expect(contacts).toHaveLength(2);
      expect(contacts.every(c => c.company_id === company1.id)).toBe(true);
    });

    it('should return empty array for company with no contacts', () => {
      const company = companyService.create({ name: 'Empty Company' });

      const contacts = contactService.getByCompanyId(company.id!);

      expect(contacts).toHaveLength(0);
    });
  });

  describe('update', () => {
    it('should update multiple fields', () => {
      const created = contactService.create({ name: 'Original Name', email: 'old@email.com' });

      const updated = contactService.update(created.id!, {
        name: 'Updated Name',
        email: 'new@email.com',
        phone: '555-5678',
      });

      expect(updated?.name).toBe('Updated Name');
      expect(updated?.email).toBe('new@email.com');
      expect(updated?.phone).toBe('555-5678');
    });

    it('should update a single field (partial update)', () => {
      const created = contactService.create({ name: 'Original', email: 'original@email.com' });

      const updated = contactService.update(created.id!, { name: 'New Name' });

      expect(updated?.name).toBe('New Name');
      expect(updated?.email).toBe('original@email.com');
    });

    it('should update company_id', () => {
      const company1 = companyService.create({ name: 'Company One' });
      const company2 = companyService.create({ name: 'Company Two' });

      const created = contactService.create({ name: 'Test Contact', company_id: company1.id });
      const updated = contactService.update(created.id!, { company_id: company2.id });

      expect(updated?.company_id).toBe(company2.id);
    });

    it('should return existing data if no fields provided', () => {
      const created = contactService.create({ name: 'Test Contact' });

      const updated = contactService.update(created.id!, {});

      expect(updated?.name).toBe('Test Contact');
      expect(updated?.id).toBe(created.id);
    });
  });

  describe('delete', () => {
    it('should delete an existing contact', () => {
      const created = contactService.create({ name: 'To Delete' });
      const deleted = contactService.delete(created.id!);

      expect(deleted).toBe(true);
      expect(contactService.getById(created.id!)).toBeUndefined();
    });

    it('should return false for non-existent ID', () => {
      const result = contactService.delete(9999);
      expect(result).toBe(false);
    });
  });
});