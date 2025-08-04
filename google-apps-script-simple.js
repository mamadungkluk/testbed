// ================================
// GOOGLE APPS SCRIPT - FINAL STABIL
// ================================

const SPREADSHEET_ID = '1QpR-3qu-bheNPJ8hX9J96JtfkjJx4l6bj2FP0IchwC8';
const SHEET_NAME = 'Survey Responses';

function doOptions(e) {
  return ContentService.createTextOutput('').setMimeType(ContentService.MimeType.TEXT);
}

function doGet(e) {
  try {
    const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
    return ContentService.createTextOutput(JSON.stringify({
      success: true,
      spreadsheet: {
        id: spreadsheet.getId(),
        name: spreadsheet.getName(),
        url: spreadsheet.getUrl()
      },
      message: "Koneksi berhasil. Gunakan POST untuk kirim data survey."
    })).setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      success: false,
      message: "Gagal mengakses spreadsheet",
      error: error.message
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return ContentService.createTextOutput(JSON.stringify({
        success: false,
        message: "Tidak ada data POST ditemukan"
      })).setMimeType(ContentService.MimeType.JSON);
    }

    const jsonData = JSON.parse(e.postData.contents);
    if (!jsonData || !jsonData.respondent || !jsonData.responses) {
      return ContentService.createTextOutput(JSON.stringify({
        success: false,
        message: "Data JSON tidak lengkap (wajib: respondent dan responses)"
      })).setMimeType(ContentService.MimeType.JSON);
    }

    const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
    let sheet = spreadsheet.getSheetByName(SHEET_NAME);

    // Jika sheet tidak ada, coba buat atau ubah nama sheet kosong
    if (!sheet) {
      const allSheets = spreadsheet.getSheets();
      const firstSheet = allSheets[0];
      if (firstSheet && firstSheet.getLastRow() === 0) {
        firstSheet.setName(SHEET_NAME);
        sheet = firstSheet;
      } else {
        try {
          sheet = spreadsheet.insertSheet(SHEET_NAME);
        } catch (err) {
          return ContentService.createTextOutput(JSON.stringify({
            success: false,
            message: "Gagal membuat sheet baru",
            error: err.message
          })).setMimeType(ContentService.MimeType.JSON);
        }
      }

      // Cek ulang, baru setup header
      if (!sheet) {
        return ContentService.createTextOutput(JSON.stringify({
          success: false,
          message: "Sheet tidak tersedia setelah pembuatan"
        })).setMimeType(ContentService.MimeType.JSON);
      }

      setupSheetHeaders(sheet);
    }

    const rowData = prepareRowData(jsonData);
    sheet.appendRow(rowData);

    return ContentService.createTextOutput(JSON.stringify({
      success: true,
      message: "Data berhasil disimpan",
      rowNumber: sheet.getLastRow()
    })).setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      success: false,
      message: "Terjadi kesalahan saat menyimpan data",
      error: error.message
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

// ✅ Digunakan oleh doPost & manual testing
function setupSheetHeaders(sheet) {
  if (!sheet) throw new Error("Sheet tidak diberikan ke fungsi setupSheetHeaders");

  const headers = [
    'Timestamp', 'Submission ID', 'Nama Responden', 'Email', 'WhatsApp', 'Nama UMKM', 'Alamat', 'User Agent',
    'Scan Cost - Meja Putar', 'Scan Cost - Scanner Berputar', 'Scan Cost - Teknik Gantung',
    'Scan Time - Meja Putar', 'Scan Time - Scanner Berputar', 'Scan Time - Teknik Gantung',
    'Scan Ease - Meja Putar', 'Scan Ease - Scanner Berputar', 'Scan Ease - Teknik Gantung',
    'Scan Simplicity - Meja Putar', 'Scan Simplicity - Scanner Berputar', 'Scan Simplicity - Teknik Gantung',
    'Scan Akurasi - Meja Putar', 'Scan Akurasi - Scanner Berputar', 'Scan Akurasi - Teknik Gantung',
    'Scan Ukuran - Meja Putar', 'Scan Ukuran - Scanner Berputar', 'Scan Ukuran - Teknik Gantung',
    'Photo Cost - Multi-angle', 'Photo Cost - Turn-table',
    'Photo Time - Multi-angle', 'Photo Time - Turn-table',
    'Photo Ease - Multi-angle', 'Photo Ease - Turn-table',
    'Photo Simplicity - Multi-angle', 'Photo Simplicity - Turn-table',
    'Photo Akurasi - Multi-angle', 'Photo Akurasi - Turn-table',
    'Photo Ukuran - Multi-angle', 'Photo Ukuran - Turn-table',
    'Model Software - Tinkercad', 'Model Software - SketchUp', 'Model Software - Blender/Maya',
    'Model Learning - Primitif', 'Model Learning - Mesh', 'Model Learning - Sculpting',
    'Model Creativity - Sederhana', 'Model Creativity - Kompleks', 'Model Creativity - Organik',
    'Model Precision - Rendah', 'Model Precision - Menengah', 'Model Precision - Tinggi',
    'Model Time - Cepat', 'Model Time - Moderat', 'Model Time - Detail',
    'Model Resources - Laptop Standar', 'Model Resources - PC Gaming', 'Model Resources - Workstation',
    'Final Quality - 3D Scanner', 'Final Quality - Fotogrametri', 'Final Quality - Pemodelan Manual',
    'Effectiveness - 3D Scanner', 'Effectiveness - Fotogrametri', 'Effectiveness - Pemodelan Manual'
  ];

  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  sheet.setFrozenRows(1);
}

// ✅ Ubah data JSON jadi array baris sesuai header
function prepareRowData(data) {
  const r = data.respondent || {};
  const res = data.responses || {};
  const m = data.metadata || {};
  const rating = (cat, id, sub) => res?.[cat]?.[id]?.[sub] ?? '';

  return [
    data.timestamp || new Date().toISOString(),
    m.submissionId || '',
    r.name || '', r.email || '', r.whatsapp || '', r.umkmName || '', r.address || '', m.userAgent || '',
    rating('scanning3D', 'scan_cost', 'a'), rating('scanning3D', 'scan_cost', 'b'), rating('scanning3D', 'scan_cost', 'c'),
    rating('scanning3D', 'scan_time', 'a'), rating('scanning3D', 'scan_time', 'b'), rating('scanning3D', 'scan_time', 'c'),
    rating('scanning3D', 'scan_ease', 'a'), rating('scanning3D', 'scan_ease', 'b'), rating('scanning3D', 'scan_ease', 'c'),
    rating('scanning3D', 'scan_simplicity', 'a'), rating('scanning3D', 'scan_simplicity', 'b'), rating('scanning3D', 'scan_simplicity', 'c'),
    rating('scanning3D', 'scan_akurasi', 'a'), rating('scanning3D', 'scan_akurasi', 'b'), rating('scanning3D', 'scan_akurasi', 'c'),
    rating('scanning3D', 'scan_ukuran', 'a'), rating('scanning3D', 'scan_ukuran', 'b'), rating('scanning3D', 'scan_ukuran', 'c'),
    rating('photogrammetry', 'photo_cost', 'a'), rating('photogrammetry', 'photo_cost', 'b'),
    rating('photogrammetry', 'photo_time', 'a'), rating('photogrammetry', 'photo_time', 'b'),
    rating('photogrammetry', 'photo_ease', 'a'), rating('photogrammetry', 'photo_ease', 'b'),
    rating('photogrammetry', 'photo_simplicity', 'a'), rating('photogrammetry', 'photo_simplicity', 'b'),
    rating('photogrammetry', 'photo_akurasi', 'a'), rating('photogrammetry', 'photo_akurasi', 'b'),
    rating('photogrammetry', 'photo_ukuran', 'a'), rating('photogrammetry', 'photo_ukuran', 'b'),
    rating('modeling3D', 'model_software', 'a'), rating('modeling3D', 'model_software', 'b'), rating('modeling3D', 'model_software', 'c'),
    rating('modeling3D', 'model_learning', 'a'), rating('modeling3D', 'model_learning', 'b'), rating('modeling3D', 'model_learning', 'c'),
    rating('modeling3D', 'model_creativity', 'a'), rating('modeling3D', 'model_creativity', 'b'), rating('modeling3D', 'model_creativity', 'c'),
    rating('modeling3D', 'model_precision', 'a'), rating('modeling3D', 'model_precision', 'b'), rating('modeling3D', 'model_precision', 'c'),
    rating('modeling3D', 'model_time', 'a'), rating('modeling3D', 'model_time', 'b'), rating('modeling3D', 'model_time', 'c'),
    rating('modeling3D', 'model_resources', 'a'), rating('modeling3D', 'model_resources', 'b'), rating('modeling3D', 'model_resources', 'c'),
    rating('additional', 'final_quality', 'a'), rating('additional', 'final_quality', 'b'), rating('additional', 'final_quality', 'c'),
    rating('additional', 'effectiveness', 'a'), rating('additional', 'effectiveness', 'b'), rating('additional', 'effectiveness', 'c')
  ];
}

function runSetupHeaderManually() {
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = spreadsheet.getSheetByName(SHEET_NAME);

  if (!sheet) {
    // Jika tidak ada sheet, buat baru
    const allSheets = spreadsheet.getSheets();
    const firstSheet = allSheets[0];  
    if (firstSheet.getLastRow() === 0) {
      firstSheet.setName(SHEET_NAME);
      sheet = firstSheet;
    } else {
      sheet = spreadsheet.insertSheet(SHEET_NAME);
    }
  }

  if (!sheet) {
    throw new Error("❌ Gagal membuat sheet. Tidak ada sheet yang tersedia.");
  }

  setupSheetHeaders(sheet);
}
