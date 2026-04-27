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
