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
