# Assessment Management System

A comprehensive fullstack assessment management system built with React (Vite) and Node.js/Express. This system allows users to authenticate, manage health assessments, and generate detailed PDF reports based on configurable assessment types.

## 🏗️ System Architecture

### Frontend (React + Vite)

- **Framework**: React 19.1.1 with Vite as build tool
- **Styling**: TailwindCSS 4.1.13 for modern UI components

### Backend (Node.js + Express)

- **Runtime**: Node.js with ES modules
- **Framework**: Express.js for RESTful API
- **Authentication**: JWT-based with HTTP-only cookies
- **PDF Generation**: Puppeteer for dynamic report generation
- **Template Engine**: EJS for HTML templates
- **Security**: CORS enabled, cookie-parser middleware

## 📦 Setup and Installation Instructions

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager

### 1. Clone and Navigate

```bash
git clone <repository-url>
cd ast
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file in the server directory:

```env
JWT_SECRET=your_super_secure_jwt_secret_key_here
PORT=3000
NODE_ENV=development
```

Start the backend server:

```bash
npm run dev  # Development with nodemon
# OR
npm start    # Production mode
```

### 3. Frontend Setup

```bash
cd client
npm install
npm run dev
```

### 4. Access the Application

- Frontend: http://localhost:5173
- Backend API: http://localhost:3000

### 5. Default Test Users

```json
{
  "email": "vis@gmail.com",
  "password": "vis@gmail.com"
}
```

## 🔧 Configuration System Design

The system uses a sophisticated configuration-driven approach for assessment management:

### Core Components

#### 1. **Report Configuration (`reportData.js`)**

```javascript
export const reportConfig = {
  assessment_type_id: {
    templateName: "template_name",
    sections: {
      "Section Name": {
        fields: [
          {
            label: "Display Label",
            path: "data.path.in.json",
            unit: "measurement_unit",
            classification: [
              { range: [min, max], label: "Status", color: "color" },
            ],
          },
        ],
      },
    },
  },
};
```

#### 2. **Data Flow Architecture**

```
Raw Assessment Data → Configuration Mapping → Value Extraction → Classification → Template Rendering → PDF Generation
```

#### 3. **Classification System**

Each field supports multiple classification ranges with:

- **Range**: Numerical boundaries [min, max]
- **Label**: Human-readable status
- **Color**: Visual indicator (green/orange/red)

#### 4. **Template System**

- **Location**: `server/src/Templates/`
- **Engine**: EJS templating
- **Styling**: Inline CSS for PDF compatibility
- **Data Binding**: Dynamic content injection

## 📊 How to Add New Assessment Types

### Step 1: Define Assessment Configuration

Add a new configuration in `server/src/Data/reportData.js`:

```javascript
export const reportConfig = {
  // Existing configurations...

  as_mental_health_01: {
    templateName: "mental_health_report",
    sections: {
      "Cognitive Assessment": {
        fields: [
          {
            label: "Stress Level",
            path: "mentalHealth.stressIndex",
            unit: "points",
            classification: [
              { range: [0, 30], label: "Low Stress", color: "green" },
              { range: [31, 60], label: "Moderate Stress", color: "orange" },
              { range: [61, 100], label: "High Stress", color: "red" },
            ],
          },
          {
            label: "Anxiety Score",
            path: "mentalHealth.anxietyLevel",
            unit: "score",
            classification: [
              { range: [0, 25], label: "Minimal", color: "green" },
              { range: [26, 50], label: "Mild", color: "orange" },
              { range: [51, 100], label: "Severe", color: "red" },
            ],
          },
        ],
      },
      "Behavioral Patterns": {
        fields: [
          {
            label: "Sleep Quality",
            path: "lifestyle.sleepQuality",
            unit: "%",
            classification: [
              { range: [80, 100], label: "Excellent", color: "green" },
              { range: [60, 79], label: "Good", color: "orange" },
              { range: [0, 59], label: "Poor", color: "red" },
            ],
          },
        ],
      },
    },
  },
};
```

### Step 2: Create Assessment Data Structure

Add sample data in `server/src/Data/reportdata.json`:

```json
{
  "assessmentdata": [
    {
      "session_id": "session_002",
      "accuracy": 85,
      "assessment_id": "as_mental_health_01",
      "mentalHealth": {
        "stressIndex": 45,
        "anxietyLevel": 32,
        "depressionScore": 18
      },
      "lifestyle": {
        "sleepQuality": 72,
        "exerciseFrequency": 3,
        "socialInteraction": 8
      }
    }
  ]
}
```

### Step 3: Create Custom Template (Optional)

Create `server/src/Templates/mental_health_report.html`:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Mental Health Assessment Report</title>
    <style>
      body {
        font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
      }
      .mental-health-header {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 20px;
        text-align: center;
      }
      /* Custom styling for mental health reports */
    </style>
  </head>
  <body>
    <div class="mental-health-header">
      <h1>Mental Health Assessment Report</h1>
      <p>Session: <%= sessionId %> | Generated: <%= generatedDate %></p>
    </div>

    <% processedData.forEach(section => { %>
    <!-- Template content with custom mental health styling -->
    <% }); %>
  </body>
</html>
```

## 🗺️ How to Modify Data Field Mappings

### Understanding Path Mapping

The system uses dot notation to extract values from nested JSON structures:

```javascript
// For data structure:
{
  "vitalsMap": {
    "vitals": {
      "heart_rate": 75,
      "bp_sys": 120
    }
  }
}

// Path mapping:
{
  label: "Heart Rate",
  path: "vitalsMap.vitals.heart_rate",  // Extracts: 75
  // ...
}
```

### Common Path Patterns

#### 1. Simple Properties

```javascript
{
  path: "accuracy";
} // → data.accuracy
{
  path: "session_id";
} // → data.session_id
```

#### 2. Nested Objects

```javascript
{
  path: "bodyCompositionData.BMI";
} // → data.bodyCompositionData.BMI
{
  path: "vitalsMap.vitals.heart_rate";
} // → data.vitalsMap.vitals.heart_rate
```

#### 3. Deep Nesting

```javascript
{
  path: "vitalsMap.metadata.cardiovascular.cardiac_out";
}
```

### Modifying Existing Mappings

#### Example: Change Heart Rate Source

```javascript
// Original
{
  label: "Heart Rate",
  path: "vitalsMap.vitals.heart_rate",
  // ...
}

// Modified to use alternative source
{
  label: "Heart Rate",
  path: "exercises[0].vitalSigns.heartRate",  // Different path
  // ...
}
```

#### Example: Add New Field Mapping

```javascript
// Add to existing section
{
  label: "Body Temperature",
  path: "vitalsMap.vitals.temperature",
  unit: "°C",
  classification: [
    { range: [36.1, 37.5], label: "Normal", color: "green" },
    { range: [37.6, 39.0], label: "Fever", color: "orange" },
    { range: [39.1, 45.0], label: "High Fever", color: "red" }
  ]
}
```

### Advanced Path Utilities

The system includes `getValueFromPath()` utility in `server/src/Utils/utils.js`:

```javascript
export function getValueFromPath(obj, path) {
  const keys = path.split(".");
  let current = obj;

  for (let key of keys) {
    if (current === null || current === undefined) {
      return undefined;
    }
    current = current[key];
  }
  return current;
}
```

## 📏 How to Update Classification Ranges

### Understanding Classification Structure

```javascript
classification: [
  {
    range: [min_value, max_value],
    label: "Status_Description",
    color: "visual_indicator",
  },
];
```

### Examples of Range Updates

#### 1. Blood Pressure Classifications (More Granular)

```javascript
// Original
{
  label: "BP (Systolic)",
  path: "vitalsMap.vitals.bp_sys",
  unit: "mmHg",
  classification: [
    { range: [90, 120], label: "Normal", color: "green" },
    { range: [121, 139], label: "Elevated", color: "orange" },
    { range: [140, 300], label: "High", color: "red" }
  ]
}

// Updated with AHA 2017 Guidelines
{
  label: "BP (Systolic)",
  path: "vitalsMap.vitals.bp_sys",
  unit: "mmHg",
  classification: [
    { range: [90, 119], label: "Normal", color: "green" },
    { range: [120, 129], label: "Elevated", color: "orange" },
    { range: [130, 139], label: "Stage 1 Hypertension", color: "orange" },
    { range: [140, 179], label: "Stage 2 Hypertension", color: "red" },
    { range: [180, 300], label: "Hypertensive Crisis", color: "red" }
  ]
}
```

#### 2. BMI Classifications (International Standards)

```javascript
{
  label: "BMI",
  path: "bodyCompositionData.BMI",
  unit: "kg/m²",
  classification: [
    { range: [0, 16.0], label: "Severely Underweight", color: "red" },
    { range: [16.1, 18.4], label: "Underweight", color: "orange" },
    { range: [18.5, 24.9], label: "Normal", color: "green" },
    { range: [25.0, 29.9], label: "Overweight", color: "orange" },
    { range: [30.0, 34.9], label: "Obesity Class I", color: "red" },
    { range: [35.0, 39.9], label: "Obesity Class II", color: "red" },
    { range: [40.0, 100], label: "Obesity Class III", color: "red" }
  ]
}
```





## 📁 Configuration Files Structure

### Directory Structure

```
server/
├── src/
│   ├── Config/
│   │   └── config.js              # Environment configuration
│   ├── Data/
│   │   ├── reportData.js          # Assessment configurations
│   │   ├── reportdata.json        # Sample assessment data
│   │   └── userdata.json          # User authentication data
│   ├── Templates/
│   │   └── standard_report.html   # PDF report templates
│   ├── Services/
│   │   └── pdfService.js          # PDF generation service
│   └── Utils/
│       └── utils.js               # Helper functions
```

### Key Configuration Files

#### 1. Environment Configuration (`config.js`)

```javascript
import dotenv from "dotenv";
dotenv.config();

export const Keys = {
  JWT_SECRET: process.env.JWT_SECRET,
  PORT: process.env.PORT,
  NODE_ENV: process.env.NODE_ENV,
};
```

#### 2. Assessment Configuration (`reportData.js`)

```javascript
export const reportConfig = {
  assessment_type_id: {
    templateName: "template_file_name",
    sections: {
      "Section Title": {
        fields: [
          {
            label: "Field Label",
            path: "json.path.to.value",
            unit: "measurement_unit",
            classification: [
              { range: [min, max], label: "Status", color: "indicator" },
            ],
          },
        ],
      },
    },
  },
};
```

## 🚀 API Endpoints

### Authentication

- `POST /api/signup` - User registration
- `POST /api/login` - User authentication
- `POST /api/logout` - User logout

### Report Generation

- `GET /api/generate-report/:session_id` - Generate PDF report for session

## 🔐 Security Features

- JWT-based authentication with HTTP-only cookies
- CORS protection with specific origin allowlist
- Token expiration and refresh handling
- Secure cookie configuration for production

## 📋 Testing

### Sample Session IDs

- `session_001` - Health & Vitals Assessment (as_hr_02)

### Test User Credentials

```json
{
  "email": "vis@gmail.com",
  "password": "vis@gmail.com"
}
```
