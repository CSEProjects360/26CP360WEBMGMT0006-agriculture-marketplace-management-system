# Class Diagram

```mermaid
classDiagram
  class User {
    +id
    +name
    +email
    +role
  }
  class AgricultureMarketplaceFarm {
    +farmCode
    +name
    +category
    +ownerName
    +status
    +farmCode
  }
  class AgricultureMarketplaceCrop {
    +cropCode
    +name
    +category
    +ownerName
    +status
    +cropCode
  }
  class AgricultureMarketplaceInputUsage {
    +inputUsageCode
    +name
    +category
    +ownerName
    +status
    +usageNo
  }
  class AgricultureMarketplaceEquipment {
    +equipmentCode
    +name
    +category
    +ownerName
    +status
    +equipmentCode
  }
  class AgricultureMarketplaceYieldReport {
    +yieldReportCode
    +name
    +category
    +ownerName
    +status
    +reportNo
  }
  class AuditLog {
    +id
    +action
    +entity
    +createdAt
  }
  AgricultureMarketplaceFarm --> AgricultureMarketplaceCrop
  AgricultureMarketplaceFarm --> AgricultureMarketplaceInputUsage
  AgricultureMarketplaceFarm --> AgricultureMarketplaceEquipment
  AgricultureMarketplaceFarm --> AgricultureMarketplaceYieldReport
  User --> AuditLog
```
