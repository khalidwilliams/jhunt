import {
  companyService,
  jobPostingService,
  contactService,
  taskService,
} from "../services/index.ts";

export async function addCommand(args: string[]): Promise<void> {
  const [entity, ...rest] = args;

  switch (entity) {
    case "company":
      await addCompany(rest);
      break;
    case "job":
      await addJob(rest);
      break;
    case "contact":
      await addContact(rest);
      break;
    case "task":
      await addTask(rest);
      break;
    default:
      console.log(`Unknown entity: ${entity}`);
      console.log("Valid entities: company, job, contact, task");
  }
}

async function addCompany(args: string[]): Promise<void> {
  const input: { name: string; website?: string; notes?: string } = {};

  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--name" && args[i + 1]) {
      input.name = args[i + 1];
      i++;
    } else if (args[i] === "--website" && args[i + 1]) {
      input.website = args[i + 1];
      i++;
    } else if (args[i] === "--notes" && args[i + 1]) {
      input.notes = args[i + 1];
      i++;
    }
  }

  if (!input.name) {
    console.log("Error: --name is required");
    return;
  }

  const company = companyService.create(input);
  console.log(`Added company: ${company.name} (ID: ${company.id})`);
}

async function addJob(args: string[]): Promise<void> {
  const input: Record<string, unknown> = {};

  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--title" && args[i + 1]) {
      input.title = args[i + 1];
      i++;
    } else if (args[i] === "--company-id" && args[i + 1]) {
      input.company_id = parseInt(args[i + 1], 10);
      i++;
    } else if (args[i] === "--status" && args[i + 1]) {
      input.status = args[i + 1];
      i++;
    } else if (args[i] === "--url" && args[i + 1]) {
      input.url = args[i + 1];
      i++;
    } else if (args[i] === "--salary" && args[i + 1]) {
      input.salary = args[i + 1];
      i++;
    } else if (args[i] === "--location" && args[i + 1]) {
      input.location = args[i + 1];
      i++;
    } else if (args[i] === "--notes" && args[i + 1]) {
      input.notes = args[i + 1];
      i++;
    }
  }

  if (!input.title || !input.company_id) {
    console.log("Error: --title and --company-id are required");
    return;
  }

  const job = jobPostingService.create(input);
  console.log(`Added job: ${job.title} (ID: ${job.id})`);
}

async function addContact(args: string[]): Promise<void> {
  const input: Record<string, unknown> = {};

  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--name" && args[i + 1]) {
      input.name = args[i + 1];
      i++;
    } else if (args[i] === "--company-id" && args[i + 1]) {
      input.company_id = parseInt(args[i + 1], 10);
      i++;
    } else if (args[i] === "--job-id" && args[i + 1]) {
      input.job_id = parseInt(args[i + 1], 10);
      i++;
    } else if (args[i] === "--email" && args[i + 1]) {
      input.email = args[i + 1];
      i++;
    } else if (args[i] === "--phone" && args[i + 1]) {
      input.phone = args[i + 1];
      i++;
    } else if (args[i] === "--linkedin" && args[i + 1]) {
      input.linkedin = args[i + 1];
      i++;
    } else if (args[i] === "--notes" && args[i + 1]) {
      input.notes = args[i + 1];
      i++;
    }
  }

  if (!input.name) {
    console.log("Error: --name is required");
    return;
  }

  if (!input.company_id && !input.job_id) {
    console.log("Error: --company-id or --job-id is required");
    return;
  }

  const contact = contactService.create(input);
  console.log(`Added contact: ${contact.name} (ID: ${contact.id})`);
}

async function addTask(args: string[]): Promise<void> {
  const input: Record<string, unknown> = {};

  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--name" && args[i + 1]) {
      input.name = args[i + 1];
      i++;
    } else if (args[i] === "--type" && args[i + 1]) {
      input.type = args[i + 1];
      i++;
    } else if (args[i] === "--status" && args[i + 1]) {
      input.status = args[i + 1];
      i++;
    } else if (args[i] === "--due-date" && args[i + 1]) {
      input.due_date = args[i + 1];
      i++;
    } else if (args[i] === "--job-id" && args[i + 1]) {
      input.job_posting_id = parseInt(args[i + 1], 10);
      i++;
    } else if (args[i] === "--contact-id" && args[i + 1]) {
      input.contact_id = parseInt(args[i + 1], 10);
      i++;
    } else if (args[i] === "--interview-date" && args[i + 1]) {
      input.interview_date = args[i + 1];
      i++;
    } else if (args[i] === "--notes" && args[i + 1]) {
      input.notes = args[i + 1];
      i++;
    }
  }

  if (!input.name || !input.type) {
    console.log("Error: --name and --type are required");
    return;
  }

  const task = taskService.create(input);
  console.log(`Added task: ${task.name} (ID: ${task.id})`);
}
