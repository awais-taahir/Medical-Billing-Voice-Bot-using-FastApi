# 🏥 Medical Billing AI Voice Bot - Frontend

A modern React frontend application for an AI-powered Medical Billing Voice Bot that integrates with VAPI Voice AI and a FastAPI backend.

## 📋 Features

- ✅ VAPI Web SDK integration for voice interactions
- ✅ Clean, medical-style UI with TailwindCSS
- ✅ Real-time patient information display
- ✅ Call status monitoring
- ✅ FastAPI backend integration
- ✅ Responsive design

## 🛠️ Tech Stack

- **React** 18.2+ with Vite
- **TailwindCSS** for styling
- **VAPI Web SDK** for voice AI
- **JavaScript** (not TypeScript)

## 📁 Project Structure

```
FINAL/
├── src/
│   ├── App.jsx                 # Main application component
│   ├── main.jsx                # React entry point
│   ├── index.css               # Global styles with Tailwind
│   ├── api.js                  # API helper functions
│   └── components/
│       └── VoiceAgent.jsx      # VAPI integration component
├── public/                     # Static assets
├── index.html                  # HTML entry point
├── package.json                # Dependencies
├── vite.config.js              # Vite configuration
├── tailwind.config.js          # Tailwind configuration
├── postcss.config.js           # PostCSS configuration
└── README.md                   # This file
```

## 🚀 Installation

### Prerequisites

- Node.js 16+ and npm/yarn installed
- FastAPI backend running (see backend setup)
- VAPI account with API keys

### Step 1: Install Dependencies

```bash
cd FINAL
npm install
```

### Step 2: Configure VAPI Keys

Open `src/components/VoiceAgent.jsx` and update these constants:

```javascript
// Line 7-8
const VAPI_PUBLIC_KEY = 'YOUR_PUBLIC_KEY_HERE';
const VAPI_ASSISTANT_ID = 'YOUR_ASSISTANT_ID_HERE';
```

**Where to find your VAPI keys:**
1. Go to https://vapi.ai/dashboard
2. Navigate to "API Keys" section
3. Copy your **Public Key**
4. Go to "Assistants" and copy your **Assistant ID**

### Step 3: Configure Backend URL

Open `src/api.js` and update the API base URL if needed:

```javascript
// Line 2
const API_BASE_URL = 'http://localhost:8000';
```

## 🎯 Running the Application

### Development Mode

```bash
npm run dev
```

The application will start at `http://localhost:3000`

### Production Build

```bash
npm run build
npm run preview
```

## 🔧 Backend Setup

Make sure your FastAPI backend is running with these endpoints:

### GET /patient
```bash
curl "http://localhost:8000/patient?id=P123"
```

**Expected Response:**
```json
{
  "patient_id": "P123",
  "name": "John Doe",
  "insurance": "Blue Cross",
  "policy": "BC123456",
  "claim_status": "pending"
}
```

### POST /claim
```bash
curl -X POST "http://localhost:8000/claim?id=P123&status=approved"
```

**Expected Response:**
```json
{
  "patient_id": "P123",
  "status": "approved",
  "message": "Claim updated successfully"
}
```

## 🎤 Testing VAPI Integration

### 1. Start the Frontend
```bash
npm run dev
```

### 2. Start Your FastAPI Backend
```bash
# In your backend directory
uvicorn main:app --reload
```

### 3. Test the Voice Call

1. Click the **"Start Call"** button
2. Allow microphone access when prompted
3. Speak naturally to the AI agent
4. Try asking:
   - "Get patient information for ID P123"
   - "Update claim status to approved for patient P123"
5. Watch the patient information panel update in real-time

### 4. VAPI Function Configuration

In your VAPI dashboard, configure these functions for your assistant:

**Function 1: getPatient**
```json
{
  "name": "getPatient",
  "description": "Fetch patient information by ID",
  "parameters": {
    "type": "object",
    "properties": {
      "id": {
        "type": "string",
        "description": "The patient ID"
      }
    },
    "required": ["id"]
  }
}
```

**Function 2: updateClaim**
```json
{
  "name": "updateClaim",
  "description": "Update claim status for a patient",
  "parameters": {
    "type": "object",
    "properties": {
      "id": {
        "type": "string",
        "description": "The patient ID"
      },
      "status": {
        "type": "string",
        "enum": ["pending", "approved", "denied"],
        "description": "The new claim status"
      }
    },
    "required": ["id", "status"]
  }
}
```

## 📱 UI Components

### Main App (App.jsx)
- Medical-style centered card layout
- Patient information display panel
- Real-time data updates
- Responsive design

### Voice Agent (VoiceAgent.jsx)
- VAPI SDK integration
- Call control buttons (Start/End)
- Call status indicator
- Event handling for function calls
- Error handling and display

## 🎨 Styling

The application uses TailwindCSS with a custom medical theme:

- **Primary Color**: Medical Blue (`#0066CC`)
- **Background**: Gradient purple
- **Card**: White with shadow
- **Status Colors**: 
  - Green (Connected/Approved)
  - Yellow (Pending)
  - Red (Denied)
  - Blue (Idle)

## 🔍 Troubleshooting

### VAPI Connection Issues
- Verify your VAPI Public Key is correct
- Check your Assistant ID matches your VAPI dashboard
- Ensure microphone permissions are granted
- Check browser console for error messages

### Backend Connection Issues
- Verify FastAPI is running on `http://localhost:8000`
- Check CORS settings in your FastAPI app
- Test endpoints with curl/Postman first
- Check browser console for network errors

### Build Issues
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Clear Vite cache
rm -rf .vite
npm run dev
```

## 🔐 Environment Variables (Optional)

For production, consider using environment variables:

Create a `.env` file:
```env
VITE_VAPI_PUBLIC_KEY=your_public_key_here
VITE_VAPI_ASSISTANT_ID=your_assistant_id_here
VITE_API_BASE_URL=http://localhost:8000
```

Update code to use:
```javascript
const VAPI_PUBLIC_KEY = import.meta.env.VITE_VAPI_PUBLIC_KEY;
```

## 📝 API Function Flow

1. User starts call → VAPI connects
2. User speaks → VAPI transcribes
3. AI decides to call function → `message` event fired
4. Frontend receives function call → Calls backend API
5. Backend returns data → Frontend updates UI
6. Frontend sends result back to VAPI → AI responds to user

## 🤝 Integration with FastAPI

The frontend expects these data formats from your FastAPI backend:

**Patient Data:**
```javascript
{
  patient_id: "P123",
  name: "John Doe",
  insurance: "Blue Cross",
  policy: "BC123456",
  claim_status: "pending"
}
```

**Claim Update:**
```javascript
{
  patient_id: "P123",
  status: "approved",
  message: "Claim updated successfully"
}
```

## 📞 Support

For issues or questions:
- Check VAPI documentation: https://docs.vapi.ai
- Review FastAPI docs: https://fastapi.tiangolo.com
- Check browser console for errors

## 📄 License

MIT License - Feel free to use and modify!

---

**Built with ❤️ using React, VAPI, and FastAPI**
