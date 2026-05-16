# job-hunt

CLI for tracking and managing leads during a job hunt

## Setup

Install dependencies:

```bash
npm install
```

## Running

Run the CLI globally by running `npm link`

```bash
npm link

jh list jobs
```

Run the CLI using the development script:

```bash
npm run dev -- <command>
```

Or directly with tsx:

```bash
tsx index.ts <command>
```

## Usage

The CLI follows the pattern: `jh [action] [entity] <flags>`

### Actions

- `add` - Add a new entity
- `list` - List entities
- `update` - Update an entity
- `complete` - Mark a task as complete
- `delete` - Delete an entity

### Entities

- `job` - Job postings
- `company` - Companies
- `contact` - Contacts
- `task` - Tasks

### Examples

```bash
# List all jobs
npm run dev -- list job

# Add a new company
npm run dev -- add company --name "Acme Corp" --website "https://acme.com"

# Update job status
npm run dev -- update job 1 --status INTERVIEWING
```

