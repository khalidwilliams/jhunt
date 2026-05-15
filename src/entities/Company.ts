export interface Company {
  id?: number;
  name: string;
  website?: string;
  notes?: string;
  created_at?: string;
  updated_at?: string;
}

export interface CreateCompanyInput {
  name: string;
  website?: string;
  notes?: string;
}

export interface UpdateCompanyInput {
  name?: string;
  website?: string;
  notes?: string;
}

