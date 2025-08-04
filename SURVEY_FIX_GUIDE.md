# Panduan Perbaikan Survey Submission

## Masalah yang Telah Diperbaiki

### 1. CORS Issues
- ✅ Menambahkan CORS headers di `netlify.toml`
- ✅ Memperbaiki Google Apps Script untuk handle CORS dengan benar
- ✅ Menambahkan proxy route `/api/survey` di Netlify

### 2. Multiple Fallback URLs
- ✅ Survey sekarang mencoba 3 URL berbeda:
  1. Environment variable `VITE_GOOGLE_APPS_SCRIPT_URL`
  2. URL hardcoded sebagai fallback
  3. Proxy melalui Netlify `/api/survey`

### 3. Improved Error Handling
- ✅ Better error messages untuk berbagai jenis error
- ✅ Auto-save ke localStorage jika pengiriman gagal
- ✅ Retry mechanism untuk data yang tertunda

### 4. Connection Testing
- ✅ Test koneksi sebelum pengiriman
- ✅ Status indicator untuk koneksi
- ✅ Multiple URL testing

## Setup yang Diperlukan

### 1. Buat File .env
Buat file `.env` di root project dengan isi:
```env
VITE_GOOGLE_APPS_SCRIPT_URL=https://script.google.com/a/macros/webmail.uad.ac.id/s/AKfycbwPS81CfxGD5lEzyYJb9QK3LIpQdl8UxQTJhqc8JjcAXo6waVSv4HjLnGXmN0g87PJ7Ow/exec
```

### 2. Deploy Google Apps Script
1. Buka [Google Apps Script](https://script.google.com/)
2. Buat project baru atau buka project yang ada
3. Copy paste isi dari `google-apps-script.js`
4. Deploy sebagai Web App:
   - Klik "Deploy" > "New deployment"
   - Type: "Web app"
   - Execute as: "Me"
   - Who has access: "Anyone"
   - Klik "Deploy"
5. Copy URL yang dihasilkan dan update di file `.env`

### 3. Setup Google Spreadsheet
1. Buat Google Spreadsheet baru
2. Copy ID spreadsheet dari URL (bagian antara /d/ dan /edit)
3. Update ID di `google-apps-script.js` line 89:
   ```javascript
   const spreadsheetId = 'YOUR_SPREADSHEET_ID_HERE';
   ```
4. Pastikan Google Apps Script memiliki akses ke spreadsheet

### 4. Test Koneksi
1. Deploy aplikasi ke Netlify
2. Buka halaman survey
3. Periksa status koneksi di bagian atas halaman
4. Jika gagal, klik "Coba Lagi"

## Troubleshooting

### Jika Survey Tidak Terkirim:

1. **Periksa Console Browser**
   - Buka Developer Tools (F12)
   - Lihat tab Console untuk error messages
   - Periksa tab Network untuk request details

2. **Periksa Google Apps Script Logs**
   - Buka Google Apps Script
   - Klik "Executions" di sidebar
   - Lihat log untuk error details

3. **Test URL Manual**
   - Buka URL Google Apps Script di browser
   - Seharusnya menampilkan JSON response
   - Jika error, periksa deployment settings

4. **Periksa Spreadsheet Access**
   - Pastikan spreadsheet ID benar
   - Pastikan Google Apps Script memiliki permission
   - Coba buat spreadsheet baru untuk test

### Common Errors:

1. **CORS Error**
   - Pastikan Google Apps Script di-deploy sebagai web app
   - Set "Who has access" ke "Anyone"

2. **404 Error**
   - Periksa URL Google Apps Script
   - Pastikan deployment berhasil

3. **403 Error**
   - Periksa spreadsheet permissions
   - Pastikan Google Apps Script memiliki akses

4. **500 Error**
   - Periksa Google Apps Script logs
   - Pastikan spreadsheet ID benar

## Fitur Baru

### 1. Auto-save
- Data survey otomatis tersimpan di browser
- Jika pengiriman gagal, data tidak hilang
- Bisa dikirim ulang saat koneksi tersedia

### 2. Connection Status
- Indicator status koneksi real-time
- Tombol retry jika koneksi gagal
- Informasi detail jika ada masalah

### 3. Multiple Fallback
- 3 URL berbeda untuk pengiriman
- Automatic retry jika satu URL gagal
- Proxy melalui Netlify sebagai backup

### 4. Better Error Messages
- Pesan error yang lebih informatif
- Saran solusi untuk setiap jenis error
- Technical details untuk debugging

## Monitoring

### 1. Google Apps Script Logs
- Buka Google Apps Script
- Klik "Executions" untuk melihat log
- Monitor error patterns

### 2. Netlify Logs
- Buka Netlify dashboard
- Lihat Function logs untuk proxy requests
- Monitor CORS issues

### 3. Browser Console
- Developer Tools > Console
- Lihat network requests
- Monitor error messages

## Deployment Checklist

- [ ] File `.env` dibuat dengan URL yang benar
- [ ] Google Apps Script di-deploy sebagai web app
- [ ] Spreadsheet ID diupdate di Google Apps Script
- [ ] Aplikasi di-deploy ke Netlify
- [ ] Test koneksi berhasil
- [ ] Test pengiriman survey berhasil
- [ ] Data masuk ke spreadsheet

## Support

Jika masih ada masalah:
1. Periksa semua checklist di atas
2. Lihat error logs di browser dan Google Apps Script
3. Test dengan spreadsheet baru
4. Hubungi administrator untuk bantuan teknis 