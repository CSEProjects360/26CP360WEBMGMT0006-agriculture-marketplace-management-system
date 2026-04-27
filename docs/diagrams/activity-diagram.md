# Activity Diagram

```mermaid
flowchart TD
  Start([Start]) --> Login[Login]
  Login --> Valid{Valid user?}
  Valid -- No --> Error[Show error]
  Error --> Login
  Valid -- Yes --> Dashboard[Open dashboard]
  Dashboard --> Manage[Manage Agriculture Marketplace Farms]
  Manage --> Workflow[Run Plan Crop Cycle]
  Workflow --> Report[View reports]
  Report --> Logout[Logout]
  Logout --> End([End])
```
