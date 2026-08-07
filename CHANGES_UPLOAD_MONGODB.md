# MaatriAI – MongoDB Online + File Upload & Analysis

## What was added / fixed

### 1. Profile editing → online MongoDB Atlas
- Fixed field mapping between frontend and backend:
  - Frontend `height` / `weight` → backend `height_cm` / `latestWeight_kg`
  - `medicalHistory` & `currentMedications` stored as strings (matches schema)
- Profile updates now correctly call `PUT /api/patients/me/profile` and persist to your **MongoDB Atlas** cluster.
- Risk level is recalculated on every profile update using the risk engine.

### 2. Patient Reports – Upload, Analyse, Update
New features on **Patient → Reports** page:

| Feature | Endpoint | Description |
|---------|----------|-------------|
| List reports | `GET /api/reports` | All generated + uploaded reports from MongoDB |
| Generate PDF | `POST /api/reports/generate` | Creates PDF + saves metadata in MongoDB |
| Upload file | `POST /api/reports/upload` | Accepts PDF / image / TXT / CSV / Word (max 15 MB) |
| Analyse | (inside upload) | Extracts Hb, BP, blood sugar, weight, HR, gestational week from text reports |
| Apply analysis | `POST /api/reports/:id/apply` | Writes extracted vitals into a HealthRecord + updates PatientProfile risk in MongoDB |

### 3. New MongoDB model: `Report`
Stores:
- File metadata (name, path, mime, size)
- Analysis status & summary
- Extracted vitals
- Risk level / indicators
- Whether the analysis was applied to a health record

### 4. Dependencies
Added:
```bash
npm install multer @types/multer
```

### 5. MongoDB connection
Your `.env` already pointed at Atlas. It was completed with the database name:

```
MONGODB_URI=mongodb+srv://...@box.35qxk4i.mongodb.net/maatricare?retryWrites=true&w=majority
```

## How to run

```bash
cd MaatriAI/MaatriAI
npm install          # installs multer etc.
npm run dev          # client + server
```

Then open the patient Reports page:
1. Generate a Health / Risk / Doctor Notes PDF (data comes from MongoDB health records).
2. Upload a lab report (try a `.txt` file containing lines like `Hemoglobin: 10.2`, `BP: 130/85`, `Blood sugar: 110`).
3. Review the analysis panel → click **Apply to Health Record & Update Report**.
4. The new values appear in Health Tracker and the patient’s risk level is updated in Atlas.

## Notes
- Full OCR for PDF/images is not included (would need Tesseract or a cloud vision API).  
  Text files are parsed with regex; binary files are stored and marked `PENDING` for later OCR.
- Uploaded files are saved under `public/uploads/`.
- Generated PDFs remain under `public/reports/`.
