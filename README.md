# Bajaj Technical Evaluation - Full Stack System

A production-grade system to process hierarchical relationships, detect cycles, and construct nested tree structures.

## Tech Stack
- **Backend:** Node.js, Express.js
- **Frontend:** React, Vite, Framer Motion, Tailwind CSS (Design System)
- **APIs:** RESTful architecture

## Features
- **Validation:** Strict validation of "X->Y" format.
- **Cycle Detection:** DFS-based cycle detection with recursion stack.
- **Tree Construction:** Nested JSON representation of hierarchies.
- **Depth Calculation:** Structural insight into tree height.
- **Duplicate Handling:** Efficient removal of redundant edges.
- **Premium UI:** Glassmorphic design with micro-animations.

## Getting Started

### Backend
1. Navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure environment variables in `.env`:
   ```env
   PORT=4000
   USER_ID=your_name_ddmmyyyy
   EMAIL_ID=your_email@college.edu
   ROLL_NUMBER=your_roll
   ```
4. Start the server:
   ```bash
   npm run dev
   ```

### Frontend
1. Navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## API Documentation

### POST /bfhl
**Request Body:**
```json
{
  "data": ["A->B", "A->C", "B->D"]
}
```

**Response Body:**
```json
{
  "user_id": "fullname_ddmmyyyy",
  "email_id": "email@college.edu",
  "college_roll_number": "ROLL123",
  "hierarchies": [...],
  "invalid_entries": [],
  "duplicate_edges": [],
  "summary": {...}
}
```

## Deployment
- **Backend:** Deploy on Render/Railway.
- **Frontend:** Deploy on Vercel/Netlify.
