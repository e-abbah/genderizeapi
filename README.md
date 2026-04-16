Backend Wizards — Stage 0 API
🚀 Project Overview

This project is a simple backend API that integrates with the Genderize API to classify a given name by predicting its gender. It processes the raw response and returns a structured, enhanced output including confidence scoring and metadata.

📌 Features
Accepts a name via query parameter
Integrates with external API (Genderize.io)
Processes and transforms API response
Adds confidence scoring logic
Handles edge cases and errors properly
Returns consistent JSON responses
Supports CORS for cross-origin access
📡 API Endpoint
🔹 Classify Name
GET /api/classify?name={name}
✅ Success Response (200 OK)
{
  "status": "success",
  "data": {
    "name": "john",
    "gender": "male",
    "probability": 0.99,
    "sample_size": 1234,
    "is_confident": true,
    "processed_at": "2026-04-01T12:00:00Z"
  }
}
❌ Error Responses
Missing or empty name (400)
{
  "status": "error",
  "message": "Name query parameter is required"
}
Invalid type (422)
{
  "status": "error",
  "message": "Name must be a string"
}
No prediction available (422)
{
  "status": "error",
  "message": "No prediction available for the provided name"
}
Server / upstream failure (502)
{
  "status": "error",
  "message": "Failed to fetch from external API"
}
⚙️ Business Logic
Data Transformation
count → sample_size
processed_at → generated dynamically in UTC ISO 8601 format
Confidence Rule
is_confident = probability >= 0.7 AND sample_size >= 100
🌍 External API Used
Genderize API
https://api.genderize.io
🌐 CORS Support

This API supports cross-origin requests:

Access-Control-Allow-Origin: *
🧪 Example Request
GET /api/classify?name=Emmanuel
🛠️ Tech Stack
Node.js
Express.js
Axios
CORS middleware
▶️ Running Locally
1. Install dependencies
npm install
2. Start server
node index.js
3. Test API
http://localhost:3000/api/classify?name=john
