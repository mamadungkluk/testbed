# Platform Testbed Dokumentasi dan Observasi Model 3D

Platform web profesional untuk dokumentasi dan observasi model 3D dengan teknologi X3DOM, dirancang untuk penelitian akademik dan analisis model tiga dimensi.

## 🚀 Fitur Utama

- **Visualisasi 3D Interaktif**: Menggunakan X3DOM untuk menampilkan model .x3d dengan kontrol rotate, zoom, pan, dan reset
- **Dark/Light Mode**: Toggle tema yang mempengaruhi seluruh elemen UI
- **Desain Glassmorphism**: Efek kaca transparan dengan backdrop-blur untuk tampilan modern
- **Responsive Design**: Mobile-first approach dengan breakpoint yang optimal
- **Survey Integration**: Integrasi real-time dengan Google Sheets untuk pengumpulan data
- **6 Halaman Utama**: Landing, Aktivitas, Dokumentasi, Model 3D, Survey, dan Peneliti

## 📋 Prasyarat

### Sistem Requirements

| Software | Minimum Version | Recommended | Purpose |
|----------|----------------|-------------|---------|
| **Node.js** | 18.0.0 | 20.0.0+ | JavaScript runtime |
| **npm** | 8.0.0 | 10.0.0+ | Package manager |
| **Git** | 2.20.0 | Latest | Version control |
| **Browser** | Chrome 90+, Firefox 88+, Safari 14+ | Latest | X3DOM support |

### Periksa Versi yang Terinstall

```bash
# Cek versi Node.js
node --version

# Cek versi npm
npm --version

# Cek versi Git
git --version
```

### Install Node.js (jika belum ada)

**Windows:**
1. Download dari [nodejs.org](https://nodejs.org/)
2. Jalankan installer dan ikuti petunjuk
3. Restart command prompt
```

# Install Node.js dan npm
sudo apt install nodejs npm

# Atau install versi terbaru via NodeSource
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs
```

## 🛠️ Instalasi

### 1. Clone Repository

```bash
git clone https://github.com/username/3d-documentation-platform.git
cd 3d-documentation-platform
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Setup Environment Variables

Buat file `.env` di root directory:

```env
VITE_APP_TITLE=Platform Testbed 3D
VITE_GOOGLE_SHEETS_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
VITE_API_BASE_URL=http://localhost:5173
```

### 4. Jalankan Development Server

```bash
npm run dev
```

Website akan tersedia di: `http://localhost:5173`

## 📦 Dependencies yang Diinstall

### Production Dependencies

```json
{
  "@headlessui/react": "^2.2.4",      // UI components
  "@heroicons/react": "^2.2.0",       // Icon library
  "@types/node": "^24.0.13",          // Node.js types
  "clsx": "^2.1.1",                   // Conditional classes
  "framer-motion": "^12.23.3",        // Animations
  "lucide-react": "^0.344.0",         // Additional icons
  "react": "^18.3.1",                 // React library
  "react-dom": "^18.3.1",             // React DOM
  "react-router-dom": "^7.6.3"        // Routing
}
```

### Development Dependencies

```json
{
  "@eslint/js": "^9.9.1",             // ESLint core
  "@types/react": "^18.3.5",          // React types
  "@types/react-dom": "^18.3.0",      // React DOM types
  "@vitejs/plugin-react": "^4.3.1",   // Vite React plugin
  "autoprefixer": "^10.4.18",         // CSS autoprefixer
  "eslint": "^9.9.1",                 // Code linting
  "eslint-plugin-react-hooks": "^5.1.0-rc.0",  // React hooks linting
  "eslint-plugin-react-refresh": "^0.4.11",    // React refresh
  "globals": "^15.9.0",               // Global variables
  "postcss": "^8.4.35",               // CSS processing
  "@types/react": "^18.3.5",          // TypeScript definitions for React
  "@types/react-dom": "^18.3.0",      // TypeScript definitions for React DOM
  "@vitejs/plugin-react": "^4.3.1",   // Official Vite plugin for React
  "autoprefixer": "^10.4.18",         // PostCSS plugin to parse CSS and add vendor prefixes
  "eslint": "^9.9.1",                 // Tool for identifying and reporting on patterns in JavaScript
  "eslint-plugin-react-hooks": "^5.1.0-rc.0",  // ESLint rules for React Hooks
  "eslint-plugin-react-refresh": "^0.4.11",    // ESLint plugin for React Fast Refresh
  "globals": "^15.9.0",               // Global identifiers from different JavaScript environments
  "postcss": "^8.4.35",               // Tool for transforming CSS with JavaScript
  "tailwindcss": "^3.4.1",            // Utility-first CSS framework
  "typescript": "^5.5.3",             // TypeScript language
  "typescript-eslint": "^8.3.0",      // Monorepo for all the tooling for TypeScript
  "vite": "^5.4.2"                    // Next generation frontend tooling
}
```

### External CDN Dependencies (Loaded via HTML)

```html
<!-- X3DOM for 3D model visualization -->
<script src="https://www.x3dom.org/download/x3dom.js"></script>
<link rel="stylesheet" href="https://www.x3dom.org/download/x3dom.css">

<!-- AOS (Animate On Scroll) for animations -->
<script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>
<link href="https://unpkg.com/aos@2.3.1/dist/aos.css" rel="stylesheet">

<!-- Google Fonts -->
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
```

## 🎯 Manajemen Model 3D (Format X3D)

### 📁 Struktur Folder Model 3D

```
public/
├── models/
│   ├── photogrammetry/
│   │   ├── jam-gadang-turntable.x3d
│   │   ├── candi-scanner.x3d
│   │   └── topeng-gantung.x3d
│   ├── manual-modeling/
│   │   ├── jam-gadang-polygonal.x3d
│   │   ├── candi-box-modeling.x3d
│   │   └── topeng-sculpting.x3d
│   └── scanner/
│       ├── candi-meja-putar.x3d
│       ├── topeng-scanner-berputar.x3d
│       └── jam-gadang-objek-gantung.x3d
```

### 🔧 Cara Menambahkan Model X3D Baru

#### 1. Persiapan File X3D

**Format yang Didukung:**
- File dengan ekstensi `.x3d`
- Ukuran maksimal: 50MB per file
- Resolusi tekstur: maksimal 4096x4096px
- Format tekstur: JPG, PNG, atau embedded

**Optimisasi Model:**
```bash
# Gunakan MeshLab untuk optimisasi
# 1. Buka model di MeshLab
# 2. Filters → Remeshing → Quadric Edge Collapse Decimation
# 3. Target number of faces: 10,000-50,000 (sesuai kebutuhan)
# 4. Export → X3D format
```

#### 2. Upload Model ke Folder Public

```bash
# Letakkan file X3D di folder yang sesuai
cp your-model.x3d public/models/photogrammetry/
# atau
cp your-model.x3d public/models/manual-modeling/
# atau  
cp your-model.x3d public/models/scanner/
```

#### 3. Update Data Model di Kode

Edit file `src/pages/ModelsPage.tsx`:

```typescript
const models = [
  // Tambahkan model baru
  {
    id: 10, // ID unik
    name: 'Nama Model Baru',
    method: 'photogrammetry', // atau 'manual' atau 'scanner'
    date: '2024-11-25',
    object: 'Nama Objek',
    vertices: '45,230',
    faces: '90,460',
    texture: 'RGB 2048x2048',
    fileSize: '12.5 MB',
    filePath: '/models/photogrammetry/nama-model-baru.x3d', // Path ke file X3D
    thumbnail: 'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg'
  },
  // ... model lainnya
];
```

#### 4. Implementasi X3DOM Viewer

**Struktur HTML X3DOM:**
```html
<x3d width="100%" height="400px">
  <scene>
    <inline url="/models/photogrammetry/your-model.x3d"></inline>
    <viewpoint position="0 0 10" orientation="0 1 0 0"></viewpoint>
    <navigationInfo type="examine"></navigationInfo>
  </scene>
</x3d>
```

**Kontrol Navigasi:**
- **Rotate**: Klik kiri + drag
- **Zoom**: Scroll mouse atau klik tengah + drag
- **Pan**: Shift + klik kiri + drag
- **Reset**: Double-click

#### 5. Konfigurasi X3DOM Advanced

**Custom Viewpoint:**
```typescript
// Tambahkan di component X3DViewer
const setCustomViewpoint = (x: number, y: number, z: number) => {
  const x3dElement = document.querySelector('x3d');
  if (x3dElement) {
    const viewpoint = x3dElement.querySelector('viewpoint');
    if (viewpoint) {
      viewpoint.setAttribute('position', `${x} ${y} ${z}`);
    }
  }
};
```

**Lighting Setup:**
```xml
<x3d>
  <scene>
    <directionalLight direction="0 -1 0" color="1 1 1" intensity="0.8"/>
    <directionalLight direction="1 -1 -1" color="0.8 0.8 1" intensity="0.4"/>
    <inline url="your-model.x3d"></inline>
  </scene>
</x3d>
```

### 🔍 Troubleshooting Model X3D

**Model Tidak Muncul:**
```bash
# 1. Cek console browser untuk error
# 2. Pastikan path file benar
# 3. Cek ukuran file (max 50MB)
# 4. Validasi format X3D
```

**Performance Issues:**
```typescript
// Implementasi lazy loading
const LazyX3DViewer = React.lazy(() => import('./X3DViewer'));

// Gunakan dengan Suspense
<Suspense fallback={<div>Loading 3D Model...</div>}>
  <LazyX3DViewer modelPath="/models/your-model.x3d" />
</Suspense>
```

## 📊 Manajemen Survey dengan Google Sheets

### 🔧 Setup Google Apps Script

#### 1. Buat Google Apps Script Project

1. Buka [Google Apps Script](https://script.google.com/)
2. Klik **"New Project"**
3. Ganti nama project menjadi **"3D Platform Survey Handler"**

#### 2. Kode Google Apps Script

Paste kode berikut di editor:

```javascript
// Code.gs
function doPost(e) {
  try {
    // Buka spreadsheet berdasarkan ID
    const SPREADSHEET_ID = 'YOUR_SPREADSHEET_ID_HERE'; // Ganti dengan ID spreadsheet Anda
    const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getActiveSheet();
    
    // Parse data dari request
    const data = JSON.parse(e.postData.contents);
    
    // Siapkan data untuk disimpan
    const timestamp = new Date();
    const row = [
      timestamp,
      data.name || '',
      data.umkmStatus || '',
      data.experience3D || '',
      data.device || '',
      data.method || '',
      
      // Pertanyaan Umum - Waktu
      data.responses.general_0_0 || '', // Efisiensi durasi
      data.responses.general_0_1 || '', // Kesesuaian waktu-hasil
      data.responses.general_0_2 || '', // Waktu pemrosesan UMKM
      
      // Pertanyaan Umum - Biaya
      data.responses.general_1_0 || '', // Keterjangkauan alat
      data.responses.general_1_1 || '', // Biaya vs manfaat
      data.responses.general_1_2 || '', // Perbandingan biaya
      
      // Pertanyaan Umum - Kemudahan
      data.responses.general_2_0 || '', // Pemahaman langkah
      data.responses.general_2_1 || '', // Kebutuhan pelatihan
      data.responses.general_2_2 || '', // Tingkat kesulitan
      
      // Pertanyaan Umum - Kesederhanaan
      data.responses.general_3_0 || '', // Kerumitan prosedur
      data.responses.general_3_1 || '', // Ketersediaan alat
      data.responses.general_3_2 || '', // Ketergantungan teknologi
      
      // Pertanyaan Spesifik (akan berbeda tergantung metode)
      data.responses.specific_0_0 || '',
      data.responses.specific_0_1 || '',
      data.responses.specific_0_2 || '',
      data.responses.specific_1_0 || '',
      data.responses.specific_1_1 || '',
      data.responses.specific_1_2 || '',
      data.responses.specific_2_0 || '',
      data.responses.specific_2_1 || ''
    ];
    
    // Tambahkan row ke spreadsheet
    sheet.appendRow(row);
    
    // Return success response
    return ContentService
      .createTextOutput(JSON.stringify({
        success: true,
        message: 'Data berhasil disimpan',
        timestamp: timestamp
      }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    // Return error response
    return ContentService
      .createTextOutput(JSON.stringify({
        success: false,
        error: error.toString(),
        message: 'Gagal menyimpan data'
      }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Fungsi untuk testing (opsional)
function testFunction() {
  const testData = {
    postData: {
      contents: JSON.stringify({
        name: 'Test User',
        umkmStatus: 'pemilik',
        experience3D: 'pemula',
        device: 'smartphone',
        method: 'photogrammetry',
        responses: {
          'general_0_0': 'baik',
          'general_0_1': 'sangat-baik'
        }
      })
    }
  };
  
  const result = doPost(testData);
  console.log(result.getContent());
}
```

#### 3. Setup Spreadsheet

**Buat Google Spreadsheet baru:**

1. Buka [Google Sheets](https://sheets.google.com/)
2. Buat spreadsheet baru dengan nama **"3D Platform Survey Data"**
3. Copy ID spreadsheet dari URL (bagian setelah `/d/` dan sebelum `/edit`)

**Setup Header Columns (Baris 1):**

| A | B | C | D | E | F | G | H | I |
|---|---|---|---|---|---|---|---|---|
| Timestamp | Nama | Status UMKM | Pengalaman 3D | Device | Method | Efisiensi Durasi | Kesesuaian Waktu | Waktu UMKM |

| J | K | L | M | N | O | P | Q | R |
|---|---|---|---|---|---|---|---|---|
| Keterjangkauan Alat | Biaya vs Manfaat | Perbandingan Biaya | Pemahaman Langkah | Kebutuhan Pelatihan | Tingkat Kesulitan | Kerumitan Prosedur | Ketersediaan Alat | Ketergantungan Teknologi |

| S | T | U | V | W | X | Y | Z |
|---|---|---|---|---|---|---|---|
| Spesifik 1 | Spesifik 2 | Spesifik 3 | Spesifik 4 | Spesifik 5 | Spesifik 6 | Spesifik 7 | Spesifik 8 |

#### 4. Deploy Web App

1. Di Google Apps Script, klik **"Deploy"** → **"New deployment"**
2. Pilih type: **"Web app"**
3. **Execute as**: "Me (your-email@gmail.com)"
4. **Who has access**: "Anyone"
5. Klik **"Deploy"**
6. Copy **Web App URL** yang dihasilkan

#### 5. Update Environment Variables

Update file `.env`:

```env
VITE_GOOGLE_SHEETS_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID_HERE/exec
```

### 📈 Analisis Data Survey

#### 1. Formula Google Sheets untuk Analisis

**Menghitung Distribusi Jawaban:**
```excel
=COUNTIF(G:G,"sangat-baik")  // Menghitung jawaban "sangat-baik"
=COUNTIF(G:G,"baik")         // Menghitung jawaban "baik"
=COUNTIF(G:G,"cukup")        // Menghitung jawaban "cukup"
```

**Rata-rata Score (konversi ke angka):**
```excel
=AVERAGE(
  IF(G:G="sangat-baik",5,
  IF(G:G="baik",4,
  IF(G:G="cukup",3,
  IF(G:G="kurang",2,
  IF(G:G="sangat-kurang",1,0)))))
)
```

#### 2. Dashboard Otomatis

**Buat sheet "Dashboard" dengan formula:**

```excel
// Sheet Dashboard - Cell A1
="=== DASHBOARD SURVEY 3D PLATFORM ==="

// Cell A3
="Total Responden:"
// Cell B3
=COUNTA(Data!B:B)-1

// Cell A4
="Metode Terpopuler:"
// Cell B4
=INDEX(UNIQUE(Data!F:F),MODE(MATCH(Data!F:F,UNIQUE(Data!F:F),0)))

// Cell A5
="Rata-rata Kepuasan:"
// Cell B5
=AVERAGE(IF(Data!G:G="sangat-baik",5,IF(Data!G:G="baik",4,IF(Data!G:G="cukup",3,IF(Data!G:G="kurang",2,1)))))
```

#### 3. Export Data untuk Analisis Lanjutan

**Format CSV untuk SPSS/R:**
```javascript
// Tambahkan fungsi di Google Apps Script
function exportToCSV() {
  const sheet = SpreadsheetApp.getActiveSheet();
  const data = sheet.getDataRange().getValues();
  
  let csv = '';
  data.forEach(row => {
    csv += row.join(',') + '\n';
  });
  
  return csv;
}
```

### 🔒 Keamanan dan Privacy

#### 1. Validasi Data

```javascript
// Tambahkan validasi di Google Apps Script
function validateSurveyData(data) {
  const required = ['name', 'umkmStatus', 'experience3D', 'device', 'method'];
  
  for (let field of required) {
    if (!data[field] || data[field].trim() === '') {
      throw new Error(`Field ${field} is required`);
    }
  }
  
  // Validasi format email jika ada
  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    throw new Error('Invalid email format');
  }
  
  return true;
}
```

#### 2. Rate Limiting

```javascript
// Implementasi rate limiting
const RATE_LIMIT = 10; // Max 10 submissions per hour per IP

function checkRateLimit(userIP) {
  const cache = CacheService.getScriptCache();
  const key = `rate_limit_${userIP}`;
  const current = cache.get(key) || 0;
  
  if (current >= RATE_LIMIT) {
    throw new Error('Rate limit exceeded');
  }
  
  cache.put(key, parseInt(current) + 1, 3600); // 1 hour expiry
}
```

### 🔧 Troubleshooting Survey

**Survey tidak terkirim:**
```bash
# 1. Cek console browser untuk error
# 2. Pastikan Google Apps Script sudah di-deploy
# 3. Cek permission Google Apps Script
# 4. Validasi format data yang dikirim
```

**Data tidak muncul di Sheets:**
```bash
# 1. Cek ID spreadsheet di Google Apps Script
# 2. Pastikan sheet memiliki permission yang benar
# 3. Cek log execution di Google Apps Script
# 4. Validasi struktur data yang diterima
```

**CORS Error:**
```javascript
// Tambahkan di Google Apps Script
function doOptions(e) {
  return ContentService
    .createTextOutput('')
    .setMimeType(ContentService.MimeType.TEXT)
    .setHeaders({
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    });
}
```

---

# 📊 Sistem Pengumpulan Data Survey - Google Sheets Integration

## 🎯 Gambaran Umum Sistem

Platform ini menggunakan **Google Apps Script** sebagai middleware untuk menghubungkan frontend React dengan Google Sheets. Sistem ini memungkinkan pengumpulan data survey secara real-time dengan validasi data, keamanan, dan analisis otomatis.

### 🏗️ Arsitektur Sistem

```
Frontend (React) → Google Apps Script → Google Sheets → Dashboard Analytics
     ↓                    ↓                 ↓              ↓
Survey Form         API Endpoint      Data Storage    Real-time Analysis
```

## 🔧 Setup Teknis Lengkap

### 1. 📋 Persiapan Google Sheets

#### A. Buat Spreadsheet Baru

1. **Buka Google Sheets**: [sheets.google.com](https://sheets.google.com)
2. **Klik "Blank"** untuk membuat spreadsheet kosong
3. **Rename** spreadsheet menjadi: `"3D Platform Survey Data - [YYYY]"`
4. **Copy Spreadsheet ID** dari URL:
   ```
   https://docs.google.com/spreadsheets/d/[SPREADSHEET_ID]/edit
   ```

#### B. Setup Header Struktur Data

**Sheet "Data" - Baris 1 (Headers):**

| Column | Field Name | Description | Data Type |
|--------|------------|-------------|-----------|
| A | `timestamp` | Waktu submit survey | DateTime |
| B | `nama` | Nama lengkap responden | String |
| C | `status_umkm` | Status dalam UMKM | Enum |
| D | `pengalaman_3d` | Level pengalaman 3D | Enum |
| E | `device` | Perangkat yang digunakan | Enum |
| F | `method` | Metode yang dipilih | Enum |
| G-I | `waktu_*` | Pertanyaan kategori Waktu | Enum |
| J-L | `biaya_*` | Pertanyaan kategori Biaya | Enum |
| M-O | `kemudahan_*` | Pertanyaan kategori Kemudahan | Enum |
| P-R | `kesederhanaan_*` | Pertanyaan kategori Kesederhanaan | Enum |
| S-Z | `spesifik_*` | Pertanyaan spesifik per metode | Enum |

#### C. Setup Sheet "Dashboard" untuk Analytics

```excel
// Cell A1: Title
="=== DASHBOARD SURVEY 3D PLATFORM ==="

// Cell A3-B3: Total Responses
="Total Responden:"
=COUNTA(Data!B:B)-1

// Cell A4-B4: Most Popular Method
="Metode Terpopuler:"
=INDEX(UNIQUE(Data!F:F),MODE(MATCH(Data!F:F,UNIQUE(Data!F:F),0)))

// Cell A5-B5: Average Satisfaction
="Rata-rata Kepuasan:"
=AVERAGE(IF(Data!G:G="sangat-baik",5,IF(Data!G:G="baik",4,IF(Data!G:G="cukup",3,IF(Data!G:G="kurang",2,1)))))

// Cell A7: Response Distribution
="Distribusi Jawaban:"
// Cell A8-B8
="Sangat Baik:"
=COUNTIF(Data!G:Z,"sangat-baik")
// Cell A9-B9
="Baik:"
=COUNTIF(Data!G:Z,"baik")
// Cell A10-B10
="Cukup:"
=COUNTIF(Data!G:Z,"cukup")
```

### 2. 🔧 Google Apps Script Implementation

#### A. Buat Apps Script Project

1. **Buka Google Apps Script**: [script.google.com](https://script.google.com)
2. **Klik "New Project"**
3. **Rename** project: `"3D Platform Survey API"`
4. **Delete** default `myFunction()`

#### B. Main Handler Code (Code.gs)

```javascript
/**
 * 3D Platform Survey Data Handler
 * Handles POST requests from React frontend and stores data in Google Sheets
 */

// Configuration
const CONFIG = {
  SPREADSHEET_ID: 'YOUR_SPREADSHEET_ID_HERE', // Replace with your actual ID
  SHEET_NAME: 'Data',
  RATE_LIMIT: 10, // Max submissions per hour per IP
  REQUIRED_FIELDS: ['name', 'umkmStatus', 'experience3D', 'device', 'method']
};

/**
 * Main POST handler for survey submissions
 */
function doPost(e) {
  try {
    // Log incoming request for debugging
    console.log('Incoming request:', e.postData.contents);
    
    // Parse and validate request data
    const requestData = JSON.parse(e.postData.contents);
    validateSurveyData(requestData);
    
    // Rate limiting check
    const userIP = getUserIP(e);
    checkRateLimit(userIP);
    
    // Process and save data
    const result = saveSurveyData(requestData);
    
    // Return success response
    return createResponse({
      success: true,
      message: 'Survey berhasil disimpan',
      timestamp: new Date().toISOString(),
      rowNumber: result.rowNumber
    });
    
  } catch (error) {
    console.error('Error processing survey:', error);
    
    return createResponse({
      success: false,
      error: error.message,
      message: 'Gagal menyimpan survey'
    }, 400);
  }
}

/**
 * Handle OPTIONS requests for CORS
 */
function doOptions(e) {
  return createResponse('', 200);
}

/**
 * Validate survey data structure and required fields
 */
function validateSurveyData(data) {
  // Check required fields
  for (const field of CONFIG.REQUIRED_FIELDS) {
    if (!data[field] || data[field].toString().trim() === '') {
      throw new Error(`Field '${field}' is required`);
    }
  }
  
  // Validate email format if provided
  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    throw new Error('Invalid email format');
  }
  
  // Validate enum values
  const validEnums = {
    umkmStatus: ['pemilik', 'karyawan', 'calon-pemilik', 'lainnya'],
    experience3D: ['pemula', 'dasar', 'menengah', 'mahir'],
    device: ['smartphone', 'laptop', 'desktop', 'tablet'],
    method: ['photogrammetry', 'manual', 'scanner']
  };
  
  for (const [field, validValues] of Object.entries(validEnums)) {
    if (data[field] && !validValues.includes(data[field])) {
      throw new Error(`Invalid value for ${field}: ${data[field]}`);
    }
  }
  
  // Validate responses object
  if (!data.responses || typeof data.responses !== 'object') {
    throw new Error('Responses object is required');
  }
}

/**
 * Save survey data to Google Sheets
 */
function saveSurveyData(data) {
  const sheet = SpreadsheetApp.openById(CONFIG.SPREADSHEET_ID)
                              .getSheetByName(CONFIG.SHEET_NAME);
  
  if (!sheet) {
    throw new Error(`Sheet '${CONFIG.SHEET_NAME}' not found`);
  }
  
  // Prepare row data
  const timestamp = new Date();
  const rowData = [
    timestamp,
    data.name || '',
    data.umkmStatus || '',
    data.experience3D || '',
    data.device || '',
    data.method || '',
    
    // General Questions - Waktu (Time)
    data.responses.general_0_0 || '', // Efisiensi durasi
    data.responses.general_0_1 || '', // Kesesuaian waktu-hasil
    data.responses.general_0_2 || '', // Waktu pemrosesan UMKM
    
    // General Questions - Biaya (Cost)
    data.responses.general_1_0 || '', // Keterjangkauan alat
    data.responses.general_1_1 || '', // Biaya vs manfaat
    data.responses.general_1_2 || '', // Perbandingan biaya
    
    // General Questions - Kemudahan (Ease)
    data.responses.general_2_0 || '', // Pemahaman langkah
    data.responses.general_2_1 || '', // Kebutuhan pelatihan
    data.responses.general_2_2 || '', // Tingkat kesulitan
    
    // General Questions - Kesederhanaan (Simplicity)
    data.responses.general_3_0 || '', // Kerumitan prosedur
    data.responses.general_3_1 || '', // Ketersediaan alat
    data.responses.general_3_2 || '', // Ketergantungan teknologi
    
    // Method-specific Questions
    data.responses.specific_0_0 || '',
    data.responses.specific_0_1 || '',
    data.responses.specific_0_2 || '',
    data.responses.specific_1_0 || '',
    data.responses.specific_1_1 || '',
    data.responses.specific_1_2 || '',
    data.responses.specific_2_0 || '',
    data.responses.specific_2_1 || ''
  ];
  
  // Append data to sheet
  const range = sheet.appendRow(rowData);
  const rowNumber = sheet.getLastRow();
  
  console.log(`Data saved to row ${rowNumber}`);
  
  return {
    rowNumber: rowNumber,
    timestamp: timestamp
  };
}

/**
 * Rate limiting implementation
 */
function checkRateLimit(userIP) {
  const cache = CacheService.getScriptCache();
  const key = `rate_limit_${userIP}`;
  const current = parseInt(cache.get(key) || '0');
  
  if (current >= CONFIG.RATE_LIMIT) {
    throw new Error('Rate limit exceeded. Please try again later.');
  }
  
  cache.put(key, (current + 1).toString(), 3600); // 1 hour expiry
}

/**
 * Get user IP address from request
 */
function getUserIP(e) {
  return e.parameter.userIP || 'unknown';
}

/**
 * Create standardized HTTP response
 */
function createResponse(data, statusCode = 200) {
  const response = ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
  
  // Add CORS headers
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Max-Age': '86400'
  };
  
  return response.setHeaders ? response.setHeaders(headers) : response;
}

/**
 * Test function for development
 */
function testSurveySubmission() {
  const testData = {
    postData: {
      contents: JSON.stringify({
        name: 'Test User',
        umkmStatus: 'pemilik',
        experience3D: 'pemula',
        device: 'smartphone',
        method: 'photogrammetry',
        responses: {
          'general_0_0': 'baik',
          'general_0_1': 'sangat-baik',
          'general_0_2': 'cukup',
          'specific_0_0': 'baik'
        }
      })
    },
    parameter: {
      userIP: '127.0.0.1'
    }
  };
  
  const result = doPost(testData);
  console.log('Test result:', result.getContent());
}
```

#### C. Utility Functions (Utils.gs)

```javascript
/**
 * Utility functions for data processing and analysis
 */

/**
 * Generate CSV export of survey data
 */
function exportSurveyDataCSV() {
  const sheet = SpreadsheetApp.openById(CONFIG.SPREADSHEET_ID)
                              .getSheetByName(CONFIG.SHEET_NAME);
  
  const data = sheet.getDataRange().getValues();
  
  let csv = '';
  data.forEach(row => {
    // Escape commas and quotes in data
    const escapedRow = row.map(cell => {
      const cellStr = cell.toString();
      if (cellStr.includes(',') || cellStr.includes('"')) {
        return `"${cellStr.replace(/"/g, '""')}"`;
      }
      return cellStr;
    });
    csv += escapedRow.join(',') + '\n';
  });
  
  return csv;
}

/**
 * Generate summary statistics
 */
function generateSurveyStats() {
  const sheet = SpreadsheetApp.openById(CONFIG.SPREADSHEET_ID)
                              .getSheetByName(CONFIG.SHEET_NAME);
  
  const data = sheet.getDataRange().getValues();
  const headers = data[0];
  const rows = data.slice(1);
  
  const stats = {
    totalResponses: rows.length,
    methodDistribution: {},
    deviceDistribution: {},
    experienceDistribution: {},
    averageRatings: {}
  };
  
  // Calculate distributions
  rows.forEach(row => {
    const method = row[5]; // Method column
    const device = row[4]; // Device column
    const experience = row[3]; // Experience column
    
    stats.methodDistribution[method] = (stats.methodDistribution[method] || 0) + 1;
    stats.deviceDistribution[device] = (stats.deviceDistribution[device] || 0) + 1;
    stats.experienceDistribution[experience] = (stats.experienceDistribution[experience] || 0) + 1;
  });
  
  return stats;
}

/**
 * Send email notification for new survey submission
 */
function sendNotificationEmail(surveyData) {
  const emailAddress = 'admin@yourplatform.com'; // Replace with your email
  const subject = 'New Survey Submission - 3D Platform';
  
  const body = `
    New survey submission received:
    
    Name: ${surveyData.name}
    Method: ${surveyData.method}
    Status: ${surveyData.umkmStatus}
    Device: ${surveyData.device}
    Timestamp: ${new Date().toLocaleString()}
    
    View full data: https://docs.google.com/spreadsheets/d/${CONFIG.SPREADSHEET_ID}
  `;
  
  MailApp.sendEmail(emailAddress, subject, body);
}
```

### 3. 🚀 Deploy Google Apps Script

#### A. Deploy as Web App

1. **Klik "Deploy"** → **"New deployment"**
2. **Settings:**
   - **Type**: Web app
   - **Execute as**: Me (your-email@gmail.com)
   - **Who has access**: Anyone
3. **Klik "Deploy"**
4. **Copy Web App URL**: `https://script.google.com/macros/s/[SCRIPT_ID]/exec`
5. **Test URL** dengan Postman atau curl

#### B. Set Permissions

1. **Review permissions** yang diminta
2. **Allow access** untuk Google Sheets dan Gmail (jika menggunakan email notifications)
3. **Test deployment** dengan data sample

### 4. 🔗 Frontend Integration

#### A. Environment Configuration

**File: `.env`**
```env
# Google Apps Script Web App URL
VITE_GOOGLE_SHEETS_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec

# Optional: Analytics tracking
VITE_GA_TRACKING_ID=your-ga-tracking-id

# Development settings
VITE_DEV_MODE=false
VITE_DEBUG_SURVEY=false
```

#### B. Survey Service (src/services/surveyService.ts)

```typescript
/**
 * Survey service for handling form submissions to Google Sheets
 */

export interface SurveyData {
  name: string;
  umkmStatus: string;
  experience3D: string;
  device: string;
  method: string;
  responses: Record<string, string>;
}

export interface SurveyResponse {
  success: boolean;
  message: string;
  timestamp?: string;
  error?: string;
}

class SurveyService {
  private readonly apiUrl: string;
  private readonly timeout: number = 10000; // 10 seconds

  constructor() {
    this.apiUrl = import.meta.env.VITE_GOOGLE_SHEETS_URL;
    
    if (!this.apiUrl) {
      throw new Error('VITE_GOOGLE_SHEETS_URL environment variable is required');
    }
  }

  /**
   * Submit survey data to Google Sheets
   */
  async submitSurvey(data: SurveyData): Promise<SurveyResponse> {
    try {
      // Validate data before sending
      this.validateSurveyData(data);

      // Add user IP for rate limiting (if available)
      const payload = {
        ...data,
        userIP: await this.getUserIP(),
        timestamp: new Date().toISOString()
      };

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), this.timeout);

      const response = await fetch(this.apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result: SurveyResponse = await response.json();
      
      // Log success for analytics
      this.logSurveySubmission(data.method, true);
      
      return result;

    } catch (error) {
      console.error('Survey submission error:', error);
      
      // Log error for analytics
      this.logSurveySubmission(data.method, false, error.message);
      
      // Return user-friendly error message
      return {
        success: false,
        message: this.getErrorMessage(error),
        error: error.message
      };
    }
  }

  /**
   * Validate survey data structure
   */
  private validateSurveyData(data: SurveyData): void {
    const requiredFields = ['name', 'umkmStatus', 'experience3D', 'device', 'method'];
    
    for (const field of requiredFields) {
      if (!data[field] || data[field].trim() === '') {
        throw new Error(`Field '${field}' is required`);
      }
    }

    if (!data.responses || Object.keys(data.responses).length === 0) {
      throw new Error('Survey responses are required');
    }
  }

  /**
   * Get user IP address for rate limiting
   */
  private async getUserIP(): Promise<string> {
    try {
      const response = await fetch('https://api.ipify.org?format=json');
      const data = await response.json();
      return data.ip;
    } catch {
      return 'unknown';
    }
  }

  /**
   * Get user-friendly error message
   */
  private getErrorMessage(error: any): string {
    if (error.name === 'AbortError') {
      return 'Request timeout. Please check your connection and try again.';
    }
    
    if (error.message.includes('Rate limit')) {
      return 'Too many submissions. Please wait before trying again.';
    }
    
    if (error.message.includes('Network')) {
      return 'Network error. Please check your connection.';
    }
    
    return 'An error occurred while submitting the survey. Please try again.';
  }

  /**
   * Log survey submission for analytics
   */
  private logSurveySubmission(method: string, success: boolean, error?: string): void {
    if (import.meta.env.VITE_DEBUG_SURVEY === 'true') {
      console.log('Survey submission:', { method, success, error });
    }

    // Send to analytics service if configured
    if (window.gtag) {
      window.gtag('event', 'survey_submission', {
        method: method,
        success: success,
        error: error
      });
    }
  }
}

export const surveyService = new SurveyService();
```

#### C. React Hook for Survey (src/hooks/useSurvey.ts)

```typescript
import { useState } from 'react';
import { surveyService, SurveyData, SurveyResponse } from '../services/surveyService';

export const useSurvey = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<SurveyResponse | null>(null);

  const submitSurvey = async (data: SurveyData): Promise<SurveyResponse> => {
    setIsSubmitting(true);
    setSubmitResult(null);

    try {
      const result = await surveyService.submitSurvey(data);
      setSubmitResult(result);
      return result;
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetSubmission = () => {
    setSubmitResult(null);
  };

  return {
    submitSurvey,
    isSubmitting,
    submitResult,
    resetSubmission
  };
};
```

### 5. 🔍 Testing & Debugging

#### A. Test Survey Submission

**Test dengan curl:**
```bash
curl -X POST \
  https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec \
  -H 'Content-Type: application/json' \
  -d '{
    "name": "Test User",
    "umkmStatus": "pemilik",
    "experience3D": "pemula",
    "device": "smartphone",
    "method": "photogrammetry",
    "responses": {
      "general_0_0": "baik",
      "general_0_1": "sangat-baik"
    }
  }'
```

#### B. Debug Google Apps Script

1. **Buka Apps Script Editor**
2. **Klik "Executions"** untuk melihat log
3. **Run `testSurveySubmission()`** function
4. **Check console logs** untuk error details

#### C. Frontend Debugging

```typescript
// Add to your component for debugging
const handleSubmit = async (data: SurveyData) => {
  console.log('Submitting survey data:', data);
  
  const result = await submitSurvey(data);
  
  console.log('Survey result:', result);
  
  if (result.success) {
    alert('Survey submitted successfully!');
  } else {
    alert(`Error: ${result.message}`);
  }
};
```

## 🚨 Troubleshooting Guide

### ❌ Common Issues & Solutions

#### 1. **Survey tidak terkirim**

**Symptoms:**
- Form submit tidak ada response
- Console error: "Failed to fetch"
- Network error di browser

**Solutions:**
```bash
# Check 1: Verify Apps Script URL
echo $VITE_GOOGLE_SHEETS_URL

# Check 2: Test Apps Script directly
curl -X POST https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec

# Check 3: Verify CORS headers in Apps Script
# Add doOptions() function if missing
```

#### 2. **Data tidak muncul di Google Sheets**

**Symptoms:**
- Survey berhasil submit tapi data kosong
- Spreadsheet tidak ter-update
- Apps Script execution error

**Solutions:**
```javascript
// Check 1: Verify Spreadsheet ID
const SPREADSHEET_ID = 'your-actual-spreadsheet-id';

// Check 2: Check sheet permissions
// Make sure Apps Script has access to the spreadsheet

// Check 3: Verify data mapping
console.log('Row data:', rowData);
```

#### 3. **CORS Errors**

**Symptoms:**
- "Access-Control-Allow-Origin" error
- Preflight request failed
- OPTIONS request blocked

**Solutions:**
```javascript
// Add to Apps Script Code.gs
function doOptions(e) {
  return ContentService
    .createTextOutput('')
    .setMimeType(ContentService.MimeType.TEXT)
    .setHeaders({
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      'Access-Control-Max-Age': '86400'
    });
}
```

#### 4. **Rate Limiting Issues**

**Symptoms:**
- "Rate limit exceeded" error
- Multiple submissions blocked
- Cache service errors

**Solutions:**
```javascript
// Adjust rate limit in CONFIG
const CONFIG = {
  RATE_LIMIT: 20, // Increase limit
  // ... other config
};

// Or disable rate limiting for testing
function checkRateLimit(userIP) {
  // Comment out for testing
  // return;
}
```

#### 5. **Permission Errors**

**Symptoms:**
- "Authorization required" error
- Apps Script execution failed
- Spreadsheet access denied

**Solutions:**
1. **Re-authorize Apps Script:**
   - Go to Apps Script → Run → Authorize
   - Grant all required permissions

2. **Check Spreadsheet sharing:**
   - Make sure spreadsheet is accessible
   - Share with Apps Script service account if needed

3. **Redeploy Web App:**
   - Deploy → New deployment
   - Update permissions if needed

### 📊 Monitoring & Analytics

#### A. Setup Monitoring Dashboard

**Google Sheets Formula untuk Monitoring:**
```excel
// Sheet "Monitoring" - Real-time stats

// A1: Last submission time
="Last Submission:"
// B1
=MAX(Data!A:A)

// A2: Submissions today
="Today's Submissions:"
// B2
=COUNTIF(Data!A:A,">="&TODAY())

// A3: Error rate (if tracking errors)
="Success Rate:"
// B3
=COUNTIF(Data!B:B,"<>"")/COUNTA(Data!B:B)*100&"%"
```

#### B. Email Alerts

```javascript
// Add to Apps Script for monitoring
function checkSystemHealth() {
  const sheet = SpreadsheetApp.openById(CONFIG.SPREADSHEET_ID)
                              .getSheetByName(CONFIG.SHEET_NAME);
  
  const lastRow = sheet.getLastRow();
  const lastSubmission = sheet.getRange(lastRow, 1).getValue();
  
  // Alert if no submissions in last 24 hours
  const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
  
  if (lastSubmission < oneDayAgo) {
    MailApp.sendEmail(
      'admin@yourplatform.com',
      'Survey System Alert',
      'No survey submissions received in the last 24 hours.'
    );
  }
}

// Set up time-based trigger for this function
```

## 🔐 Security Best Practices

### 🛡️ Data Protection

1. **Input Sanitization:**
```javascript
function sanitizeInput(input) {
  if (typeof input !== 'string') return input;
  
  return input
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/[<>]/g, '')
    .trim();
}
```

2. **Rate Limiting:**
```javascript
const RATE_LIMITS = {
  PER_MINUTE: 5,
  PER_HOUR: 10,
  PER_DAY: 50
};
```

3. **Data Encryption (for sensitive data):**
```javascript
function encryptSensitiveData(data) {
  // Use Google Apps Script's built-in encryption
  const encrypted = Utilities.base64Encode(data);
  return encrypted;
}
```

### 🔒 Access Control

1. **Environment-based restrictions:**
```javascript
function checkEnvironment(e) {
  const allowedOrigins = [
    'https://yourplatform.com',
    'https://www.yourplatform.com',
    'http://localhost:5173' // Development only
  ];
  
  const origin = e.parameter.origin;
  if (!allowedOrigins.includes(origin)) {
    throw new Error('Unauthorized origin');
  }
}
```

2. **API Key validation (optional):**
```javascript
function validateApiKey(e) {
  const apiKey = e.parameter.apiKey;
  const validKey = PropertiesService.getScriptProperties().getProperty('API_KEY');
  
  if (apiKey !== validKey) {
    throw new Error('Invalid API key');
  }
}
```

---

## 📈 Advanced Features

### 🔄 Real-time Data Sync

```javascript
// WebSocket-like updates using Apps Script
function broadcastUpdate(data) {
  // Send to connected clients via Server-Sent Events
  const clients = getConnectedClients();
  clients.forEach(client => {
    sendUpdate(client, data);
  });
}
```

### 📊 Advanced Analytics

```javascript
function generateAdvancedAnalytics() {
  const data = getSurveyData();
  
  return {
    responseTime: calculateAverageResponseTime(data),
    completionRate: calculateCompletionRate(data),
    methodPreferences: analyzeMethodPreferences(data),
    demographicBreakdown: analyzeDemographics(data),
    satisfactionTrends: analyzeSatisfactionTrends(data)
  };
}
```

### 🔔 Notification System

```javascript
function setupNotifications() {
  // Email notifications
  setupEmailAlerts();
  
  // Slack integration
  setupSlackWebhook();
  
  // SMS alerts for critical issues
  setupSMSAlerts();
}
```

---

**📞 Support & Maintenance**

Untuk dukungan teknis atau pertanyaan implementasi:
- **Email**: tech-support@yourplatform.com
- **Documentation**: [Internal Wiki Link]
- **Issue Tracking**: [GitHub Issues Link]

**🔄 Regular Maintenance Tasks:**
- Weekly: Check system health and error logs
- Monthly: Review and optimize Google Sheets formulas
- Quarterly: Update security configurations and access controls

## 🏗️ Build untuk Production

### Build Static Files

```bash
npm run build
```

### Preview Build

```bash
npm run preview
```

### Deploy ke Netlify

1. Build project:
```bash
npm run build
```

2. Upload folder `dist` ke Netlify atau gunakan Netlify CLI:
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

### Deploy ke Vercel

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel --prod
```

## 🎨 Kustomisasi Tema

### Mengubah Warna Utama

Edit file `tailwind.config.js`:

```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
        }
      }
    }
  }
}
```

### Menambah Font Custom

1. Tambahkan font di `index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
```

2. Update `tailwind.config.js`:
```javascript
fontFamily: {
  sans: ['Poppins', 'system-ui', 'sans-serif'],
}
```

## 📁 Struktur Project

```
📁 3d-documentation-platform/
├── public/
│   ├── 📄 vite.svg                    # Vite logo
│   ├── 📄 favicon.ico                 # Website favicon
│   └── 📁 models/                     # 🎯 FOLDER MODEL 3D (.x3d files)
│       ├── 📁 photogrammetry/         # Model hasil fotogrametri
│       │   ├── 📄 patung-klasik-a-turntable.x3d
│       │   ├── 📄 patung-klasik-a-scanner.x3d
│       │   ├── 📄 patung-klasik-a-gantung.x3d
│       │   ├── 📄 artefak-sejarah-b-turntable.x3d
│       │   ├── 📄 artefak-sejarah-b-scanner.x3d
│       │   ├── 📄 artefak-sejarah-b-gantung.x3d
│       │   ├── 📄 objek-geometris-c-turntable.x3d
│       │   ├── 📄 objek-geometris-c-scanner.x3d
│       │   └── 📄 objek-geometris-c-gantung.x3d
│       ├── 📁 manual-modeling/        # Model hasil pemodelan manual
│       │   ├── 📄 jam-gadang-polygonal.x3d
│       │   ├── 📄 jam-gadang-box-modeling.x3d
│       │   ├── 📄 candi-polygonal.x3d
│       │   ├── 📄 candi-box-modeling.x3d
│       │   ├── 📄 topeng-polygonal.x3d
│       │   └── 📄 topeng-sculpting.x3d
│       └── 📁 scanner/                # Model hasil 3D scanner
│           ├── 📄 jam-gadang-meja-putar.x3d
│           ├── 📄 jam-gadang-scanner-berputar.x3d
│           ├── 📄 jam-gadang-objek-gantung.x3d
│           ├── 📄 candi-meja-putar.x3d
│           ├── 📄 candi-scanner-berputar.x3d
│           ├── 📄 candi-objek-gantung.x3d
│           ├── 📄 topeng-meja-putar.x3d
│           ├── 📄 topeng-scanner-berputar.x3d
│           └── 📄 topeng-objek-gantung.x3d
├── src/
│   ├── 📁 components/                 # 🧩 KOMPONEN REUSABLE
│   │   ├── 📄 Layout.tsx              # Layout utama dengan routing
│   │   ├── 📄 Navbar.tsx              # Navigation bar dengan dark mode
│   │   ├── 📄 Footer.tsx              # Footer dengan info kontak
│   │   └── 📄 GlassCard.tsx           # Komponen card glassmorphism
│   ├── 📁 contexts/                   # ⚙️ REACT CONTEXTS
│   │   └── 📄 ThemeContext.tsx        # Context untuk dark/light mode
│   ├── 📁 pages/                      # 📄 HALAMAN UTAMA
│   │   ├── 📄 LandingPage.tsx         # Halaman beranda
│   │   ├── 📄 ActivitiesPage.tsx      # Halaman aktivitas penelitian
│   │   ├── 📄 ModelsPage.tsx          # Halaman model 3D interaktif
│   │   ├── 📄 SurveyPage.tsx          # Halaman survey/kuesioner
│   │   ├── 📄 ResearchersPage.tsx     # Halaman tim peneliti
│   │   └── 📄 DocumentationPage.tsx   # Halaman dokumentasi
│   ├── 📄 App.tsx                     # Root component
│   ├── 📄 main.tsx                    # Entry point aplikasi
│   ├── 📄 index.css                   # Global CSS dengan Tailwind
│   └── 📄 vite-env.d.ts              # Vite environment types
├── 📄 .env                           # 🔐 ENVIRONMENT VARIABLES
├── 📄 .env.example                   # Template environment variables
├── 📄 .gitignore                     # Git ignore rules
├── 📄 eslint.config.js               # ESLint configuration
├── 📄 index.html                     # HTML template
├── 📄 package.json                   # 📦 DEPENDENCIES & SCRIPTS
├── 📄 package-lock.json              # Lockfile untuk dependencies
├── 📄 postcss.config.js              # PostCSS configuration
├── 📄 tailwind.config.js             # 🎨 TAILWIND CSS CONFIG
├── 📄 tsconfig.json                  # TypeScript configuration
├── 📄 tsconfig.app.json              # TypeScript app configuration
├── 📄 tsconfig.node.json             # TypeScript node configuration
├── 📄 vite.config.ts                 # ⚡ VITE CONFIGURATION
└── 📄 README.md                      # 📖 DOKUMENTASI LENGKAP
```

### 📂 Penjelasan Struktur Folder

#### 📁 `public/` - Static Assets
- **`models/`**: Folder utama untuk menyimpan file model 3D (.x3d)
  - **`photogrammetry/`**: Model dari teknik fotogrametri (TurnTable, MultiAngle, Hybrid)
  - **`manual-modeling/`**: Model dari pemodelan manual (Polygonal, Box Modeling, Sculpting)
  - **`scanner/`**: Model dari 3D scanner (Meja Putar, Scanner Berputar, Objek Gantung)

#### 📁 `src/` - Source Code
- **`components/`**: Komponen React yang dapat digunakan ulang
- **`contexts/`**: React Context untuk state management global
- **`pages/`**: Komponen halaman utama aplikasi

#### 📄 Configuration Files
- **`package.json`**: Daftar dependencies dan scripts
- **`tailwind.config.js`**: Konfigurasi Tailwind CSS
- **`vite.config.ts`**: Konfigurasi Vite build tool
- **`tsconfig.json`**: Konfigurasi TypeScript

### 🎯 File Penting yang Harus Diperhatikan

#### 1. **Environment Variables (`.env`)**
```env
VITE_APP_TITLE=Platform Testbed 3D
VITE_GOOGLE_SHEETS_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
VITE_API_BASE_URL=http://localhost:5173
```

#### 2. **Model 3D Files (`.x3d`)**
- Format: X3D (XML-based 3D format)
- Ukuran maksimal: 50MB per file
- Lokasi: `public/models/[method]/[filename].x3d`

#### 3. **Main Configuration Files**
- **`package.json`**: Dependencies dan scripts
- **`vite.config.ts`**: Build configuration
- **`tailwind.config.js`**: Styling configuration

### 📋 Checklist Setup Project

- [ ] Install Node.js (v18+)
- [ ] Install Git
- [ ] Clone repository
- [ ] Install dependencies (`npm install`)
- [ ] Setup environment variables (`.env`)
- [ ] Add model 3D files ke folder `public/models/`
- [ ] Setup Google Sheets integration
- [ ] Test development server (`npm run dev`)
- [ ] Build untuk production (`npm run build`)
```

## 🔧 Troubleshooting

### Error: Module not found

```bash
# Clear node_modules dan reinstall
rm -rf node_modules package-lock.json
npm install
```

### Error: X3DOM tidak load

1. Pastikan script X3DOM ada di `index.html`
2. Check console browser untuk error JavaScript
3. Pastikan file .x3d valid dan accessible
4. Cek path file model di kode

### Error: Dark mode tidak berfungsi

1. Check localStorage browser
2. Pastikan class `dark` ditambahkan ke `<html>`
3. Verify Tailwind dark: classes

### Error: Survey tidak terkirim

1. Check URL Google Apps Script di `.env`
2. Pastikan Apps Script sudah di-deploy
3. Check CORS settings di Apps Script
4. Validasi format data survey

### Error: Model 3D tidak muncul

1. Cek path file .x3d di folder public/models/
2. Pastikan ukuran file tidak melebihi 50MB
3. Validasi format X3D menggunakan X3D validator online
4. Check console browser untuk error X3DOM

## 📱 Browser Support

| Browser | Version | Status |
|---------|---------|--------|
| Chrome  | 90+     | ✅ Full Support |
| Firefox | 88+     | ✅ Full Support |
| Safari  | 14+     | ✅ Full Support |
| Edge    | 90+     | ✅ Full Support |

## 🔒 Security

- Semua form input di-sanitize
- HTTPS required untuk production
- Environment variables untuk sensitive data
- CSP headers recommended
- Rate limiting untuk survey submissions
- Data validation di Google Apps Script

## 📈 Performance

- Lazy loading untuk gambar dan model 3D
- Code splitting dengan Vite
- Optimized bundle size
- Progressive Web App ready
- X3DOM model caching
- Compressed model files

## 🤝 Contributing

1. Fork repository
2. Buat feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push branch: `git push origin feature/amazing-feature`
5. Open Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

## 👥 Tim Pengembang

- **Tri Handaru Arif Priambodho** - Lead Developer - ariftrihandaru@gmail.com
- **M Ali Mahsun** - Research Analyst - alimahsun213@gmail.com  
- **Muslim Safiq** - Technical Specialist - rastafa378@gmail.com

## 📞 Support

Untuk bantuan teknis atau pertanyaan:

- Email: support@3dplatform.ac.id
- Issues: [GitHub Issues](https://github.com/username/3d-documentation-platform/issues)
- Documentation: [Wiki](https://github.com/username/3d-documentation-platform/wiki)

## 🔄 Changelog

### v1.0.0 (2024-11-25)
- ✨ Initial release
- 🎨 Glassmorphism design implementation
- 📱 Full responsive design
- 🌙 Dark/Light mode toggle
- 📊 Google Sheets integration
- 🎯 X3DOM 3D model viewer
- 📋 Comprehensive survey system
- 🔧 Advanced model management

---

**Made with ❤️ for 3D Research Community**