export type TaskType = "APPLICATION" | "INTERVIEW" | "NETWORKING" | "RESEARCH";
export type TaskStatus = "NOT_STARTED" | "IN_PROGRESS" | "COMPLETED";

export interface Task {
  id?: number;
  name: string;
  type: TaskType;
  status: TaskStatus;
  due_date?: string;
  notes?: string;
  job_posting_id?: number;
  contact_id?: number;
  interview_date?: string;
  created_at?: string;
  updated_at?: string;
}

export interface CreateTaskInput {
  name: string;
  type: TaskType;
  status?: TaskStatus;
  due_date?: string;
  notes?: string;
  job_posting_id?: number;
  contact_id?: number;
  interview_date?: string;
}

export interface UpdateTaskInput {
  name?: string;
  type?: TaskType;
  status?: TaskStatus;
  due_date?: string;
  notes?: string;
  job_posting_id?: number;
  contact_id?: number;
  interview_date?: string;
}

