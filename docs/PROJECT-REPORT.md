# Agriculture Marketplace Management System Project Report

Generated on 2026-04-27.

# Synopsis

## Project Title

Agriculture Marketplace Management System

## Project Category

Management

## Synopsis

Agriculture Marketplace Management System is a web-based management system designed to help users manage Agriculture Marketplace Farms, Agriculture Marketplace Crops, Agriculture Marketplace Input Usage, Agriculture Marketplace Equipment, and Agriculture Marketplace Yield Reports through a secure dashboard, structured CRUD workflows, reports, and audit history.

The project uses the Student Project Factory management template and adapts it for the agriculture marketplace domain. It includes domain-specific modules, sample seed data, dashboard statistics, API documentation, and demo credentials so students can run and explain the project confidently.

## Main Features

- Plan Crop Cycle: Plan Crop Cycle for agriculture marketplace with clear steps, ownership, and audit-ready status updates.
- Record Field Activity: Record Field Activity for agriculture marketplace with clear steps, ownership, and audit-ready status updates.
- Close Harvest Report: Close Harvest Report for agriculture marketplace with clear steps, ownership, and audit-ready status updates.

## Main Modules

- Dashboard
- Agriculture Marketplace Farms
- Agriculture Marketplace Crops
- Agriculture Marketplace Input Usage
- Agriculture Marketplace Equipment
- Agriculture Marketplace Yield Reports
- Plan Crop Cycle
- Record Field Activity
- Close Harvest Report
- Reports
- Audit Trail

## Technology Stack

- Frontend: HTML + Tailwind
- Backend: FastAPI
- Database: MySQL
- API Docs: Swagger
- Runtime: Docker Compose

## Domain Entities

- Agriculture Marketplace Farms: Agriculture Marketplace Farm Code, Agriculture Marketplace Farm Name, Agriculture Marketplace Category, Agriculture Management Owner, Agriculture Marketplace Farm Status, Agriculture Marketplace Farm Code, Agriculture Marketplace Location, Agriculture Marketplace Area
- Agriculture Marketplace Crops: Agriculture Marketplace Crop Code, Agriculture Marketplace Crop Name, Agriculture Marketplace Category, Agriculture Management Owner, Agriculture Marketplace Crop Status, Agriculture Marketplace Crop Code, Agriculture Marketplace Season, Agriculture Marketplace Crop Stage
- Agriculture Marketplace Input Usage: Agriculture Marketplace InputUsage Code, Agriculture Marketplace InputUsage Name, Agriculture Marketplace Category, Agriculture Management Owner, Agriculture Marketplace InputUsage Status, Agriculture Marketplace Usage Number, Agriculture Marketplace Input Type, Agriculture Marketplace Quantity
- Agriculture Marketplace Equipment: Agriculture Marketplace Equipment Code, Agriculture Marketplace Equipment Name, Agriculture Marketplace Category, Agriculture Management Owner, Agriculture Marketplace Equipment Status, Agriculture Marketplace Equipment Code, Agriculture Marketplace Condition, Agriculture Marketplace Service Date
- Agriculture Marketplace Yield Reports: Agriculture Marketplace YieldReport Code, Agriculture Marketplace YieldReport Name, Agriculture Marketplace Category, Agriculture Management Owner, Agriculture Marketplace YieldReport Status, Agriculture Marketplace Report Number, Agriculture Marketplace Yield Quantity, Agriculture Marketplace Harvest Date

## Domain Workflows

- Plan Crop Cycle: Select Farm -> Choose Crop -> Set Season -> Assign Inputs
- Record Field Activity: Select Crop -> Add Input Usage -> Update Stage -> Save Activity
- Close Harvest Report: Capture Yield -> Record Storage -> Review Profit -> Publish Report

## Demo Access

```txt
Email: admin@example.com
Password: Admin@123
```


---

# Abstract

Agriculture Marketplace Management System is developed to simplify and digitize the daily operations of a agriculture marketplace management environment. Manual record keeping can cause delays, duplicate entries, weak reporting, and difficulty in tracking important activities. This system provides a centralized platform for managing Agriculture Marketplace Farms, Agriculture Marketplace Crops, Agriculture Marketplace Input Usage, Agriculture Marketplace Equipment, and Agriculture Marketplace Yield Reports with proper authentication, validation, reports, and audit logs.

The application follows a modular architecture with separate frontend, backend, and database layers. The frontend uses HTML + Tailwind to provide a clean student-friendly dashboard, while the backend uses FastAPI to expose REST APIs documented through Swagger. MySQL stores structured data such as Agriculture Marketplace Farms, Agriculture Marketplace Crops, Agriculture Marketplace Input Usage, Agriculture Marketplace Equipment, and Agriculture Marketplace Yield Reports and configured domain workflows.

The project includes seed data based on domain records with code, title, description, and status, staff users and administrators, and Plan Crop Cycle, Record Field Activity, Close Harvest Report. This makes the system easy to demonstrate during project reviews, viva sessions, and final-year submissions.


---

# Problem Statement

Organizations in the agriculture marketplace domain often manage Agriculture Marketplace Farms, Agriculture Marketplace Crops, Agriculture Marketplace Input Usage, Agriculture Marketplace Equipment, and Agriculture Marketplace Yield Reports using paper registers, spreadsheets, or disconnected tools. These methods become difficult to maintain as data volume increases.

## Existing Problems

- Data is scattered across multiple files or registers.
- Searching and updating Agriculture Marketplace Farms takes unnecessary time.
- Reports are prepared manually and may contain mistakes.
- Tracking Plan Crop Cycle and recent activity is difficult.
- There is no consistent audit history for important changes.
- Students and administrators cannot easily demonstrate a complete digital workflow.

## Proposed Problem Solution

Agriculture Marketplace Management System solves these issues by providing a centralized web application with login, dashboard statistics, CRUD modules, reports, seed data, and documented APIs. The system is designed so that users can manage Agriculture Marketplace Farms, Agriculture Marketplace Crops, Agriculture Marketplace Input Usage, Agriculture Marketplace Equipment, and Agriculture Marketplace Yield Reports in a structured and reliable way.


---

# Objectives

The main objective of Agriculture Marketplace Management System is to build a complete and easy-to-understand management system for the agriculture marketplace domain.

## Primary Objectives

- Provide secure admin login and protected dashboard access.
- Manage Agriculture Marketplace Farms, Agriculture Marketplace Crops, Agriculture Marketplace Input Usage, Agriculture Marketplace Equipment, and Agriculture Marketplace Yield Reports using CRUD operations.
- Store all project data in MySQL.
- Provide dashboard statistics such as Total Farms, Active Crops, Input Usage, and Yield Reports.
- Generate reports for monitoring and decision-making.
- Maintain audit logs for important user actions.
- Provide Swagger API documentation for backend testing.
- Include seed data for quick demonstration.

## Learning Objectives

- Understand full-stack project structure.
- Learn REST API design using FastAPI.
- Practice database modeling and relationships.
- Build reusable frontend components.
- Use Docker Compose for local deployment.
- Prepare documentation required for college submission.


---

# Major Project Profile

## Project Category

Final Year Major Project

## Complexity

advanced

## Problem Depth

Agriculture Marketplace Management System is positioned as a final-year major project.

## Advanced Modules

- Advanced module enrichment not available.

## Major Workflows

- Workflow enrichment not available.

## Analytics Reports

- Analytics enrichment not available.

## Config-Driven Generation Scope

Generation mode: deterministic-config

- Domain configuration was used for modules, workflows, seed data, and documentation.

## Acceptance Tests

- Standard validation checks apply.


---

# System Requirements

## Functional Requirements

- The system shall allow admin login using demo credentials.
- The system shall display dashboard statistics for Agriculture Marketplace Management System.
- The system shall allow users to create, view, update, and delete Agriculture Marketplace Farms, Agriculture Marketplace Crops, Agriculture Marketplace Input Usage, Agriculture Marketplace Equipment, and Agriculture Marketplace Yield Reports.
- The system shall support searching and filtering Agriculture Marketplace Farms.
- The system shall provide reports for key project data.
- The system shall maintain audit logs for important actions.
- The system shall expose REST APIs with Swagger documentation.

## Non-Functional Requirements

- The system should be easy to run locally.
- The UI should be simple and student-friendly.
- API responses should be structured and consistent.
- The database should support project data and domain-specific seed data.
- The project should be portable through Docker Compose.
- Documentation should be clear enough for viva and submission.

## Users

- Admin
- Staff or operator
- Viewer or report user


---

# Software Requirements

## Development Software

- Node.js 20 or later
- pnpm package manager
- Docker Desktop or Docker Engine
- MySQL, provided through Docker Compose or local configuration
- VS Code, Cursor, or another code editor
- Git

## Application Software

- Frontend: HTML + Tailwind
- Backend framework: FastAPI
- Database: MySQL
- API documentation: Swagger
- Authentication: JWT-based auth structure

## Browser Requirement

Any modern browser such as Chrome, Edge, Firefox, or Safari can be used to access the frontend and Swagger documentation.


---

# Hardware Requirements

## Minimum Requirements

- Processor: Dual-core processor
- RAM: 4 GB
- Storage: 2 GB free space
- Network: Localhost access for frontend, backend, and database services

## Recommended Requirements

- Processor: Quad-core processor
- RAM: 8 GB or more
- Storage: 5 GB free space
- Docker-compatible development machine

## Deployment Environment

For college demonstration, the project can run on a laptop using Docker Compose. A separate production server is not required for basic project submission.


---

# Module Description

Agriculture Marketplace Management System is divided into modules so each part of the system has a clear responsibility.

## Core Modules

- Dashboard: Shows Agriculture Marketplace Farms, Agriculture Marketplace Crops, Agriculture Marketplace Input Usage, Agriculture Marketplace Equipment, and Agriculture Marketplace Yield Reports statistics, insight panels, and domain workflow status.
- Agriculture Marketplace Farms: Manages agriculture marketplace farms with agriculture marketplace farm code, agriculture marketplace farm name, agriculture marketplace category, agriculture management owner, agriculture marketplace farm status, agriculture marketplace farm code, agriculture marketplace location, agriculture marketplace area.
- Agriculture Marketplace Crops: Manages agriculture marketplace crops with agriculture marketplace crop code, agriculture marketplace crop name, agriculture marketplace category, agriculture management owner, agriculture marketplace crop status, agriculture marketplace crop code, agriculture marketplace season, agriculture marketplace crop stage.
- Agriculture Marketplace Input Usage: Manages agriculture marketplace input usage with agriculture marketplace inputusage code, agriculture marketplace inputusage name, agriculture marketplace category, agriculture management owner, agriculture marketplace inputusage status, agriculture marketplace usage number, agriculture marketplace input type, agriculture marketplace quantity.
- Agriculture Marketplace Equipment: Manages agriculture marketplace equipment with agriculture marketplace equipment code, agriculture marketplace equipment name, agriculture marketplace category, agriculture management owner, agriculture marketplace equipment status, agriculture marketplace equipment code, agriculture marketplace condition, agriculture marketplace service date.
- Agriculture Marketplace Yield Reports: Provides summary views for Agriculture Marketplace Farms, Agriculture Marketplace Crops, Agriculture Marketplace Input Usage, Agriculture Marketplace Equipment, and Agriculture Marketplace Yield Reports and configured workflows.
- Plan Crop Cycle: Supports workflow steps such as Select Farm, Choose Crop, Set Season, Assign Inputs.
- Record Field Activity: Supports workflow steps such as Select Crop, Add Input Usage, Update Stage, Save Activity.
- Close Harvest Report: Supports workflow steps such as Capture Yield, Record Storage, Review Profit, Publish Report.
- Reports: Provides summary views for Agriculture Marketplace Farms, Agriculture Marketplace Crops, Agriculture Marketplace Input Usage, Agriculture Marketplace Equipment, and Agriculture Marketplace Yield Reports and configured workflows.
- Audit Trail: Tracks important actions performed in the system.

## Domain Entities

- Agriculture Marketplace Farms: Agriculture Marketplace Farm Code, Agriculture Marketplace Farm Name, Agriculture Marketplace Category, Agriculture Management Owner, Agriculture Marketplace Farm Status, Agriculture Marketplace Farm Code, Agriculture Marketplace Location, Agriculture Marketplace Area
- Agriculture Marketplace Crops: Agriculture Marketplace Crop Code, Agriculture Marketplace Crop Name, Agriculture Marketplace Category, Agriculture Management Owner, Agriculture Marketplace Crop Status, Agriculture Marketplace Crop Code, Agriculture Marketplace Season, Agriculture Marketplace Crop Stage
- Agriculture Marketplace Input Usage: Agriculture Marketplace InputUsage Code, Agriculture Marketplace InputUsage Name, Agriculture Marketplace Category, Agriculture Management Owner, Agriculture Marketplace InputUsage Status, Agriculture Marketplace Usage Number, Agriculture Marketplace Input Type, Agriculture Marketplace Quantity
- Agriculture Marketplace Equipment: Agriculture Marketplace Equipment Code, Agriculture Marketplace Equipment Name, Agriculture Marketplace Category, Agriculture Management Owner, Agriculture Marketplace Equipment Status, Agriculture Marketplace Equipment Code, Agriculture Marketplace Condition, Agriculture Marketplace Service Date
- Agriculture Marketplace Yield Reports: Agriculture Marketplace YieldReport Code, Agriculture Marketplace YieldReport Name, Agriculture Marketplace Category, Agriculture Management Owner, Agriculture Marketplace YieldReport Status, Agriculture Marketplace Report Number, Agriculture Marketplace Yield Quantity, Agriculture Marketplace Harvest Date

## Domain Workflows

- Plan Crop Cycle: Select Farm -> Choose Crop -> Set Season -> Assign Inputs
- Record Field Activity: Select Crop -> Add Input Usage -> Update Stage -> Save Activity
- Close Harvest Report: Capture Yield -> Record Storage -> Review Profit -> Publish Report

## Dashboard Statistics

- Total Farms
- Active Crops
- Input Usage
- Yield Reports

## Unique Domain Features

- Plan Crop Cycle: Plan Crop Cycle for agriculture marketplace with clear steps, ownership, and audit-ready status updates.
- Record Field Activity: Record Field Activity for agriculture marketplace with clear steps, ownership, and audit-ready status updates.
- Close Harvest Report: Close Harvest Report for agriculture marketplace with clear steps, ownership, and audit-ready status updates.

## Seed Data Theme

- Primary Data: domain records with code, title, description, and status
- People / Owners: staff users and administrators
- Workflows: Plan Crop Cycle, Record Field Activity, Close Harvest Report


---

# ER Diagram

This ER diagram describes the main database relationships for Agriculture Marketplace Management System.

```mermaid
erDiagram
  USERS ||--o{ AUDIT_LOGS : performs
  USERS ||--o{ DOMAIN_ITEMS : manages
  DOMAIN_ITEMS ||--o{ AUDIT_LOGS : tracks
  USERS {
    uuid id
    string name
    string email
    string role
  }
  DOMAIN_ITEMS {
    uuid id
    string entityName
    json payload
    string status
  }
  AUDIT_LOGS {
    uuid id
    string action
    string entity
    datetime createdAt
  }
```

## Domain Mapping

The data model includes users, roles, audit logs, and domain collections for Agriculture Marketplace Farms, Agriculture Marketplace Crops, Agriculture Marketplace Input Usage, Agriculture Marketplace Equipment, Agriculture Marketplace Yield Reports. Key fields include Agriculture Marketplace Farms with Agriculture Marketplace Farm Code, Agriculture Marketplace Farm Name, Agriculture Marketplace Category, Agriculture Management Owner, Agriculture Marketplace Farm Status, Agriculture Marketplace Farm Code, Agriculture Marketplace Location, Agriculture Marketplace Area; Agriculture Marketplace Crops with Agriculture Marketplace Crop Code, Agriculture Marketplace Crop Name, Agriculture Marketplace Category, Agriculture Management Owner, Agriculture Marketplace Crop Status, Agriculture Marketplace Crop Code, Agriculture Marketplace Season, Agriculture Marketplace Crop Stage; Agriculture Marketplace Input Usage with Agriculture Marketplace InputUsage Code, Agriculture Marketplace InputUsage Name, Agriculture Marketplace Category, Agriculture Management Owner, Agriculture Marketplace InputUsage Status, Agriculture Marketplace Usage Number, Agriculture Marketplace Input Type, Agriculture Marketplace Quantity; Agriculture Marketplace Equipment with Agriculture Marketplace Equipment Code, Agriculture Marketplace Equipment Name, Agriculture Marketplace Category, Agriculture Management Owner, Agriculture Marketplace Equipment Status, Agriculture Marketplace Equipment Code, Agriculture Marketplace Condition, Agriculture Marketplace Service Date; Agriculture Marketplace Yield Reports with Agriculture Marketplace YieldReport Code, Agriculture Marketplace YieldReport Name, Agriculture Marketplace Category, Agriculture Management Owner, Agriculture Marketplace YieldReport Status, Agriculture Marketplace Report Number, Agriculture Marketplace Yield Quantity, Agriculture Marketplace Harvest Date.

## Entity Field Summary

- Agriculture Marketplace Farms: Agriculture Marketplace Farm Code, Agriculture Marketplace Farm Name, Agriculture Marketplace Category, Agriculture Management Owner, Agriculture Marketplace Farm Status, Agriculture Marketplace Farm Code, Agriculture Marketplace Location, Agriculture Marketplace Area
- Agriculture Marketplace Crops: Agriculture Marketplace Crop Code, Agriculture Marketplace Crop Name, Agriculture Marketplace Category, Agriculture Management Owner, Agriculture Marketplace Crop Status, Agriculture Marketplace Crop Code, Agriculture Marketplace Season, Agriculture Marketplace Crop Stage
- Agriculture Marketplace Input Usage: Agriculture Marketplace InputUsage Code, Agriculture Marketplace InputUsage Name, Agriculture Marketplace Category, Agriculture Management Owner, Agriculture Marketplace InputUsage Status, Agriculture Marketplace Usage Number, Agriculture Marketplace Input Type, Agriculture Marketplace Quantity
- Agriculture Marketplace Equipment: Agriculture Marketplace Equipment Code, Agriculture Marketplace Equipment Name, Agriculture Marketplace Category, Agriculture Management Owner, Agriculture Marketplace Equipment Status, Agriculture Marketplace Equipment Code, Agriculture Marketplace Condition, Agriculture Marketplace Service Date
- Agriculture Marketplace Yield Reports: Agriculture Marketplace YieldReport Code, Agriculture Marketplace YieldReport Name, Agriculture Marketplace Category, Agriculture Management Owner, Agriculture Marketplace YieldReport Status, Agriculture Marketplace Report Number, Agriculture Marketplace Yield Quantity, Agriculture Marketplace Harvest Date


---

# UML Diagrams

## Use Case Diagram

```mermaid
flowchart LR
  Admin((Admin))
  Staff((Staff))
  Viewer((Viewer))

  Login[Login]
  Dashboard[View Dashboard]
  ManagePrimary[Manage Agriculture Marketplace Farms]
  ManageWorkflow[Run Plan Crop Cycle]
  Reports[View Reports]
  Audit[View Audit Log]

  Admin --> Login
  Staff --> Login
  Viewer --> Login
  Admin --> Dashboard
  Staff --> Dashboard
  Viewer --> Dashboard
  Admin --> ManagePrimary
  Staff --> ManagePrimary
  Admin --> ManageWorkflow
  Staff --> ManageWorkflow
  Admin --> Reports
  Viewer --> Reports
  Admin --> Audit
```

## Class Diagram

```mermaid
classDiagram
  class User {
    +id
    +name
    +email
    +role
  }
  class DomainItem {
    +id
    +entityName
    +payload
    +status
  }
  class AuditLog {
    +id
    +action
    +entity
    +createdAt
  }

  User "1" --> "*" DomainItem
  DomainItem "1" --> "*" AuditLog
  User "1" --> "*" AuditLog
```

## Sequence Diagram

```mermaid
sequenceDiagram
  actor Admin
  participant UI as Frontend
  participant API as Backend API
  participant DB as MySQL

  Admin->>UI: Submit login
  UI->>API: POST /api/auth/login
  API->>DB: Verify user
  DB-->>API: User found
  API-->>UI: JWT token
  Admin->>UI: Create Agriculture Marketplace Farms
  UI->>API: POST /api/domain/AgricultureMarketplaceFarm
  API->>DB: Save AgricultureMarketplaceFarm
  API-->>UI: Created response
```


---

# API Documentation

The backend exposes REST APIs for Agriculture Marketplace Management System. Swagger documentation is available at:

```txt
http://localhost:18080/api/docs
```

## Authentication

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/auth/login` | Login and receive an access token |

## Common APIs

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Check backend health |
| GET | `/api/dashboard/stats` | Fetch dashboard statistics |
| GET | `/api/reports/summary` | View report summary |
| GET | `/api/audit-log` | View audit history |

## Domain APIs

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/domain/AgricultureMarketplaceFarm` | List Agriculture Marketplace Farms |
| POST | `/api/domain/AgricultureMarketplaceFarm` | Create Agriculture Marketplace Farms entry |
| GET | `/api/domain/AgricultureMarketplaceCrop` | List Agriculture Marketplace Crops |
| POST | `/api/domain/AgricultureMarketplaceCrop` | Create Agriculture Marketplace Crops entry |
| GET | `/api/domain/AgricultureMarketplaceInputUsage` | List Agriculture Marketplace Input Usage |
| POST | `/api/domain/AgricultureMarketplaceInputUsage` | Create Agriculture Marketplace Input Usage entry |
| GET | `/api/domain/AgricultureMarketplaceEquipment` | List Agriculture Marketplace Equipment |
| POST | `/api/domain/AgricultureMarketplaceEquipment` | Create Agriculture Marketplace Equipment entry |
| GET | `/api/domain/AgricultureMarketplaceYieldReport` | List Agriculture Marketplace Yield Reports |
| POST | `/api/domain/AgricultureMarketplaceYieldReport` | Create Agriculture Marketplace Yield Reports entry |

## Demo Login

```json
{
  "email": "admin@example.com",
  "password": "Admin@123"
}
```


---

# Test Cases

| Test Case ID | Scenario | Steps | Expected Result |
| --- | --- | --- | --- |
| TC-001 | Admin login | Enter valid demo credentials and submit | Dashboard opens successfully |
| TC-002 | Invalid login | Enter wrong password and submit | Error message is displayed |
| TC-003 | View dashboard | Login and open dashboard | Statistics for Total Farms, Active Crops, Input Usage, and Yield Reports are shown |
| TC-004 | Create AgricultureMarketplaceFarm | Open Agriculture Marketplace Farms page and submit valid form | New AgricultureMarketplaceFarm entry is created |
| TC-005 | Edit record | Update an existing Agriculture Marketplace Farms item | Updated values are saved |
| TC-006 | Delete record | Delete an existing item after confirmation | Item is removed or marked inactive |
| TC-007 | Search Agriculture Marketplace Farms | Search by domain fields | Matching Agriculture Marketplace Farms are displayed |
| TC-008 | View reports | Open reports page | Summary report loads correctly |
| TC-009 | Swagger check | Open `/api/docs` | Swagger documentation is visible |
| TC-010 | Health check | Call `/api/health` | API returns healthy status |

## Domain-Specific Test Focus

The tester should verify that seed data correctly represents domain records with code, title, description, and status, staff users and administrators, and Plan Crop Cycle, Record Field Activity, Close Harvest Report.


---

# Future Scope

Agriculture Marketplace Management System can be extended with more advanced features after the base project is complete.

## Possible Enhancements

- Add role-based permissions for each module.
- Add advanced analytics and charts.
- Add PDF and Excel export for reports.
- Add email or SMS notifications.
- Add file upload support for documents and receipts.
- Add multi-branch or multi-location support.
- Add mobile-friendly progressive web app behavior.
- Add automated backups for MySQL.
- Add approval workflows for important Plan Crop Cycle actions.

## Domain-Specific Enhancements

- Plan Crop Cycle: Plan Crop Cycle for agriculture marketplace with clear steps, ownership, and audit-ready status updates.
- Record Field Activity: Record Field Activity for agriculture marketplace with clear steps, ownership, and audit-ready status updates.
- Close Harvest Report: Close Harvest Report for agriculture marketplace with clear steps, ownership, and audit-ready status updates.


---

# Conclusion

Agriculture Marketplace Management System provides a complete full-stack management project for the agriculture marketplace domain. It solves common problems related to manual record keeping, slow searching, weak reporting, and lack of centralized data.

The system includes secure login, dashboard statistics, CRUD modules, reports, audit logs, seed data, API documentation, and Docker-based setup. The project also helps students understand frontend development, backend APIs, database design, authentication, deployment, and project documentation.

Overall, Agriculture Marketplace Management System is suitable for college demonstrations, viva preparation, and final-year project submission because it combines practical domain features with a clear and explainable technical architecture.

