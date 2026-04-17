# Data Schema

## Entities

### Company

| Field      | Type     | Required | Description                 |
| ---------- | -------- | -------- | --------------------------- |
| id         | INTEGER  | Yes      | Primary key, auto-increment |
| name       | TEXT     | Yes      | Company name                |
| website    | TEXT     | No       | Company website URL         |
| notes      | TEXT     | No       | Free-form notes             |
| created_at | DATETIME | Yes      | Timestamp                   |
| updated_at | DATETIME | Yes      | Timestamp                   |

---

### JobPosting

| Field      | Type     | Required | Description                                            |
| ---------- | -------- | -------- | ------------------------------------------------------ |
| id         | INTEGER  | Yes      | Primary key, auto-increment                            |
| title      | TEXT     | Yes      | Job title                                              |
| company_id | INTEGER  | Yes      | FK to Company                                          |
| status     | TEXT     | Yes      | NOT_APPLIED, APPLIED, INTERVIEWING, REJECTED, ACCEPTED |
| url        | TEXT     | No       | Link to job posting                                    |
| salary     | TEXT     | No       | Salary range                                           |
| location   | TEXT     | No       | Job location                                           |
| notes      | TEXT     | No       | Free-form notes                                        |
| created_at | DATETIME | Yes      | Timestamp                                              |
| updated_at | DATETIME | Yes      | Timestamp                                              |

---

### Contact

| Field      | Type     | Required | Description                 |
| ---------- | -------- | -------- | --------------------------- |
| id         | INTEGER  | Yes      | Primary key, auto-increment |
| name       | TEXT     | Yes      | Contact name                |
| company_id | INTEGER  | No       | FK to Company (optional)    |
| email      | TEXT     | No       | Email address               |
| phone      | TEXT     | No       | Phone number                |
| linkedin   | TEXT     | No       | LinkedIn URL                |
| notes      | TEXT     | No       | Free-form notes             |
| created_at | DATETIME | Yes      | Timestamp                   |
| updated_at | DATETIME | Yes      | Timestamp                   |

---

### Task

Single table inheritance with `type` column to distinguish subclasses.

| Field      | Type     | Required | Description                         |
| ---------- | -------- | -------- | ----------------------------------- |
| id         | INTEGER  | Yes      | Primary key, auto-increment         |
| name       | TEXT     | Yes      | Task name                           |
| type       | TEXT     | Yes      | APPLICATION, INTERVIEW, NETWORKING  |
| status     | TEXT     | Yes      | NOT_STARTED, IN_PROGRESS, COMPLETED |
| due_date   | DATE     | No       | Optional due date                   |
| notes      | TEXT     | No       | Free-form notes                     |
| created_at | DATETIME | Yes      | Timestamp                           |
| updated_at | DATETIME | Yes      | Timestamp                           |

#### Type-specific columns (nullable, used based on `type`)

| Field          | Applies To            | Description                  |
| -------------- | --------------------- | ---------------------------- |
| job_posting_id | APPLICATION           | FK to JobPosting             |
| contact_id     | INTERVIEW, NETWORKING | FK to Contact                |
| interview_date | INTERVIEW             | Scheduled interview datetime |

---

## Relationships

- Company → JobPosting (one-to-many)
- Company → Contact (one-to-many)
- JobPosting → Task/Application (one-to-many)
- Contact → Task/Interview, Task/Networking (one-to-many)

