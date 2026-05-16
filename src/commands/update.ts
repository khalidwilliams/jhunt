import { companyService, jobPostingService, contactService, taskService } from '../services/index.ts';

export async function updateCommand(args: string[]): Promise<void> {
  const [entity, ...rest] = args;

  switch (entity) {
    case 'company':
      updateCompany(rest);
      break;
    case 'job':
      updateJob(rest);
      break;
    case 'contact':
      updateContact(rest);
      break;
    case 'task':
      updateTask(rest);
      break;
    default:
      console.log(`Unknown entity: ${entity}`);
      console.log('Valid entities: company, job, contact, task');
  }
}

function updateCompany(args: string[]): void {
  let id: number | undefined;
  const input: Record<string, unknown> = {};

  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--id' && args[i + 1]) {
      id = parseInt(args[i + 1], 10);
      i++;
    } else if (args[i] === '--name' && args[i + 1]) {
      input.name = args[i + 1];
      i++;
    } else if (args[i] === '--website' && args[i + 1]) {
      input.website = args[i + 1];
      i++;
    } else if (args[i] === '--notes' && args[i + 1]) {
      input.notes = args[i + 1];
      i++;
    }
  }

  if (!id) {
    console.log('Error: --id is required');
    return;
  }

  const company = companyService.update(id, input);
  if (company) {
    console.log(`Updated company: ${company.name}`);
  } else {
    console.log(`Company not found: ${id}`);
  }
}

function updateJob(args: string[]): void {
  let id: number | undefined;
  const input: Record<string, unknown> = {};

  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--id' && args[i + 1]) {
      id = parseInt(args[i + 1], 10);
      i++;
    } else if (args[i] === '--title' && args[i + 1]) {
      input.title = args[i + 1];
      i++;
    } else if (args[i] === '--company-id' && args[i + 1]) {
      input.company_id = parseInt(args[i + 1], 10);
      i++;
    } else if (args[i] === '--status' && args[i + 1]) {
      input.status = args[i + 1];
      i++;
    } else if (args[i] === '--url' && args[i + 1]) {
      input.url = args[i + 1];
      i++;
    } else if (args[i] === '--salary' && args[i + 1]) {
      input.salary = args[i + 1];
      i++;
    } else if (args[i] === '--location' && args[i + 1]) {
      input.location = args[i + 1];
      i++;
    } else if (args[i] === '--notes' && args[i + 1]) {
      input.notes = args[i + 1];
      i++;
    }
  }

  if (!id) {
    console.log('Error: --id is required');
    return;
  }

  const job = jobPostingService.update(id, input);
  if (job) {
    console.log(`Updated job: ${job.title}`);
  } else {
    console.log(`Job not found: ${id}`);
  }
}

function updateContact(args: string[]): void {
  let id: number | undefined;
  const input: Record<string, unknown> = {};

  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--id' && args[i + 1]) {
      id = parseInt(args[i + 1], 10);
      i++;
    } else if (args[i] === '--name' && args[i + 1]) {
      input.name = args[i + 1];
      i++;
    } else if (args[i] === '--company-id' && args[i + 1]) {
      input.company_id = parseInt(args[i + 1], 10);
      i++;
    } else if (args[i] === '--job-id' && args[i + 1]) {
      input.job_id = parseInt(args[i + 1], 10);
      i++;
    } else if (args[i] === '--email' && args[i + 1]) {
      input.email = args[i + 1];
      i++;
    } else if (args[i] === '--phone' && args[i + 1]) {
      input.phone = args[i + 1];
      i++;
    } else if (args[i] === '--linkedin' && args[i + 1]) {
      input.linkedin = args[i + 1];
      i++;
    } else if (args[i] === '--notes' && args[i + 1]) {
      input.notes = args[i + 1];
      i++;
    }
  }

  if (!id) {
    console.log('Error: --id is required');
    return;
  }

  const contact = contactService.update(id, input);
  if (contact) {
    console.log(`Updated contact: ${contact.name}`);
  } else {
    console.log(`Contact not found: ${id}`);
  }
}

function updateTask(args: string[]): void {
  let id: number | undefined;
  const input: Record<string, unknown> = {};

  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--id' && args[i + 1]) {
      id = parseInt(args[i + 1], 10);
      i++;
    } else if (args[i] === '--name' && args[i + 1]) {
      input.name = args[i + 1];
      i++;
    } else if (args[i] === '--type' && args[i + 1]) {
      input.type = args[i + 1];
      i++;
    } else if (args[i] === '--status' && args[i + 1]) {
      input.status = args[i + 1];
      i++;
    } else if (args[i] === '--due-date' && args[i + 1]) {
      input.due_date = args[i + 1];
      i++;
    } else if (args[i] === '--job-id' && args[i + 1]) {
      input.job_posting_id = parseInt(args[i + 1], 10);
      i++;
    } else if (args[i] === '--contact-id' && args[i + 1]) {
      input.contact_id = parseInt(args[i + 1], 10);
      i++;
    } else if (args[i] === '--interview-date' && args[i + 1]) {
      input.interview_date = args[i + 1];
      i++;
    } else if (args[i] === '--notes' && args[i + 1]) {
      input.notes = args[i + 1];
      i++;
    }
  }

  if (!id) {
    console.log('Error: --id is required');
    return;
  }

  const task = taskService.update(id, input);
  if (task) {
    console.log(`Updated task: ${task.name}`);
  } else {
    console.log(`Task not found: ${id}`);
  }
}