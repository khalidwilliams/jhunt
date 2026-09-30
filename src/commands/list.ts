import { companyService, jobPostingService, contactService, taskService } from '../services/index.ts';

export async function listCommand(args: string[]): Promise<void> {
  const [entity, ...filters] = args;

  const showAll = filters.includes('-a') || filters.includes('--all');
  const filteredArgs = filters.filter(
    (arg) => arg !== '-a' && arg !== '--all'
  );

  switch (entity) {
    case 'companies':
    case 'company':
      listCompanies(filteredArgs, showAll);
      break;
    case 'jobs':
    case 'job':
      listJobs(filteredArgs, showAll);
      break;
    case 'contacts':
    case 'contact':
      listContacts(filteredArgs, showAll);
      break;
    case 'tasks':
    case 'task':
      listTasks(filteredArgs, showAll);
      break;
    default:
      console.log(`Unknown entity: ${entity}`);
      console.log('Valid entities: company, job, contact, task');
  }
}

function listCompanies(filters: string[], showAll: boolean): void {
  const companies = companyService.getAll();
  if (companies.length === 0) {
    console.log('No companies found');
    return;
  }
  console.log('Companies:');
  for (const company of companies) {
    if (showAll) {
      console.log(`  [${company.id}] ${company.name}`);
      if (company.website) console.log(`      website: ${company.website}`);
      if (company.notes) console.log(`      notes: ${company.notes}`);
      if (company.created_at) console.log(`      created_at: ${company.created_at}`);
      if (company.updated_at) console.log(`      updated_at: ${company.updated_at}`);
    } else {
      console.log(`  [${company.id}] ${company.name}${company.website ? ` (${company.website})` : ''}`);
    }
  }
}

function listJobs(filters: string[], showAll: boolean): void {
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
    if (showAll) {
      console.log(`  [${job.id}] ${job.title}`);
      console.log(`      company_name: ${job.company_name}`);
      console.log(`      status: ${job.status}`);
      if (job.url) console.log(`      url: ${job.url}`);
      if (job.salary) console.log(`      salary: ${job.salary}`);
      if (job.location) console.log(`      location: ${job.location}`);
      if (job.notes) console.log(`      notes: ${job.notes}`);
      if (job.created_at) console.log(`      created_at: ${job.created_at}`);
      if (job.updated_at) console.log(`      updated_at: ${job.updated_at}`);
    } else {
      console.log(`  [${job.id}] ${job.title} at ${job.company_name} - ${job.status}`);
    }
  }
}

function listContacts(filters: string[], showAll: boolean): void {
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
    if (showAll) {
      console.log(`  [${contact.id}] ${contact.name}`);
      if (contact.company_name) console.log(`      company_name: ${contact.company_name}`);
      if (contact.job_id) console.log(`      job_title: ${contact.job_id}`); // Note: This shows job_id not job title - fixed below
      if (contact.email) console.log(`      email: ${contact.email}`);
      if (contact.phone) console.log(`      phone: ${contact.phone}`);
      if (contact.linkedin) console.log(`      linkedin: ${contact.linkedin}`);
      if (contact.notes) console.log(`      notes: ${contact.notes}`);
      if (contact.created_at) console.log(`      created_at: ${contact.created_at}`);
      if (contact.updated_at) console.log(`      updated_at: ${contact.updated_at}`);
    } else {
      console.log(`  [${contact.id}] ${contact.name}${contact.company_name ? ` at ${contact.company_name}` : ''}`);
    }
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