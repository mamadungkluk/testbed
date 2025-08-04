# 🎯 Setup Survey Page dengan Google Sheets

Panduan lengkap untuk menghubungkan SurveyPage dengan Google Sheets menggunakan Google Apps Script.

## 📋 Prerequisites

- Akun Google (untuk Google Sheets dan Google Apps Script)
- Aplikasi React sudah berjalan
- Akses internet untuk deploy Google Apps Script

## 🚀 Langkah-langkah Setup

### 1. Buat Google Spreadsheet

1. Buka [Google Sheets](https://sheets.google.com)
2. Klik "Blank" untuk membuat spreadsheet baru
3. Beri nama spreadsheet (misal: "Survey Data Collection")
4. **Catat Spreadsheet ID** dari URL:
   ```
   https://docs.google.com/spreadsheets/d/SPREADSHEET_ID_HERE/edit
   ```
https://docs.google.com/spreadsheets/d/1vp0tnHvmi8iLFIT3hvBd8Vbpq8keCWsuezzQ7bzbBwk/edit?usp=sharing

### 2. Setup Google Apps Script

1. Buka [Google Apps Script](https://script.google.com)
2. Klik "New Project"
3. Beri nama project: "Survey Data Handler"
4. Copy-paste kode dari file `google-apps-script.js` ke editor
5. **PENTING**: Ganti `YOUR_SPREADSHEET_ID_HERE` dengan ID spreadsheet Anda

### 3. Deploy Google Apps Script

1. Klik tombol "Deploy" → "New deployment"
2. Pilih "Web app"
3. Konfigurasi:
   - **Execute as**: "Me"
   - **Who has access**: 
     - Untuk testing: "Anyone"
     - Untuk production: "Anyone with Google Account"
4. Klik "Deploy"
5. **PENTING**: Copy URL yang dihasilkan (akan seperti ini):
   ```
   https://script.google.com/macros/s/AKfycbz1234567890abcdef/exec
   ```

### 4. Setup Environment Variable

1. Buat file `.env` di root project:
   ```bash
   cp env.example .env
   ```

2. Edit file `.env` dan ganti URL:
   ```env
   VITE_GOOGLE_APPS_SCRIPT_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
   ```

### 5. Test Setup

1. Restart development server:
   ```bash
   npm run dev
   ```

2. Buka aplikasi dan navigasi ke Survey Page
3. Isi survey lengkap
4. Submit survey
5. Cek Google Sheets - data seharusnya muncul di sheet "Survey Responses"

## 📊 Struktur Data di Google Sheets

### Kolom Header
Data akan disimpan dengan 60+ kolom yang terorganisir:

#### Informasi Responden (8 kolom)
- Timestamp
- Submission ID  
- Nama Responden
- Email
- WhatsApp
- Nama UMKM
- Alamat
- User Agent

#### Survey Responses (54 kolom)
- **Scanning 3D**: 18 kolom (6 pertanyaan × 3 teknik)
- **Photogrammetry**: 12 kolom (6 pertanyaan × 2 teknik)  
- **Modeling 3D**: 18 kolom (6 pertanyaan × 3 teknik)
- **Additional**: 6 kolom (2 pertanyaan × 3 teknik)

### Format Rating
Setiap rating disimpan dengan format: `"5 (Sangat Setuju)"`

## 🔧 Troubleshooting

### Error "CORS"
```
Error CORS: Pastikan Google Apps Script sudah di-deploy dengan benar.
```
**Solusi:**
- Pastikan Google Apps Script di-deploy sebagai Web App
- Pastikan akses diset ke "Anyone" atau "Anyone with Google Account"

### Error "Spreadsheet not found"
```
Error: Spreadsheet not found
```
**Solusi:**
- Periksa Spreadsheet ID di Google Apps Script
- Pastikan Anda memiliki akses ke spreadsheet

### Error "URL belum dikonfigurasi"
```
URL Google Apps Script belum dikonfigurasi. Silakan setup terlebih dahulu.
```
**Solusi:**
- Pastikan file `.env` sudah dibuat
- Pastikan `VITE_GOOGLE_APPS_SCRIPT_URL` sudah diset dengan benar

### Data tidak muncul di Google Sheets
**Solusi:**
1. Cek console browser untuk error
2. Cek Google Apps Script logs:
   - Buka Google Apps Script
   - View → Execution log
3. Pastikan URL Google Apps Script sudah benar
4. Test dengan data minimal terlebih dahulu

## 🔒 Keamanan

### Untuk Production
1. Set akses Google Apps Script ke "Anyone with Google Account"
2. Tambahkan validasi data di Google Apps Script
3. Pertimbangkan rate limiting
4. Backup data secara berkala

### Best Practices
- Jangan share URL Google Apps Script secara publik
- Monitor penggunaan dan logs secara berkala
- Backup data penting secara berkala
- Gunakan environment variables untuk URL

## 📈 Monitoring

### Google Apps Script Logs
1. Buka Google Apps Script
2. View → Execution log
3. Monitor error dan performance

### Google Sheets
- Cek data masuk secara berkala
- Monitor ukuran spreadsheet
- Export data penting secara berkala

## 🛠️ Customization

### Menambah Kolom Baru
1. Update fungsi `setupSheetHeaders()` di Google Apps Script
2. Update fungsi `prepareRowData()` di Google Apps Script
3. Update struktur data di SurveyPage jika diperlukan

### Mengubah Format Data
- Edit fungsi `prepareRowData()` di Google Apps Script
- Sesuaikan mapping rating labels jika diperlukan

### Menambah Validasi
- Edit fungsi `validateSubmissionData()` di `surveyUtils.ts`
- Tambahkan validasi custom sesuai kebutuhan

## 📁 File Structure

```
project/
├── src/
│   ├── pages/
│   │   └── SurveyPage.tsx          # Halaman survey utama
│   └── utils/
│       └── surveyUtils.ts          # Utility functions
├── google-apps-script.js           # Google Apps Script code
├── GOOGLE_SHEETS_SETUP.md          # Setup guide detail
├── env.example                     # Environment variables template
└── .env                            # Environment variables (buat sendiri)
```

## 🆘 Support

Jika mengalami masalah:

1. **Cek Console Browser**: F12 → Console
2. **Cek Google Apps Script Logs**: View → Execution log
3. **Verifikasi Setup**:
   - Spreadsheet ID sudah benar
   - Google Apps Script sudah di-deploy
   - Environment variable sudah diset
4. **Test Step by Step**:
   - Test Google Apps Script URL di browser
   - Test dengan data minimal
   - Cek akses spreadsheet

## 📞 Contact

Untuk bantuan lebih lanjut, silakan buat issue di repository atau hubungi tim development. 