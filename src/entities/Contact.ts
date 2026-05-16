export interface Contact {
  id?: number;
  name: string;
  company_id?: number;
  job_id?: number;
  email?: string;
  phone?: string;
  linkedin?: string;
  notes?: string;
  created_at?: string;
  updated_at?: string;
}

export interface CreateContactInput {
  name: string;
  company_id?: number;
  job_id?: number;
  email?: string;
  phone?: string;
  linkedin?: string;
  notes?: string;
}

export interface UpdateContactInput {
  name?: string;
  company_id?: number;
  job_id?: number;
  email?: string;
  phone?: string;
  linkedin?: string;
  notes?: string;
}