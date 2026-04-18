# Project Overview

## Project Structure

```
src/
├── commands/          # CLI command handlers (add, list, update, etc.)
├── db/
│   ├── index.ts      # DB connection and initialization
│   └── migrations/   # Schema migrations
├── entities/           # Domain entities (Job, Company, Contact)
├── services/         # Business logic layer
└── utils/            # Helper functions

index.ts              # Entry point (CLI router)
```

## Commands

The CLI commands follow a similar structure:
`jhunt [action] [entity] <flags / arguments>`

Valid actions are:

- add
- list
- update
- complete
- delete

## Jobs to be Done

- As a user, I want to add a new job posting to a list to apply
- As a user, I want to update the status of a job posting to one of the following status:
  - NOT_APPLIED
  - APPLIED
  - INTERVIEWING
  - REJECTED
  - ACCEPTED
- As a user, I want to maintain a list of companies I am interested in
- As a user, I want to associate a job posting to a company
- As a user, I want to maintain a list of contacts I am networking with
- As a user, I want to associate a contact with a company
- As a user, I want to associate a contact with a job posting
