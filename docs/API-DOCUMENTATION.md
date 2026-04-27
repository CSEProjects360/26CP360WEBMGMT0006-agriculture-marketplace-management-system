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
