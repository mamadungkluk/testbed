# 🚀 Quick Fix Survey Submission

## ⚡ Langkah Cepat (5 Menit)

### 1. Buat File .env
```bash
# Di root project, buat file .env
echo "VITE_GOOGLE_APPS_SCRIPT_URL=https://script.google.com/a/macros/webmail.uad.ac.id/s/AKfycbwPS81CfxGD5lEzyYJb9QK3LIpQdl8UxQTJhqc8JjcAXo6waVSv4HjLnGXmN0g87PJ7Ow/exec" > .env
```

### 2. Deploy Google Apps Script
1. Buka [Google Apps Script](https://script.google.com/)
2. Copy paste isi `google-apps-script.js`
3. Deploy > New deployment > Web app > Anyone > Deploy
4. Copy URL dan update di `.env`

### 3. Test
```bash
# Test koneksi
node test-survey-submission.js
```

## 🔧 Perbaikan yang Sudah Dilakukan

✅ **CORS Headers** - Ditambahkan di `netlify.toml`  
✅ **Multiple URLs** - 3 fallback URLs untuk pengiriman  
✅ **Better Error Handling** - Pesan error yang informatif  
✅ **Auto-save** - Data tersimpan di browser jika gagal  
✅ **Connection Testing** - Test koneksi real-time  

## 🎯 Fitur Baru

- **Status Koneksi** - Indicator real-time di halaman survey
- **Retry Otomatis** - Coba URL lain jika satu gagal
- **Data Recovery** - Data tidak hilang jika pengiriman gagal
- **Proxy Backup** - Route `/api/survey` sebagai fallback

## 📋 Checklist

- [ ] File `.env` dibuat
- [ ] Google Apps Script di-deploy
- [ ] Aplikasi di-deploy ke Netlify
- [ ] Test koneksi berhasil
- [ ] Survey bisa dikirim

## 🆘 Jika Masih Gagal

1. **Buka Developer Tools** (F12)
2. **Lihat Console** untuk error messages
3. **Test URL manual** di browser
4. **Periksa Google Apps Script logs**

## 📞 Support

Lihat `SURVEY_FIX_GUIDE.md` untuk troubleshooting lengkap. 