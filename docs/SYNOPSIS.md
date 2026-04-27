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
