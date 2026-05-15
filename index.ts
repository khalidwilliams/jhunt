#!/usr/bin/env node

import { initializeDatabase } from "./src/db/index.ts";
import {
  addCommand,
  listCommand,
  updateCommand,
  deleteCommand,
} from "./src/commands/index.ts";

async function main(): Promise<void> {
  const [action, ...args] = process.argv.slice(2);

  if (!action) {
    printUsage();
    return;
  }

  try {
    switch (action) {
      case "add":
        await addCommand(args);
        break;
      case "list":
        console.log("Listing");
        await listCommand(args);
        break;
      case "update":
        await updateCommand(args);
        break;
      case "delete":
        await deleteCommand(args);
        break;
      case "help":
        printUsage();
        break;
      default:
        console.log(`Unknown action: ${action}`);
        printUsage();
    }
  } catch (error) {
    console.error("Error:", error instanceof Error ? error.message : error);
    process.exit(1);
  }
}

function printUsage(): void {
  console.log(`
jhunt - Job search tracker CLI

Usage:
  jhunt <action> [entity] [options]

Actions:
  add     Add a new entity
  list    List entities
  update  Update an entity
  delete  Delete an entity

Entities:
  company   Companies
  job       Job postings
  contact   Contacts
  task      Tasks

Examples:
  jhunt add company --name "Acme Corp" --website "https://acme.com"
  jhunt list jobs
  jhunt update job --id 1 --status APPLIED
  jhunt delete task --id 1

For more info, run: jhunt <action> help
`);
}

initializeDatabase();
main();
