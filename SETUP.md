# MaatriCare AI – Setup Guide

## 1. MongoDB (required)

### Option A – Local MongoDB
1. Install MongoDB Community: https://www.mongodb.com/try/download/community
2. Start service: `net start MongoDB`
3. `.env` already has:
   ```
   MONGODB_URI=mongodb://127.0.0.1:27017/MaatriAI
   ```

### Option B – MongoDB Atlas (cloud)
1. Create free cluster at https://cloud.mongodb.com
2. Database Access → create user
3. Network Access → Add IP `0.0.0.0/0` (dev) or your current IP
4. Connect → copy URI into `.env`:
   ```
   MONGODB_URI=mongodb+srv://USER:PASS@cluster.mongodb.net/maatricare?retryWrites=true&w=majority
   ```

## 2. Install & run

```bash
cd MaatriAI/MaatriAI
npm install
npm run dev
```

You must see:
```
✓ MongoDB Connected: ...
🚀 MaatriCare AI Server ready on port 3001
```

Frontend: http://localhost:5173

## 3. First account

- Open http://localhost:5173/register
- Create Patient account
- Login as Patient

Or API test (PowerShell):
```powershell
Invoke-RestMethod -Uri "http://localhost:3001/api/auth/register" -Method POST -ContentType "application/json" -Body '{"email":"you@gmail.com","password":"test123","firstName":"You","lastName":"Name","role":"PATIENT"}'
```

## 4. Features included

- Patient / Doctor login (no Admin)
- Profile edit → saved in MongoDB
- Health records
- Reports: generate PDF + upload files (stored in MongoDB as binary)
- AI chatbot (Gemini) – floating button on dashboard
- File analysis extracts vitals and can update health records

## 5. Public access (ngrok)

```bash
npm run dev
ngrok http 5173
```

Share the https://….ngrok-free.app URL.

## 6. Port already in use

```powershell
taskkill /IM node.exe /F
npm run dev
```
