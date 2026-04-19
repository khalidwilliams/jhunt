import { companyService, jobPostingService, contactService, taskService } from '../services/index.js';

export async function deleteCommand(args: string[]): Promise<void> {
  const [entity, ...rest] = args;

  let id: number | undefined;
  for (let i = 0; i < rest.length; i++) {
    if (rest[i] === '--id' && rest[i + 1]) {
      id = parseInt(rest[i + 1], 10);
      break;
    }
  }

  if (!id) {
    console.log('Error: --id is required');
    return;
  }

  switch (entity) {
    case 'company':
      deleteCompany(id);
      break;
    case 'job':
      deleteJob(id);
      break;
    case 'contact':
      deleteContact(id);
      break;
    case 'task':
      deleteTask(id);
      break;
    default:
      console.log(`Unknown entity: ${entity}`);
      console.log('Valid entities: company, job, contact, task');
  }
}

function deleteCompany(id: number): void {
  const deleted = companyService.delete(id);
  if (deleted) {
    console.log(`Deleted company: ${id}`);
  } else {
    console.log(`Company not found: ${id}`);
  }
}

function deleteJob(id: number): void {
  const deleted = jobPostingService.delete(id);
  if (deleted) {
    console.log(`Deleted job: ${id}`);
  } else {
    console.log(`Job not found: ${id}`);
  }
}

function deleteContact(id: number): void {
  const deleted = contactService.delete(id);
  if (deleted) {
    console.log(`Deleted contact: ${id}`);
  } else {
    console.log(`Contact not found: ${id}`);
  }
}

function deleteTask(id: number): void {
  const deleted = taskService.delete(id);
  if (deleted) {
    console.log(`Deleted task: ${id}`);
  } else {
    console.log(`Task not found: ${id}`);
  }
}