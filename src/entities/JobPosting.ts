export type JobStatus = 'NOT_APPLIED' | 'APPLIED' | 'INTERVIEWING' | 'REJECTED' | 'ACCEPTED';

export interface JobPosting {
  id?: number;
  title: string;
  company_id: number;
  status: JobStatus;
  url?: string;
  salary?: string;
  location?: string;
  notes?: string;
  created_at?: string;
  updated_at?: string;
}

export interface CreateJobPostingInput {
  title: string;
  company_id: number;
  status?: JobStatus;
  url?: string;
  salary?: string;
  location?: string;
  notes?: string;
}

export interface UpdateJobPostingInput {
  title?: string;
  company_id?: number;
  status?: JobStatus;
  url?: string;
  salary?: string;
  location?: string;
  notes?: string;
}