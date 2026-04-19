import { describe, it, expect, beforeEach } from 'vitest';
import { companyService } from '../../src/services/CompanyService.js';
import { clearTables } from '../db/testUtils.js';
import { testDb } from '../setup.js';

describe('CompanyService', () => {
  beforeEach(() => {
    clearTables(testDb);
  });

  it('should create a new company', () => {
    const input = { name: 'Acme Corp', website: 'https://acme.com' };
    const company = companyService.create(input);

    expect(company).toBeDefined();
    expect(company.id).toBeDefined();
    expect(company.name).toBe('Acme Corp');
    expect(company.website).toBe('https://acme.com');
  });

  it('should retrieve a company by id', () => {
    const created = companyService.create({ name: 'TestCo' });
    const retrieved = companyService.getById(created.id!);

    expect(retrieved).toBeDefined();
    expect(retrieved?.name).toBe('TestCo');
  });

  it('should return undefined for non-existent id', () => {
    const result = companyService.getById(9999);
    expect(result).toBeUndefined();
  });

  it('should retrieve all companies', () => {
    companyService.create({ name: 'Company A' });
    companyService.create({ name: 'Company B' });

    const companies = companyService.getAll();

    expect(companies).toHaveLength(2);
  });

  it('should update a company', () => {
    const created = companyService.create({ name: 'Original Name' });
    const updated = companyService.update(created.id!, { name: 'New Name' });

    expect(updated?.name).toBe('New Name');
  });

  it('should delete a company', () => {
    const created = companyService.create({ name: 'ToDelete' });
    const deleted = companyService.delete(created.id!);

    expect(deleted).toBe(true);
    expect(companyService.getById(created.id!)).toBeUndefined();
  });

  it('should return false when deleting non-existent company', () => {
    const result = companyService.delete(9999);
    expect(result).toBe(false);
  });
});