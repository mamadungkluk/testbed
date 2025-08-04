# Setup Google Sheets untuk Survey Page

## Langkah-langkah Setup

### 1. Buat Google Spreadsheet Baru

1. Buka [Google Sheets](https://sheets.google.com)
2. Buat spreadsheet baru
3. Catat **Spreadsheet ID** dari URL:
   ```
   https://docs.google.com/spreadsheets/d/SPREADSHEET_ID_HERE/edit
   ```

### 2. Setup Google Apps Script

1. Buka [Google Apps Script](https://script.google.com)
2. Klik "New Project"
3. Beri nama project (misal: "Survey Data Handler")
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
5. **PENTING**: Copy URL yang dihasilkan

### 4. Update SurveyPage.tsx

1. Buka file `src/pages/SurveyPage.tsx`
2. Cari baris:
   ```typescript
   const GOOGLE_APPS_SCRIPT_URL = 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE';
   ```
3. Ganti dengan URL Google Apps Script Anda

### 5. Test Setup

1. Jalankan aplikasi React
2. Isi survey lengkap
3. Submit survey
4. Cek Google Sheets - data seharusnya muncul di sheet "Survey Responses"

## Struktur Data di Google Sheets

Data akan disimpan dengan kolom-kolom berikut:

### Informasi Responden
- Timestamp
- Submission ID
- Nama Responden
- Email
- WhatsApp
- Nama UMKM
- Alamat
- User Agent

### Survey Responses
- **Scanning 3D**: 18 kolom (6 pertanyaan × 3 teknik)
- **Photogrammetry**: 12 kolom (6 pertanyaan × 2 teknik)
- **Modeling 3D**: 18 kolom (6 pertanyaan × 3 teknik)
- **Additional**: 6 kolom (2 pertanyaan × 3 teknik)

Total: 60+ kolom data

## Troubleshooting

### Error "CORS"
- Pastikan Google Apps Script di-deploy sebagai Web App
- Pastikan akses diset ke "Anyone" atau "Anyone with Google Account"

### Error "Spreadsheet not found"
- Pastikan Spreadsheet ID sudah benar
- Pastikan Anda memiliki akses ke spreadsheet

### Error "Sheet not found"
- Script akan otomatis membuat sheet "Survey Responses"
- Jika gagal, buat manual sheet dengan nama "Survey Responses"

### Data tidak muncul
- Cek console browser untuk error
- Cek Google Apps Script logs (View → Execution log)
- Pastikan URL Google Apps Script sudah benar

## Keamanan

### Untuk Production
1. Set akses Google Apps Script ke "Anyone with Google Account"
2. Tambahkan validasi data di Google Apps Script
3. Pertimbangkan rate limiting
4. Backup data secara berkala

### Backup Data
- Export Google Sheets secara berkala
- Simpan backup di Google Drive atau lokal

## Customization

### Menambah Kolom Baru
1. Update fungsi `setupSheetHeaders()` di Google Apps Script
2. Update fungsi `prepareRowData()` di Google Apps Script
3. Update struktur data di SurveyPage jika diperlukan

### Mengubah Format Data
- Edit fungsi `prepareRowData()` di Google Apps Script
- Sesuaikan mapping rating labels jika diperlukan

## Monitoring

### Google Apps Script Logs
1. Buka Google Apps Script
2. View → Execution log
3. Monitor error dan performance

### Google Sheets
- Cek data masuk secara berkala
- Monitor ukuran spreadsheet
- Backup data penting

## Support

Jika mengalami masalah:
1. Cek console browser
2. Cek Google Apps Script logs
3. Pastikan semua URL dan ID sudah benar
4. Test dengan data minimal terlebih dahulu 