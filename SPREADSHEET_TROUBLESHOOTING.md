# 🔧 Troubleshooting Spreadsheet Issues

## 🚨 Masalah: Survey Terkirim Tapi Data Tidak Masuk Spreadsheet

### Langkah 1: Periksa Google Apps Script Logs

1. **Buka Google Apps Script**
   - Kunjungi [script.google.com](https://script.google.com)
   - Buka project survey Anda

2. **Lihat Executions**
   - Klik "Executions" di sidebar kiri
   - Cari execution terbaru
   - Klik untuk melihat detail

3. **Periksa Logs**
   - Lihat console.log messages
   - Cari error messages
   - Perhatikan baris yang gagal

### Langkah 2: Test Spreadsheet Access

1. **Buka Google Apps Script Editor**
2. **Copy paste script ini:**
   ```javascript
   function testSpreadsheetAccess() {
     console.log("=== TEST SPREADSHEET ACCESS ===");
     
     try {
       const currentId = '1vp0tnHvmi8iLFIT3hvBd8Vbpq8keCWsuezzQ7bzbBwk';
       console.log("Testing access ke spreadsheet ID:", currentId);
       
       const spreadsheet = SpreadsheetApp.openById(currentId);
       console.log("✅ Berhasil membuka spreadsheet:", spreadsheet.getName());
       
       const sheets = spreadsheet.getSheets();
       console.log("Sheets yang tersedia:", sheets.map(s => s.getName()));
       
       const surveySheet = spreadsheet.getSheetByName('Survey Responses');
       if (surveySheet) {
         console.log("✅ Sheet 'Survey Responses' ditemukan");
         const lastRow = surveySheet.getLastRow();
         const lastCol = surveySheet.getLastColumn();
         console.log("   - Baris terakhir:", lastRow);
         console.log("   - Kolom terakhir:", lastCol);
       } else {
         console.log("❌ Sheet 'Survey Responses' tidak ditemukan");
       }
       
     } catch (error) {
       console.error("❌ Error mengakses spreadsheet:", error);
     }
   }
   ```

3. **Jalankan function `testSpreadsheetAccess()`**
4. **Lihat hasil di console**

### Langkah 3: Buat Spreadsheet Baru (Jika Perlu)

Jika spreadsheet lama bermasalah, buat yang baru:

1. **Jalankan function ini di Google Apps Script:**
   ```javascript
   function setupNewSpreadsheet() {
     const spreadsheet = SpreadsheetApp.create("Survey Responses - " + new Date().toISOString().split('T')[0]);
     const spreadsheetId = spreadsheet.getId();
     
     console.log("Spreadsheet baru dibuat:");
     console.log("ID:", spreadsheetId);
     console.log("URL:", spreadsheet.getUrl());
     
     // Update spreadsheet ID di kode
     console.log("Update line 89 di google-apps-script.js menjadi:");
     console.log("const spreadsheetId = '" + spreadsheetId + "';");
     
     return spreadsheetId;
   }
   ```

2. **Copy spreadsheet ID yang baru**
3. **Update di `google-apps-script.js` line 89**
4. **Deploy ulang Google Apps Script**

### Langkah 4: Periksa Permissions

1. **Spreadsheet Permissions**
   - Buka spreadsheet di Google Sheets
   - Klik "Share" di pojok kanan atas
   - Pastikan Google Apps Script memiliki akses "Editor"

2. **Google Apps Script Permissions**
   - Buka Google Apps Script
   - Klik "Deploy" > "Manage deployments"
   - Pastikan "Who has access" = "Anyone"

### Langkah 5: Test Manual

1. **Jalankan function ini untuk test manual:**
   ```javascript
   function addTestData() {
     const spreadsheetId = '1vp0tnHvmi8iLFIT3hvBd8Vbpq8keCWsuezzQ7bzbBwk';
     const spreadsheet = SpreadsheetApp.openById(spreadsheetId);
     const sheet = spreadsheet.getSheetByName('Survey Responses');
     
     const testData = [
       new Date().toISOString(),
       'manual_test_' + Date.now(),
       'Manual Test User',
       'manual@test.com',
       '08123456789',
       'Manual Test UMKM',
       'Manual Test Address',
       'Manual Test Script',
       // Scanning 3D
       '5', '3', '4', '4', '5', '3', '5', '4', '3', '5', '3', '4', '4', '3', '5', '4', '3', '2',
       // Photogrammetry
       '5', '2', '3', '5', '4', '5', '5', '3', '3', '5', '5', '3',
       // Modeling 3D
       '5', '4', '2', '5', '3', '1', '3', '4', '5', '2', '4', '5', '5', '3', '1', '5', '3', '1',
       // Additional
       '4', '5', '3', '4', '5', '3'
     ];
     
     sheet.appendRow(testData);
     console.log("Data test berhasil ditambahkan ke baris", sheet.getLastRow());
   }
   ```

2. **Jika berhasil, berarti spreadsheet bisa diakses**
3. **Jika gagal, ada masalah permissions atau ID**

### Langkah 6: Debugging Detail

1. **Periksa Response dari Survey**
   - Buka Developer Tools (F12)
   - Lihat tab Network
   - Cari request ke Google Apps Script
   - Lihat response body

2. **Periksa Error Messages**
   - Cari pesan error di console
   - Perhatikan HTTP status codes
   - Lihat CORS errors

### Langkah 7: Solusi Cepat

Jika semua di atas gagal:

1. **Buat spreadsheet baru**
2. **Update spreadsheet ID**
3. **Deploy ulang Google Apps Script**
4. **Test dengan data manual**
5. **Test survey submission**

### Common Errors & Solutions

| Error | Solution |
|-------|----------|
| "Spreadsheet not found" | Update spreadsheet ID |
| "Permission denied" | Check spreadsheet sharing |
| "Sheet not found" | Create sheet manually |
| "Invalid range" | Check data format |
| "Quota exceeded" | Wait or upgrade plan |

### Checklist Final

- [ ] Google Apps Script logs tidak ada error
- [ ] Spreadsheet ID benar dan bisa diakses
- [ ] Sheet "Survey Responses" ada
- [ ] Permissions sudah benar
- [ ] Test manual berhasil
- [ ] Survey submission berhasil

### Support

Jika masih bermasalah:
1. Screenshot error messages
2. Copy Google Apps Script logs
3. Share spreadsheet URL (read-only)
4. Hubungi administrator 