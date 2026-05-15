import { companyService, jobPostingService, contactService, taskService } from '../services/index.ts';

export async function listCommand(args: string[]): Promise<void> {
  const [entity, ...filters] = args;

  switch (entity) {
    case 'companies':
    case 'company':
      listCompanies();
      break;
    case 'jobs':
    case 'job':
      listJobs(filters);
      break;
    case 'contacts':
    case 'contact':
      listContacts(filters);
      break;
    case 'tasks':
    case 'task':
      listTasks(filters);
      break;
    default:
      console.log(`Unknown entity: ${entity}`);
      console.log('Valid entities: company, job, contact, task');
  }
}

function listCompanies(): void {
  const companies = companyService.getAll();
  if (companies.length === 0) {
    console.log('No companies found');
    return;
  }
  console.log('Companies:');
  for (const company of companies) {
    console.log(`  [${company.id}] ${company.name}${company.website ? ` (${company.website})` : ''}`);
  }
}

function listJobs(filters: string[]): void {
  let jobs = jobPostingService.getAll() as (typeof jobs[0] & { company_name?: string })[];

  for (let i = 0; i < filters.length; i++) {
    if (filters[i] === '--status' && filters[i + 1]) {
      jobs = jobs.filter(j => j.status === filters[i + 1]);
      i++;
    } else if (filters[i] === '--company-id' && filters[i + 1]) {
      const companyId = parseInt(filters[i + 1], 10);
      jobs = jobs.filter(j => j.company_id === companyId);
      i++;
    }
  }

  if (jobs.length === 0) {
    console.log('No jobs found');
    return;
  }
  console.log('Jobs:');
  for (const job of jobs) {
    console.log(`  [${job.id}] ${job.title} at ${job.company_name} - ${job.status}`);
  }
}

function listContacts(filters: string[]): void {
  let contacts = contactService.getAll() as (typeof contacts[0] & { company_name?: string })[];

  for (let i = 0; i < filters.length; i++) {
    if (filters[i] === '--company-id' && filters[i + 1]) {
      const companyId = parseInt(filters[i + 1], 10);
      contacts = contacts.filter(c => c.company_id === companyId);
      i++;
    }
  }

  if (contacts.length === 0) {
    console.log('No contacts found');
    return;
  }
  console.log('Contacts:');
  for (const contact of contacts) {
    console.log(`  [${contact.id}] ${contact.name}${contact.company_name ? ` at ${contact.company_name}` : ''}`);
  }
}

function listTasks(filters: string[]): void {
  let tasks = taskService.getAll();

  for (let i = 0; i < filters.length; i++) {
    if (filters[i] === '--type' && filters[i + 1]) {
      tasks = tasks.filter(t => t.type === filters[i + 1]);
      i++;
    } else if (filters[i] === '--status' && filters[i + 1]) {
      tasks = tasks.filter(t => t.status === filters[i + 1]);
      i++;
    }
  }

  if (tasks.length === 0) {
    console.log('No tasks found');
    return;
  }
  console.log('Tasks:');
  for (const task of tasks) {
    console.log(`  [${task.id}] ${task.name} (${task.type}) - ${task.status}`);
  }
}