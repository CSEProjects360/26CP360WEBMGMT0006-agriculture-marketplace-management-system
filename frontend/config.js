window.PROJECT_CONFIG = {
  "projectName": "agriculture-marketplace-management-system",
  "displayName": "Agriculture Marketplace",
  "shortDescription": "Agriculture Marketplace for agriculture management workflows, dashboard tracking, domain records, reports, and audit history.",
  "longDescription": "A student-ready agriculture marketplace generated from the management template with domain modules, seed data, reports, Swagger docs, Docker support, screenshots, viva questions, PPT content, and submission documentation.",
  "targetUsers": [
    "Farm Admin",
    "Field Officer",
    "Farmer",
    "Supply Coordinator"
  ],
  "useCases": [
    "Manage agriculture marketplace farms for Agriculture Marketplace",
    "Track agriculture marketplace crops and operational ownership",
    "Run plan crop cycle workflow",
    "Generate agriculture marketplace reports and audit history"
  ],
  "projectCategory": "web",
  "projectCategoryName": "Web Application",
  "category": "Management",
  "layoutVariant": "process-board",
  "visualIdentity": {
    "icon": "Sprout",
    "heroTitle": "Agriculture Marketplace Workspace",
    "heroSubtitle": "Agriculture Marketplace workspace for agriculture marketplace farms, agriculture marketplace crops, agriculture marketplace input usage, agriculture marketplace equipment, guided workflows, reports, and audit history.",
    "vectorTitle": "Agriculture Marketplace vector dashboard",
    "vectorMotifs": [
      "Agriculture Marketplace Farms",
      "Agriculture Marketplace Crops",
      "Agriculture Marketplace Input Usage",
      "Agriculture Marketplace Equipment",
      "Agriculture Marketplace Yield Reports"
    ],
    "badge": "AgriTech Major Project",
    "vectorStyle": "agriculture-dashboard"
  },
  "sidebarGroups": [
    {
      "group": "Farm Operations",
      "items": [
        {
          "label": "Dashboard",
          "icon": "Sprout",
          "route": "/dashboard",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 1
        },
        {
          "label": "Agriculture Marketplace Farms",
          "icon": "MapPinned",
          "route": "/agriculture-marketplace-farms",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 2
        },
        {
          "label": "Agriculture Marketplace Crops",
          "icon": "Wheat",
          "route": "/agriculture-marketplace-crops",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 3
        },
        {
          "label": "Agriculture Marketplace Input Usage",
          "icon": "PackagePlus",
          "route": "/agriculture-marketplace-input-usage",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 4
        },
        {
          "label": "Agriculture Marketplace Equipment",
          "icon": "Tractor",
          "route": "/agriculture-marketplace-equipment",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 5
        },
        {
          "label": "Agriculture Marketplace Yield Reports",
          "icon": "ChartColumn",
          "route": "/agriculture-marketplace-yield-reports",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 6
        },
        {
          "label": "Plan Crop Cycle",
          "icon": "Droplets",
          "route": "/agriculture-marketplace-workflows/plan-crop-cycle",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 7
        },
        {
          "label": "Record Field Activity",
          "icon": "Droplets",
          "route": "/agriculture-marketplace-workflows/record-field-activity",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 8
        },
        {
          "label": "Close Harvest Report",
          "icon": "Droplets",
          "route": "/agriculture-marketplace-workflows/close-harvest-report",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 9
        },
        {
          "label": "Reports",
          "icon": "ChartColumnIncreasing",
          "route": "/reports",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 10
        },
        {
          "label": "Audit Trail",
          "icon": "History",
          "route": "/audit-logs",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 11
        }
      ]
    }
  ],
  "entities": [
    {
      "name": "AgricultureMarketplaceFarm",
      "plural": "Agriculture Marketplace Farms",
      "route": "/agriculture-marketplace-farms",
      "icon": "MapPinned",
      "fields": [
        {
          "name": "farmCode",
          "label": "Agriculture Marketplace Farm Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Agriculture Marketplace Farm Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Agriculture Marketplace Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Agriculture Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Agriculture Marketplace Farm Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "farmCode",
          "label": "Agriculture Marketplace Farm Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "location",
          "label": "Agriculture Marketplace Location",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "area",
          "label": "Agriculture Marketplace Area",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Agriculture Marketplace Farms",
        "createAction": "Add Agriculture Marketplace Farm",
        "intro": "Agriculture Marketplace uses agriculture marketplace farms to handle agriculture marketplace operations with domain-specific tracking.",
        "searchPlaceholder": "Search agriculture marketplace farms by code, name, category, owner, or status...",
        "emptyState": "No agriculture marketplace farms have been added yet.",
        "successMessage": "Agriculture Marketplace Farm saved successfully.",
        "validationMessage": "Please enter valid agriculture marketplace farms details."
      },
      "seed": [
        {
          "farmCode": "AMF-2026-0001",
          "name": "Aarav Sharma",
          "category": "Agriculture Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "location": "Pune",
          "area": "Pune",
          "title": "Agriculture Marketplace Irrigation Schedule"
        },
        {
          "farmCode": "AMF-2026-0002",
          "name": "Diya Patel",
          "category": "Agriculture Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "location": "Mumbai",
          "area": "Mumbai",
          "title": "Agriculture Marketplace Soil Test Report"
        },
        {
          "farmCode": "AMF-2026-0003",
          "name": "Rohan Mehta",
          "category": "Agriculture Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "location": "Bengaluru",
          "area": "Bengaluru",
          "title": "Agriculture Marketplace Dairy Batch"
        },
        {
          "farmCode": "AMF-2026-0004",
          "name": "Ananya Rao",
          "category": "Agriculture Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "location": "Hyderabad",
          "area": "Hyderabad",
          "title": "Agriculture Marketplace Wheat Crop Cycle"
        },
        {
          "farmCode": "AMF-2026-0005",
          "name": "Kabir Singh",
          "category": "Agriculture Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "location": "Ahmedabad",
          "area": "Ahmedabad",
          "title": "Agriculture Marketplace Irrigation Schedule"
        },
        {
          "farmCode": "AMF-2026-0006",
          "name": "Isha Nair",
          "category": "Agriculture Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "location": "Jaipur",
          "area": "Jaipur",
          "title": "Agriculture Marketplace Soil Test Report"
        },
        {
          "farmCode": "AMF-2026-0007",
          "name": "Arjun Verma",
          "category": "Agriculture Review",
          "ownerName": "Arjun Verma",
          "status": "Active",
          "location": "Chennai",
          "area": "Chennai",
          "title": "Agriculture Marketplace Dairy Batch"
        },
        {
          "farmCode": "AMF-2026-0008",
          "name": "Meera Iyer",
          "category": "Agriculture Support",
          "ownerName": "Meera Iyer",
          "status": "Pending Review",
          "location": "Kochi",
          "area": "Kochi",
          "title": "Agriculture Marketplace Wheat Crop Cycle"
        },
        {
          "farmCode": "AMF-2026-0009",
          "name": "Vivaan Joshi",
          "category": "Agriculture Operations",
          "ownerName": "Vivaan Joshi",
          "status": "Approved",
          "location": "Indore",
          "area": "Indore",
          "title": "Agriculture Marketplace Irrigation Schedule"
        },
        {
          "farmCode": "AMF-2026-0010",
          "name": "Sara Khan",
          "category": "Agriculture Service",
          "ownerName": "Sara Khan",
          "status": "In Progress",
          "location": "Lucknow",
          "area": "Lucknow",
          "title": "Agriculture Marketplace Soil Test Report"
        }
      ]
    },
    {
      "name": "AgricultureMarketplaceCrop",
      "plural": "Agriculture Marketplace Crops",
      "route": "/agriculture-marketplace-crops",
      "icon": "Wheat",
      "fields": [
        {
          "name": "cropCode",
          "label": "Agriculture Marketplace Crop Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Agriculture Marketplace Crop Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Agriculture Marketplace Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Agriculture Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Agriculture Marketplace Crop Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "cropCode",
          "label": "Agriculture Marketplace Crop Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "season",
          "label": "Agriculture Marketplace Season",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "cropStage",
          "label": "Agriculture Marketplace Crop Stage",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "relationships": [],
      "page": {
        "title": "Agriculture Marketplace Crops",
        "createAction": "Manage Agriculture Marketplace Crop",
        "intro": "Agriculture Marketplace uses agriculture marketplace crops to handle agriculture marketplace operations with domain-specific tracking.",
        "searchPlaceholder": "Search agriculture marketplace crops by code, name, category, owner, or status...",
        "emptyState": "No agriculture marketplace crops have been added yet.",
        "successMessage": "Agriculture Marketplace Crop saved successfully.",
        "validationMessage": "Please enter valid agriculture marketplace crops details."
      },
      "seed": [
        {
          "cropCode": "AMC-2026-0001",
          "name": "Aarav Sharma",
          "category": "Agriculture Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "season": "Pending",
          "cropStage": "Active",
          "title": "Agriculture Marketplace Irrigation Schedule"
        },
        {
          "cropCode": "AMC-2026-0002",
          "name": "Diya Patel",
          "category": "Agriculture Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "season": "Approved",
          "cropStage": "Pending Review",
          "title": "Agriculture Marketplace Soil Test Report"
        },
        {
          "cropCode": "AMC-2026-0003",
          "name": "Rohan Mehta",
          "category": "Agriculture Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "season": "Closed",
          "cropStage": "Approved",
          "title": "Agriculture Marketplace Dairy Batch"
        },
        {
          "cropCode": "AMC-2026-0004",
          "name": "Ananya Rao",
          "category": "Agriculture Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "season": "Active",
          "cropStage": "In Progress",
          "title": "Agriculture Marketplace Wheat Crop Cycle"
        },
        {
          "cropCode": "AMC-2026-0005",
          "name": "Kabir Singh",
          "category": "Agriculture Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "season": "Pending",
          "cropStage": "Closed",
          "title": "Agriculture Marketplace Irrigation Schedule"
        },
        {
          "cropCode": "AMC-2026-0006",
          "name": "Isha Nair",
          "category": "Agriculture Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "season": "Approved",
          "cropStage": "Escalated",
          "title": "Agriculture Marketplace Soil Test Report"
        }
      ]
    },
    {
      "name": "AgricultureMarketplaceInputUsage",
      "plural": "Agriculture Marketplace Input Usage",
      "route": "/agriculture-marketplace-input-usage",
      "icon": "PackagePlus",
      "fields": [
        {
          "name": "inputUsageCode",
          "label": "Agriculture Marketplace InputUsage Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Agriculture Marketplace InputUsage Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Agriculture Marketplace Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Agriculture Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Agriculture Marketplace InputUsage Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "usageNo",
          "label": "Agriculture Marketplace Usage Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "inputType",
          "label": "Agriculture Marketplace Input Type",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "quantity",
          "label": "Agriculture Marketplace Quantity",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Agriculture Marketplace Input Usage",
        "createAction": "Manage Agriculture Marketplace InputUsage",
        "intro": "Agriculture Marketplace uses agriculture marketplace input usage to handle agriculture marketplace operations with domain-specific tracking.",
        "searchPlaceholder": "Search agriculture marketplace input usage by code, name, category, owner, or status...",
        "emptyState": "No agriculture marketplace input usage have been added yet.",
        "successMessage": "Agriculture Marketplace Input Usage saved successfully.",
        "validationMessage": "Please enter valid agriculture marketplace input usage details."
      },
      "seed": [
        {
          "inputUsageCode": "AMIU-2026-0001",
          "name": "Aarav Sharma",
          "category": "Agriculture Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "usageNo": "AMIU-2026-0001",
          "inputType": "Agriculture Operations",
          "quantity": 14,
          "title": "Agriculture Marketplace Irrigation Schedule"
        },
        {
          "inputUsageCode": "AMIU-2026-0002",
          "name": "Diya Patel",
          "category": "Agriculture Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "usageNo": "AMIU-2026-0002",
          "inputType": "Agriculture Service",
          "quantity": 21,
          "title": "Agriculture Marketplace Soil Test Report"
        },
        {
          "inputUsageCode": "AMIU-2026-0003",
          "name": "Rohan Mehta",
          "category": "Agriculture Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "usageNo": "AMIU-2026-0003",
          "inputType": "Agriculture Review",
          "quantity": 28,
          "title": "Agriculture Marketplace Dairy Batch"
        },
        {
          "inputUsageCode": "AMIU-2026-0004",
          "name": "Ananya Rao",
          "category": "Agriculture Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "usageNo": "AMIU-2026-0004",
          "inputType": "Agriculture Support",
          "quantity": 35,
          "title": "Agriculture Marketplace Wheat Crop Cycle"
        },
        {
          "inputUsageCode": "AMIU-2026-0005",
          "name": "Kabir Singh",
          "category": "Agriculture Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "usageNo": "AMIU-2026-0005",
          "inputType": "Agriculture Operations",
          "quantity": 42,
          "title": "Agriculture Marketplace Irrigation Schedule"
        },
        {
          "inputUsageCode": "AMIU-2026-0006",
          "name": "Isha Nair",
          "category": "Agriculture Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "usageNo": "AMIU-2026-0006",
          "inputType": "Agriculture Service",
          "quantity": 49,
          "title": "Agriculture Marketplace Soil Test Report"
        }
      ]
    },
    {
      "name": "AgricultureMarketplaceEquipment",
      "plural": "Agriculture Marketplace Equipment",
      "route": "/agriculture-marketplace-equipment",
      "icon": "Tractor",
      "fields": [
        {
          "name": "equipmentCode",
          "label": "Agriculture Marketplace Equipment Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Agriculture Marketplace Equipment Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Agriculture Marketplace Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Agriculture Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Agriculture Marketplace Equipment Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "equipmentCode",
          "label": "Agriculture Marketplace Equipment Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "condition",
          "label": "Agriculture Marketplace Condition",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "serviceDate",
          "label": "Agriculture Marketplace Service Date",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Agriculture Marketplace Equipment",
        "createAction": "Manage Agriculture Marketplace Equipment",
        "intro": "Agriculture Marketplace uses agriculture marketplace equipment to handle agriculture marketplace operations with domain-specific tracking.",
        "searchPlaceholder": "Search agriculture marketplace equipment by code, name, category, owner, or status...",
        "emptyState": "No agriculture marketplace equipment have been added yet.",
        "successMessage": "Agriculture Marketplace Equipment saved successfully.",
        "validationMessage": "Please enter valid agriculture marketplace equipment details."
      },
      "seed": [
        {
          "equipmentCode": "AME-2026-0001",
          "name": "Aarav Sharma",
          "category": "Agriculture Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "condition": "Pending",
          "serviceDate": "2026-05-01",
          "title": "Agriculture Marketplace Irrigation Schedule"
        },
        {
          "equipmentCode": "AME-2026-0002",
          "name": "Diya Patel",
          "category": "Agriculture Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "condition": "Approved",
          "serviceDate": "2026-05-02",
          "title": "Agriculture Marketplace Soil Test Report"
        },
        {
          "equipmentCode": "AME-2026-0003",
          "name": "Rohan Mehta",
          "category": "Agriculture Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "condition": "Closed",
          "serviceDate": "2026-05-03",
          "title": "Agriculture Marketplace Dairy Batch"
        },
        {
          "equipmentCode": "AME-2026-0004",
          "name": "Ananya Rao",
          "category": "Agriculture Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "condition": "Active",
          "serviceDate": "2026-05-04",
          "title": "Agriculture Marketplace Wheat Crop Cycle"
        },
        {
          "equipmentCode": "AME-2026-0005",
          "name": "Kabir Singh",
          "category": "Agriculture Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "condition": "Pending",
          "serviceDate": "2026-05-05",
          "title": "Agriculture Marketplace Irrigation Schedule"
        },
        {
          "equipmentCode": "AME-2026-0006",
          "name": "Isha Nair",
          "category": "Agriculture Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "condition": "Approved",
          "serviceDate": "2026-05-06",
          "title": "Agriculture Marketplace Soil Test Report"
        }
      ]
    },
    {
      "name": "AgricultureMarketplaceYieldReport",
      "plural": "Agriculture Marketplace Yield Reports",
      "route": "/agriculture-marketplace-yield-reports",
      "icon": "ChartColumn",
      "fields": [
        {
          "name": "yieldReportCode",
          "label": "Agriculture Marketplace YieldReport Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Agriculture Marketplace YieldReport Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Agriculture Marketplace Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Agriculture Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Agriculture Marketplace YieldReport Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "reportNo",
          "label": "Agriculture Marketplace Report Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "yieldQty",
          "label": "Agriculture Marketplace Yield Quantity",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "harvestDate",
          "label": "Agriculture Marketplace Harvest Date",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Agriculture Marketplace Yield Reports",
        "createAction": "Manage Agriculture Marketplace YieldReport",
        "intro": "Agriculture Marketplace uses agriculture marketplace yield reports to handle agriculture marketplace operations with domain-specific tracking.",
        "searchPlaceholder": "Search agriculture marketplace yield reports by code, name, category, owner, or status...",
        "emptyState": "No agriculture marketplace yield reports have been added yet.",
        "successMessage": "Agriculture Marketplace Yield Report saved successfully.",
        "validationMessage": "Please enter valid agriculture marketplace yield reports details."
      },
      "seed": [
        {
          "yieldReportCode": "AMYR-2026-0001",
          "name": "Aarav Sharma",
          "category": "Agriculture Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "reportNo": "AMYR-2026-0001",
          "yieldQty": 14,
          "harvestDate": "2026-05-01",
          "title": "Agriculture Marketplace Irrigation Schedule"
        },
        {
          "yieldReportCode": "AMYR-2026-0002",
          "name": "Diya Patel",
          "category": "Agriculture Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "reportNo": "AMYR-2026-0002",
          "yieldQty": 21,
          "harvestDate": "2026-05-02",
          "title": "Agriculture Marketplace Soil Test Report"
        },
        {
          "yieldReportCode": "AMYR-2026-0003",
          "name": "Rohan Mehta",
          "category": "Agriculture Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "reportNo": "AMYR-2026-0003",
          "yieldQty": 28,
          "harvestDate": "2026-05-03",
          "title": "Agriculture Marketplace Dairy Batch"
        },
        {
          "yieldReportCode": "AMYR-2026-0004",
          "name": "Ananya Rao",
          "category": "Agriculture Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "reportNo": "AMYR-2026-0004",
          "yieldQty": 35,
          "harvestDate": "2026-05-04",
          "title": "Agriculture Marketplace Wheat Crop Cycle"
        },
        {
          "yieldReportCode": "AMYR-2026-0005",
          "name": "Kabir Singh",
          "category": "Agriculture Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "reportNo": "AMYR-2026-0005",
          "yieldQty": 42,
          "harvestDate": "2026-05-05",
          "title": "Agriculture Marketplace Irrigation Schedule"
        },
        {
          "yieldReportCode": "AMYR-2026-0006",
          "name": "Isha Nair",
          "category": "Agriculture Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "reportNo": "AMYR-2026-0006",
          "yieldQty": 49,
          "harvestDate": "2026-05-06",
          "title": "Agriculture Marketplace Soil Test Report"
        }
      ]
    }
  ],
  "workflows": [
    {
      "name": "PlanCropCycle",
      "label": "Plan Crop Cycle",
      "description": "Plan Crop Cycle for agriculture marketplace with clear steps, ownership, and audit-ready status updates.",
      "route": "/agriculture-marketplace-workflows/plan-crop-cycle",
      "steps": [
        "Select Farm",
        "Choose Crop",
        "Set Season",
        "Assign Inputs"
      ],
      "actions": [
        "Select Farm",
        "Choose Crop",
        "Set Season",
        "Assign Inputs"
      ],
      "serviceMethod": "planCropCycle",
      "pluginHook": "generateWorkflowActions"
    },
    {
      "name": "RecordFieldActivity",
      "label": "Record Field Activity",
      "description": "Record Field Activity for agriculture marketplace with clear steps, ownership, and audit-ready status updates.",
      "route": "/agriculture-marketplace-workflows/record-field-activity",
      "steps": [
        "Select Crop",
        "Add Input Usage",
        "Update Stage",
        "Save Activity"
      ],
      "actions": [
        "Select Crop",
        "Add Input Usage",
        "Update Stage",
        "Save Activity"
      ],
      "serviceMethod": "recordFieldActivity",
      "pluginHook": "generateWorkflowActions"
    },
    {
      "name": "CloseHarvestReport",
      "label": "Close Harvest Report",
      "description": "Close Harvest Report for agriculture marketplace with clear steps, ownership, and audit-ready status updates.",
      "route": "/agriculture-marketplace-workflows/close-harvest-report",
      "steps": [
        "Capture Yield",
        "Record Storage",
        "Review Profit",
        "Publish Report"
      ],
      "actions": [
        "Capture Yield",
        "Record Storage",
        "Review Profit",
        "Publish Report"
      ],
      "serviceMethod": "closeHarvestReport",
      "pluginHook": "generateWorkflowActions"
    }
  ],
  "pluginHooks": [
    "beforeCreateEntity",
    "afterCreateEntity",
    "calculateDerivedFields",
    "generateWorkflowActions",
    "seedDomainData"
  ],
  "theme": {
    "accent": "agriculture-agriculture-marketplace",
    "sidebarTitle": "Agriculture Marketplace for agriculture management workflows, dashboard tracking, domain records, reports, and audit history."
  },
  "themeConfig": {
    "projectName": "agriculture-marketplace-management-system",
    "displayName": "Agriculture Marketplace",
    "domain": "agriculture-agriculture-marketplace",
    "designTemplateId": "agriculture-process-board",
    "designTemplateName": "Agriculture Marketplace Process Board",
    "style": "agriculture-major-project",
    "styleDescription": "Agriculture Marketplace layout with agriculture-dashboard visuals and domain-specific controls.",
    "colors": {
      "primary": "#15803d",
      "accent": "#ca8a04",
      "background": "#f7fee7",
      "surface": "#ffffff",
      "muted": "#d9f99d",
      "text": "#111827"
    },
    "radius": "10px",
    "density": "comfortable",
    "vector": "agriculture-dashboard",
    "vectorFamily": "agriculture-agriculture-marketplace",
    "illustration": {
      "title": "Agriculture Marketplace visual",
      "motifs": [
        "Agriculture Marketplace Farms",
        "Agriculture Marketplace Crops",
        "Agriculture Marketplace Input Usage",
        "Agriculture Marketplace Equipment"
      ]
    },
    "sidebarVariant": "process-board",
    "cardStyle": "insight-panel",
    "layout": {
      "variant": "process-board"
    }
  },
  "dashboardTitle": "Agriculture Marketplace Command Center",
  "dashboardIntro": "Agriculture Marketplace shows agriculture marketplace farms, agriculture marketplace crops, agriculture marketplace input usage, agriculture marketplace equipment, workflows, alerts, and reports.",
  "workflowPanelTitle": "Agriculture Marketplace Workflow Board",
  "tableSearchPlaceholder": "Search agriculture marketplace farms, agriculture marketplace crops, agriculture marketplace input usage...",
  "emptyState": "No agriculture marketplace farms found for this filter.",
  "navigationLabels": [
    {
      "to": "/dashboard",
      "label": "Dashboard",
      "icon": "Sprout",
      "group": "Farm Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/agriculture-marketplace-farms",
      "label": "Agriculture Marketplace Farms",
      "icon": "MapPinned",
      "group": "Farm Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/agriculture-marketplace-crops",
      "label": "Agriculture Marketplace Crops",
      "icon": "Wheat",
      "group": "Farm Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/agriculture-marketplace-input-usage",
      "label": "Agriculture Marketplace Input Usage",
      "icon": "PackagePlus",
      "group": "Farm Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/agriculture-marketplace-equipment",
      "label": "Agriculture Marketplace Equipment",
      "icon": "Tractor",
      "group": "Farm Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/agriculture-marketplace-yield-reports",
      "label": "Agriculture Marketplace Yield Reports",
      "icon": "ChartColumn",
      "group": "Farm Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/agriculture-marketplace-workflows/plan-crop-cycle",
      "label": "Plan Crop Cycle",
      "icon": "Droplets",
      "group": "Farm Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/agriculture-marketplace-workflows/record-field-activity",
      "label": "Record Field Activity",
      "icon": "Droplets",
      "group": "Farm Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/agriculture-marketplace-workflows/close-harvest-report",
      "label": "Close Harvest Report",
      "icon": "Droplets",
      "group": "Farm Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/reports",
      "label": "Reports",
      "icon": "ChartColumnIncreasing",
      "group": "Farm Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/audit-logs",
      "label": "Audit Trail",
      "icon": "History",
      "group": "Farm Operations",
      "roles": [
        "admin",
        "operator"
      ]
    }
  ],
  "dashboardCards": [
    {
      "key": "domain:AgricultureMarketplaceFarm",
      "title": "Total Farms",
      "helper": "count metric from AgricultureMarketplaceFarm",
      "sourceEntity": "AgricultureMarketplaceFarm",
      "metric": "count",
      "value": "30"
    },
    {
      "key": "domain:AgricultureMarketplaceCrop",
      "title": "Active Crops",
      "helper": "pendingCount metric from AgricultureMarketplaceCrop",
      "sourceEntity": "AgricultureMarketplaceCrop",
      "metric": "pendingCount",
      "value": "25"
    },
    {
      "key": "domain:AgricultureMarketplaceInputUsage",
      "title": "Input Usage",
      "helper": "sumValue metric from AgricultureMarketplaceInputUsage",
      "sourceEntity": "AgricultureMarketplaceInputUsage",
      "metric": "sumValue",
      "value": "22"
    },
    {
      "key": "domain:AgricultureMarketplaceEquipment",
      "title": "Yield Reports",
      "helper": "todayCount metric from AgricultureMarketplaceEquipment",
      "sourceEntity": "AgricultureMarketplaceEquipment",
      "metric": "todayCount",
      "value": "32"
    }
  ],
  "domainModules": [
    {
      "title": "Agriculture Marketplace Farms",
      "description": "Agriculture Marketplace Farms module with Agriculture Marketplace Farm Code, Agriculture Marketplace Farm Name, Agriculture Marketplace Category, Agriculture Management Owner.",
      "metric": "19",
      "tone": "blue"
    },
    {
      "title": "Agriculture Marketplace Crops",
      "description": "Agriculture Marketplace Crops module with Agriculture Marketplace Crop Code, Agriculture Marketplace Crop Name, Agriculture Marketplace Category, Agriculture Management Owner.",
      "metric": "33",
      "tone": "emerald"
    },
    {
      "title": "Agriculture Marketplace Input Usage",
      "description": "Agriculture Marketplace Input Usage module with Agriculture Marketplace InputUsage Code, Agriculture Marketplace InputUsage Name, Agriculture Marketplace Category, Agriculture Management Owner.",
      "metric": "18",
      "tone": "amber"
    },
    {
      "title": "Agriculture Marketplace Equipment",
      "description": "Agriculture Marketplace Equipment module with Agriculture Marketplace Equipment Code, Agriculture Marketplace Equipment Name, Agriculture Marketplace Category, Agriculture Management Owner.",
      "metric": "33",
      "tone": "rose"
    },
    {
      "title": "Agriculture Marketplace Yield Reports",
      "description": "Agriculture Marketplace Yield Reports module with Agriculture Marketplace YieldReport Code, Agriculture Marketplace YieldReport Name, Agriculture Marketplace Category, Agriculture Management Owner.",
      "metric": "18",
      "tone": "violet"
    }
  ],
  "workflowSteps": [
    "Select Farm",
    "Choose Crop",
    "Set Season",
    "Assign Inputs"
  ],
  "quickActions": [
    "Plan Crop Cycle",
    "Record Field Activity",
    "Close Harvest Report"
  ],
  "insightPanels": [
    {
      "title": "Plan Crop Cycle",
      "value": "11",
      "description": "Plan Crop Cycle for agriculture marketplace with clear steps, ownership, and audit-ready status updates."
    },
    {
      "title": "Record Field Activity",
      "value": "5",
      "description": "Record Field Activity for agriculture marketplace with clear steps, ownership, and audit-ready status updates."
    },
    {
      "title": "Close Harvest Report",
      "value": "7",
      "description": "Close Harvest Report for agriculture marketplace with clear steps, ownership, and audit-ready status updates."
    }
  ],
  "formSchema": [
    {
      "name": "farmCode",
      "label": "Agriculture Marketplace Farm Code",
      "type": "string",
      "required": true,
      "table": true,
      "form": true,
      "unique": true
    },
    {
      "name": "name",
      "label": "Agriculture Marketplace Farm Name",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "category",
      "label": "Agriculture Marketplace Category",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "ownerName",
      "label": "Agriculture Management Owner",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "status",
      "label": "Agriculture Marketplace Farm Status",
      "type": "select",
      "required": true,
      "table": true,
      "form": true,
      "options": [
        "Active",
        "Pending Review",
        "Approved",
        "Closed"
      ]
    },
    {
      "name": "farmCode",
      "label": "Agriculture Marketplace Farm Code",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "location",
      "label": "Agriculture Marketplace Location",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "area",
      "label": "Agriculture Marketplace Area",
      "type": "number",
      "required": true,
      "table": true,
      "form": true
    }
  ],
  "recordPage": {
    "entityName": "AgricultureMarketplaceFarm",
    "title": "Agriculture Marketplace Farms",
    "route": "/agriculture-marketplace-farms",
    "createAction": "Add Agriculture Marketplace Farm",
    "intro": "Agriculture Marketplace uses agriculture marketplace farms to handle agriculture marketplace operations with domain-specific tracking.",
    "searchPlaceholder": "Search agriculture marketplace farms by code, name, category, owner, or status...",
    "emptyState": "No agriculture marketplace farms have been added yet.",
    "fields": [
      {
        "name": "farmCode",
        "label": "Agriculture Marketplace Farm Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true,
        "unique": true
      },
      {
        "name": "name",
        "label": "Agriculture Marketplace Farm Name",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "category",
        "label": "Agriculture Marketplace Category",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "ownerName",
        "label": "Agriculture Management Owner",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "status",
        "label": "Agriculture Marketplace Farm Status",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending Review",
          "Approved",
          "Closed"
        ]
      },
      {
        "name": "farmCode",
        "label": "Agriculture Marketplace Farm Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "location",
        "label": "Agriculture Marketplace Location",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "area",
        "label": "Agriculture Marketplace Area",
        "type": "number",
        "required": true,
        "table": true,
        "form": true
      }
    ],
    "columns": [
      {
        "key": "farmCode",
        "label": "Agriculture Marketplace Farm Code"
      },
      {
        "key": "name",
        "label": "Agriculture Marketplace Farm Name"
      },
      {
        "key": "category",
        "label": "Agriculture Marketplace Category"
      },
      {
        "key": "ownerName",
        "label": "Agriculture Management Owner"
      },
      {
        "key": "status",
        "label": "Agriculture Marketplace Farm Status"
      },
      {
        "key": "farmCode",
        "label": "Agriculture Marketplace Farm Code"
      },
      {
        "key": "location",
        "label": "Agriculture Marketplace Location"
      },
      {
        "key": "area",
        "label": "Agriculture Marketplace Area"
      }
    ]
  },
  "transactionPage": {
    "entityName": "AgricultureMarketplaceCrop",
    "title": "Agriculture Marketplace Crops",
    "route": "/agriculture-marketplace-crops",
    "createAction": "Manage Agriculture Marketplace Crop",
    "intro": "Agriculture Marketplace uses agriculture marketplace crops to handle agriculture marketplace operations with domain-specific tracking.",
    "searchPlaceholder": "Search agriculture marketplace crops by code, name, category, owner, or status...",
    "emptyState": "No agriculture marketplace crops have been added yet.",
    "fields": [
      {
        "name": "cropCode",
        "label": "Agriculture Marketplace Crop Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true,
        "unique": true
      },
      {
        "name": "name",
        "label": "Agriculture Marketplace Crop Name",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "category",
        "label": "Agriculture Marketplace Category",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "ownerName",
        "label": "Agriculture Management Owner",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "status",
        "label": "Agriculture Marketplace Crop Status",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending Review",
          "Approved",
          "Closed"
        ]
      },
      {
        "name": "cropCode",
        "label": "Agriculture Marketplace Crop Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "season",
        "label": "Agriculture Marketplace Season",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending",
          "Approved",
          "Closed"
        ]
      },
      {
        "name": "cropStage",
        "label": "Agriculture Marketplace Crop Stage",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending",
          "Approved",
          "Closed"
        ]
      }
    ],
    "columns": [
      {
        "key": "cropCode",
        "label": "Agriculture Marketplace Crop Code"
      },
      {
        "key": "name",
        "label": "Agriculture Marketplace Crop Name"
      },
      {
        "key": "category",
        "label": "Agriculture Marketplace Category"
      },
      {
        "key": "ownerName",
        "label": "Agriculture Management Owner"
      },
      {
        "key": "status",
        "label": "Agriculture Marketplace Crop Status"
      },
      {
        "key": "cropCode",
        "label": "Agriculture Marketplace Crop Code"
      },
      {
        "key": "season",
        "label": "Agriculture Marketplace Season"
      },
      {
        "key": "cropStage",
        "label": "Agriculture Marketplace Crop Stage"
      }
    ]
  },
  "entityPages": {
    "AgricultureMarketplaceFarm": {
      "entityName": "AgricultureMarketplaceFarm",
      "title": "Agriculture Marketplace Farms",
      "route": "/agriculture-marketplace-farms",
      "createAction": "Add Agriculture Marketplace Farm",
      "intro": "Agriculture Marketplace uses agriculture marketplace farms to handle agriculture marketplace operations with domain-specific tracking.",
      "searchPlaceholder": "Search agriculture marketplace farms by code, name, category, owner, or status...",
      "emptyState": "No agriculture marketplace farms have been added yet.",
      "fields": [
        {
          "name": "farmCode",
          "label": "Agriculture Marketplace Farm Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Agriculture Marketplace Farm Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Agriculture Marketplace Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Agriculture Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Agriculture Marketplace Farm Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "farmCode",
          "label": "Agriculture Marketplace Farm Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "location",
          "label": "Agriculture Marketplace Location",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "area",
          "label": "Agriculture Marketplace Area",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "farmCode",
          "label": "Agriculture Marketplace Farm Code"
        },
        {
          "key": "name",
          "label": "Agriculture Marketplace Farm Name"
        },
        {
          "key": "category",
          "label": "Agriculture Marketplace Category"
        },
        {
          "key": "ownerName",
          "label": "Agriculture Management Owner"
        },
        {
          "key": "status",
          "label": "Agriculture Marketplace Farm Status"
        },
        {
          "key": "farmCode",
          "label": "Agriculture Marketplace Farm Code"
        },
        {
          "key": "location",
          "label": "Agriculture Marketplace Location"
        },
        {
          "key": "area",
          "label": "Agriculture Marketplace Area"
        }
      ]
    },
    "AgricultureMarketplaceCrop": {
      "entityName": "AgricultureMarketplaceCrop",
      "title": "Agriculture Marketplace Crops",
      "route": "/agriculture-marketplace-crops",
      "createAction": "Manage Agriculture Marketplace Crop",
      "intro": "Agriculture Marketplace uses agriculture marketplace crops to handle agriculture marketplace operations with domain-specific tracking.",
      "searchPlaceholder": "Search agriculture marketplace crops by code, name, category, owner, or status...",
      "emptyState": "No agriculture marketplace crops have been added yet.",
      "fields": [
        {
          "name": "cropCode",
          "label": "Agriculture Marketplace Crop Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Agriculture Marketplace Crop Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Agriculture Marketplace Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Agriculture Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Agriculture Marketplace Crop Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "cropCode",
          "label": "Agriculture Marketplace Crop Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "season",
          "label": "Agriculture Marketplace Season",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "cropStage",
          "label": "Agriculture Marketplace Crop Stage",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "columns": [
        {
          "key": "cropCode",
          "label": "Agriculture Marketplace Crop Code"
        },
        {
          "key": "name",
          "label": "Agriculture Marketplace Crop Name"
        },
        {
          "key": "category",
          "label": "Agriculture Marketplace Category"
        },
        {
          "key": "ownerName",
          "label": "Agriculture Management Owner"
        },
        {
          "key": "status",
          "label": "Agriculture Marketplace Crop Status"
        },
        {
          "key": "cropCode",
          "label": "Agriculture Marketplace Crop Code"
        },
        {
          "key": "season",
          "label": "Agriculture Marketplace Season"
        },
        {
          "key": "cropStage",
          "label": "Agriculture Marketplace Crop Stage"
        }
      ]
    },
    "AgricultureMarketplaceInputUsage": {
      "entityName": "AgricultureMarketplaceInputUsage",
      "title": "Agriculture Marketplace Input Usage",
      "route": "/agriculture-marketplace-input-usage",
      "createAction": "Manage Agriculture Marketplace InputUsage",
      "intro": "Agriculture Marketplace uses agriculture marketplace input usage to handle agriculture marketplace operations with domain-specific tracking.",
      "searchPlaceholder": "Search agriculture marketplace input usage by code, name, category, owner, or status...",
      "emptyState": "No agriculture marketplace input usage have been added yet.",
      "fields": [
        {
          "name": "inputUsageCode",
          "label": "Agriculture Marketplace InputUsage Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Agriculture Marketplace InputUsage Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Agriculture Marketplace Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Agriculture Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Agriculture Marketplace InputUsage Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "usageNo",
          "label": "Agriculture Marketplace Usage Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "inputType",
          "label": "Agriculture Marketplace Input Type",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "quantity",
          "label": "Agriculture Marketplace Quantity",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "inputUsageCode",
          "label": "Agriculture Marketplace InputUsage Code"
        },
        {
          "key": "name",
          "label": "Agriculture Marketplace InputUsage Name"
        },
        {
          "key": "category",
          "label": "Agriculture Marketplace Category"
        },
        {
          "key": "ownerName",
          "label": "Agriculture Management Owner"
        },
        {
          "key": "status",
          "label": "Agriculture Marketplace InputUsage Status"
        },
        {
          "key": "usageNo",
          "label": "Agriculture Marketplace Usage Number"
        },
        {
          "key": "inputType",
          "label": "Agriculture Marketplace Input Type"
        },
        {
          "key": "quantity",
          "label": "Agriculture Marketplace Quantity"
        }
      ]
    },
    "AgricultureMarketplaceEquipment": {
      "entityName": "AgricultureMarketplaceEquipment",
      "title": "Agriculture Marketplace Equipment",
      "route": "/agriculture-marketplace-equipment",
      "createAction": "Manage Agriculture Marketplace Equipment",
      "intro": "Agriculture Marketplace uses agriculture marketplace equipment to handle agriculture marketplace operations with domain-specific tracking.",
      "searchPlaceholder": "Search agriculture marketplace equipment by code, name, category, owner, or status...",
      "emptyState": "No agriculture marketplace equipment have been added yet.",
      "fields": [
        {
          "name": "equipmentCode",
          "label": "Agriculture Marketplace Equipment Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Agriculture Marketplace Equipment Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Agriculture Marketplace Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Agriculture Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Agriculture Marketplace Equipment Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "equipmentCode",
          "label": "Agriculture Marketplace Equipment Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "condition",
          "label": "Agriculture Marketplace Condition",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "serviceDate",
          "label": "Agriculture Marketplace Service Date",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "equipmentCode",
          "label": "Agriculture Marketplace Equipment Code"
        },
        {
          "key": "name",
          "label": "Agriculture Marketplace Equipment Name"
        },
        {
          "key": "category",
          "label": "Agriculture Marketplace Category"
        },
        {
          "key": "ownerName",
          "label": "Agriculture Management Owner"
        },
        {
          "key": "status",
          "label": "Agriculture Marketplace Equipment Status"
        },
        {
          "key": "equipmentCode",
          "label": "Agriculture Marketplace Equipment Code"
        },
        {
          "key": "condition",
          "label": "Agriculture Marketplace Condition"
        },
        {
          "key": "serviceDate",
          "label": "Agriculture Marketplace Service Date"
        }
      ]
    },
    "AgricultureMarketplaceYieldReport": {
      "entityName": "AgricultureMarketplaceYieldReport",
      "title": "Agriculture Marketplace Yield Reports",
      "route": "/agriculture-marketplace-yield-reports",
      "createAction": "Manage Agriculture Marketplace YieldReport",
      "intro": "Agriculture Marketplace uses agriculture marketplace yield reports to handle agriculture marketplace operations with domain-specific tracking.",
      "searchPlaceholder": "Search agriculture marketplace yield reports by code, name, category, owner, or status...",
      "emptyState": "No agriculture marketplace yield reports have been added yet.",
      "fields": [
        {
          "name": "yieldReportCode",
          "label": "Agriculture Marketplace YieldReport Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Agriculture Marketplace YieldReport Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Agriculture Marketplace Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Agriculture Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Agriculture Marketplace YieldReport Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "reportNo",
          "label": "Agriculture Marketplace Report Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "yieldQty",
          "label": "Agriculture Marketplace Yield Quantity",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "harvestDate",
          "label": "Agriculture Marketplace Harvest Date",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "yieldReportCode",
          "label": "Agriculture Marketplace YieldReport Code"
        },
        {
          "key": "name",
          "label": "Agriculture Marketplace YieldReport Name"
        },
        {
          "key": "category",
          "label": "Agriculture Marketplace Category"
        },
        {
          "key": "ownerName",
          "label": "Agriculture Management Owner"
        },
        {
          "key": "status",
          "label": "Agriculture Marketplace YieldReport Status"
        },
        {
          "key": "reportNo",
          "label": "Agriculture Marketplace Report Number"
        },
        {
          "key": "yieldQty",
          "label": "Agriculture Marketplace Yield Quantity"
        },
        {
          "key": "harvestDate",
          "label": "Agriculture Marketplace Harvest Date"
        }
      ]
    }
  },
  "reportSections": [
    {
      "heading": "Project Overview",
      "description": "A student-ready agriculture marketplace generated from the management template with domain modules, seed data, reports, Swagger docs, Docker support, screenshots, viva questions, PPT content, and submission documentation."
    },
    {
      "heading": "Demo Use Cases",
      "description": "Manage agriculture marketplace farms for Agriculture Marketplace, Track agriculture marketplace crops and operational ownership, Run plan crop cycle workflow, Generate agriculture marketplace reports and audit history"
    },
    {
      "heading": "Learning Outcomes",
      "description": "Agriculture Marketplace domain modelling, Agriculture Management CRUD and dashboard design, Agriculture Marketplace workflow automation, Student-ready documentation, screenshots, and Docker deployment"
    }
  ],
  "docs": {
    "problemStatement": "Agriculture Marketplace needs a focused system for agriculture marketplace farms, agriculture marketplace crops, agriculture marketplace input usage, agriculture marketplace equipment, workflows, reports, and audit visibility instead of manual spreadsheets.",
    "learningOutcomes": [
      "Agriculture Marketplace domain modelling",
      "Agriculture Management CRUD and dashboard design",
      "Agriculture Marketplace workflow automation",
      "Student-ready documentation, screenshots, and Docker deployment"
    ]
  },
  "frontendType": "html-tailwind",
  "frontendName": "HTML + Tailwind",
  "frontendMode": "pure-html"
};

window.API_URL = 'http://localhost:18080/api';
