/**
 * Google Apps Script untuk Survey Submission - FINAL VERSION
 * Copy paste kode ini ke Google Apps Script Editor
 */

/**
 * Fungsi untuk menangani OPTIONS request (CORS preflight)
 * @param {Object} e - Event object yang berisi data request
 * @return {TextOutput} Response dengan header CORS
 */
function doOptions(e) {
  try {
    const output = ContentService.createTextOutput('');
    output.setMimeType(ContentService.MimeType.TEXT);
    output.setHeader('Access-Control-Allow-Origin', '*');
    output.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    output.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    output.setHeader('Access-Control-Max-Age', '86400');
    return output;
  } catch (error) {
    console.error("Error in doOptions:", error);
    return ContentService.createTextOutput('Error in OPTIONS')
      .setMimeType(ContentService.MimeType.TEXT);
  }
}

/**
 * Fungsi untuk menangani GET request (untuk testing koneksi)
 * @param {Object} e - Event object yang berisi data request
 * @return {TextOutput} Response dalam format JSON
 */
function doGet(e) {
  console.log("=== GET REQUEST ===");
  
  try {
    // Test akses spreadsheet
    let spreadsheetTest = "Not tested";
    let spreadsheetInfo = {};
    
    try {
      const spreadsheetId = '1P_Cs-8w0zDtYLG4nSkAtwygpMkydRHmeFgWV7uhzK2c';
      const spreadsheet = SpreadsheetApp.openById(spreadsheetId);
      spreadsheetTest = "Success - Spreadsheet accessible";
      spreadsheetInfo = {
        name: spreadsheet.getName(),
        id: spreadsheet.getId(),
        url: spreadsheet.getUrl()
      };
    } catch (spreadsheetError) {
      spreadsheetTest = "Failed - " + spreadsheetError.message;
    }
    
    const response = {
      success: true,
      message: 'Google Apps Script berjalan dengan baik',
      timestamp: new Date().toISOString(),
      params: e ? e.parameter || {} : {},
      spreadsheetTest: spreadsheetTest,
      spreadsheetInfo: spreadsheetInfo,
      instructions: 'Gunakan POST request dengan Content-Type: application/json untuk mengirim data survey'
    };
    
    const output = ContentService.createTextOutput(JSON.stringify(response));
    output.setMimeType(ContentService.MimeType.JSON);
    output.setHeader('Access-Control-Allow-Origin', '*');
    output.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    output.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    output.setHeader('Access-Control-Max-Age', '86400');
    return output;
      
  } catch (error) {
    console.error("Error in doGet:", error);
    const errorResponse = {
      success: false,
      message: 'Error dalam doGet',
      error: error.message,
      timestamp: new Date().toISOString()
    };
    
    const output = ContentService.createTextOutput(JSON.stringify(errorResponse));
    output.setMimeType(ContentService.MimeType.JSON);
    output.setHeader('Access-Control-Allow-Origin', '*');
    output.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    output.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    return output;
  }
}

/**
 * Fungsi utama untuk menangani POST request dari frontend
 * @param {Object} e - Event object yang berisi data request
 * @return {TextOutput} Response dalam format JSON
 */
function doPost(e) {
  console.log("=== MEMULAI PROSES POST REQUEST ===");
  
  // Default error response function
  const createErrorResponse = (message, error = null) => {
    const errorResponse = {
      success: false,
      message: message,
      timestamp: new Date().toISOString(),
      errorType: error ? error.name || 'Unknown' : 'Unknown',
      errorDetail: error ? error.toString() : message
    };
    
    try {
      const output = ContentService.createTextOutput(JSON.stringify(errorResponse));
      output.setMimeType(ContentService.MimeType.JSON);
      output.setHeader('Access-Control-Allow-Origin', '*');
      output.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
      output.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
      output.setHeader('Access-Control-Max-Age', '86400');
      return output;
    } catch (responseError) {
      console.error("Error creating error response:", responseError);
      // Fallback response
      return ContentService.createTextOutput('{"success":false,"message":"Internal server error"}')
        .setMimeType(ContentService.MimeType.JSON);
    }
  };
  
  try {
    // 1. Validasi Request Object
    if (!e) {
      console.error("Request object (e) tidak terdefinisi");
      return createErrorResponse("Request object tidak ditemukan");
    }
    
    // 2. Log informasi request yang tersedia
    console.log("Request object memiliki properti berikut:", Object.keys(e));
    
    // 3. Validasi Data POST
    if (!e.postData) {
      console.error("Tidak ada data POST ditemukan");
      return createErrorResponse("Data POST tidak ditemukan. Pastikan mengirim data dengan header 'Content-Type: application/json'");
    }
    
    // 4. Validasi Content-Type
    const contentType = e.postData.type || '';
    console.log("Content-Type:", contentType);
    
    // 5. Parse Data JSON dengan error handling yang lebih baik
    let jsonData;
    try {
      if (!e.postData.contents) {
        console.error("Data contents kosong atau tidak terdefinisi");
        return createErrorResponse("Data contents kosong atau tidak terdefinisi");
      }
      
      console.log("Raw data received:", e.postData.contents);
      jsonData = JSON.parse(e.postData.contents);
      console.log("Data JSON yang diterima:", JSON.stringify(jsonData, null, 2));
    } catch (parseError) {
      console.error("Error parsing JSON:", parseError);
      console.error("Raw data:", e.postData.contents);
      return createErrorResponse("Gagal parsing JSON: " + parseError.toString(), parseError);
    }

    // 6. Validasi Data Minimal
    if (!jsonData || typeof jsonData !== 'object') {
      return createErrorResponse("Data JSON tidak valid atau kosong");
    }
    
    // 7. Validasi Struktur Data dengan null checks
    const requiredFields = ['respondent', 'responses'];
    const missingFields = requiredFields.filter(field => !jsonData[field]);
    
    if (missingFields.length > 0) {
      return createErrorResponse(`Data wajib tidak lengkap. Field yang kurang: ${missingFields.join(', ')}`);
    }

    // 8. Buka Spreadsheet dengan error handling yang lebih baik
    const spreadsheetId = '1P_Cs-8w0zDtYLG4nSkAtwygpMkydRHmeFgWV7uhzK2c';
    let spreadsheet;
    
    try {
      console.log("Mencoba membuka spreadsheet dengan ID:", spreadsheetId);
      spreadsheet = SpreadsheetApp.openById(spreadsheetId);
      console.log("Spreadsheet berhasil dibuka:", spreadsheet.getName());
    } catch (spreadsheetError) {
      console.error("Error membuka spreadsheet:", spreadsheetError);
      
      // Coba buat spreadsheet baru jika gagal
      try {
        console.log("Mencoba membuat spreadsheet baru...");
        spreadsheet = SpreadsheetApp.create("Survey Responses - " + new Date().toISOString().split('T')[0]);
        console.log("Spreadsheet baru berhasil dibuat:", spreadsheet.getName());
        console.log("Spreadsheet ID baru:", spreadsheet.getId());
        console.log("⚠️ PERHATIAN: Update spreadsheet ID di Google Apps Script menjadi:", spreadsheet.getId());
      } catch (createError) {
        console.error("Error membuat spreadsheet baru:", createError);
        return createErrorResponse("Gagal membuka atau membuat spreadsheet: " + spreadsheetError.message + " | Create error: " + createError.message);
      }
    }

    // 9. Siapkan Sheet dengan error handling
    const sheetName = 'Survey Responses';
    let sheet = spreadsheet.getSheetByName(sheetName);
    
    if (!sheet) {
      console.log("Sheet tidak ditemukan, membuat sheet baru...");
      try {
        sheet = spreadsheet.insertSheet(sheetName);
        setupSheetHeaders(sheet);
        console.log("Sheet baru berhasil dibuat dengan headers:", sheetName);
      } catch (sheetError) {
        console.error("Error membuat sheet:", sheetError);
        return createErrorResponse("Gagal membuat sheet: " + sheetError.message, sheetError);
      }
    } else {
      console.log("Sheet ditemukan:", sheetName);
    }

    // 10. Siapkan Data untuk Ditambahkan dengan validasi
    let rowData;
    try {
      rowData = prepareRowData(jsonData);
      console.log("Data baris yang akan ditambahkan:", rowData);
      console.log("Jumlah kolom data:", rowData.length);
    } catch (dataError) {
      console.error("Error menyiapkan data:", dataError);
      return createErrorResponse("Gagal menyiapkan data: " + dataError.message, dataError);
    }

    // 11. Tambahkan Data ke Sheet dengan error handling
    try {
      console.log("Mencoba menambahkan data ke sheet...");
      sheet.appendRow(rowData);
      const lastRow = sheet.getLastRow();
      console.log(`Data berhasil ditambahkan ke baris ${lastRow}`);
      
      // Verifikasi data yang ditambahkan
      const addedData = sheet.getRange(lastRow, 1, 1, rowData.length).getValues()[0];
      console.log("Data yang berhasil ditambahkan:", addedData);
      
      // 12. Kirim Response Sukses
      const successResponse = {
        success: true,
        message: 'Data survey berhasil disimpan',
        timestamp: new Date().toISOString(),
        rowNumber: lastRow,
        submissionId: jsonData.metadata?.submissionId || 'unknown',
        spreadsheetName: spreadsheet.getName(),
        sheetName: sheetName,
        dataColumns: rowData.length
      };
      
      const output = ContentService.createTextOutput(JSON.stringify(successResponse));
      output.setMimeType(ContentService.MimeType.JSON);
      output.setHeader('Access-Control-Allow-Origin', '*');
      output.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
      output.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
      output.setHeader('Access-Control-Max-Age', '86400');
      return output;
        
    } catch (appendError) {
      console.error("Error menambahkan data ke sheet:", appendError);
      return createErrorResponse("Gagal menambahkan data ke sheet: " + appendError.message, appendError);
    }

  } catch (error) {
    // 13. Handle Error dengan detail yang lebih baik
    console.error("Error dalam doPost:", error);
    console.error("Error stack:", error.stack);
    console.error("Error name:", error.name);
    console.error("Error message:", error.message);
    
    return createErrorResponse("Terjadi kesalahan saat memproses data", error);
  } finally {
    console.log("=== PROSES POST REQUEST SELESAI ===");
  }
}

/**
 * Fungsi untuk menyiapkan header sheet
 * @param {Sheet} sheet - Objek sheet yang akan diatur
 */
function setupSheetHeaders(sheet) {
  const headers = [
    'Timestamp',
    'Submission ID',
    'Nama Responden',
    'Email',
    'WhatsApp',
    'Nama UMKM',
    'Alamat',
    'User Agent',
    // Scanning 3D
    'Scan Cost - Meja Putar',
    'Scan Cost - Scanner Berputar',
    'Scan Cost - Teknik Gantung',
    'Scan Time - Meja Putar',
    'Scan Time - Scanner Berputar',
    'Scan Time - Teknik Gantung',
    'Scan Ease - Meja Putar',
    'Scan Ease - Scanner Berputar',
    'Scan Ease - Teknik Gantung',
    'Scan Simplicity - Meja Putar',
    'Scan Simplicity - Scanner Berputar',
    'Scan Simplicity - Teknik Gantung',
    'Scan Akurasi - Meja Putar',
    'Scan Akurasi - Scanner Berputar',
    'Scan Akurasi - Teknik Gantung',
    'Scan Ukuran - Meja Putar',
    'Scan Ukuran - Scanner Berputar',
    'Scan Ukuran - Teknik Gantung',
    // Photogrammetry
    'Photo Cost - Multi-angle',
    'Photo Cost - Turn-table',
    'Photo Time - Multi-angle',
    'Photo Time - Turn-table',
    'Photo Ease - Multi-angle',
    'Photo Ease - Turn-table',
    'Photo Simplicity - Multi-angle',
    'Photo Simplicity - Turn-table',
    'Photo Akurasi - Multi-angle',
    'Photo Akurasi - Turn-table',
    'Photo Ukuran - Multi-angle',
    'Photo Ukuran - Turn-table',
    // Modeling 3D
    'Model Software - Tinkercad',
    'Model Software - SketchUp',
    'Model Software - Blender/Maya',
    'Model Learning - Primitif',
    'Model Learning - Mesh',
    'Model Learning - Sculpting',
    'Model Creativity - Sederhana',
    'Model Creativity - Kompleks',
    'Model Creativity - Organik',
    'Model Precision - Rendah',
    'Model Precision - Menengah',
    'Model Precision - Tinggi',
    'Model Time - Cepat',
    'Model Time - Moderat',
    'Model Time - Detail',
    'Model Resources - Laptop Standar',
    'Model Resources - PC Gaming',
    'Model Resources - Workstation',
    // Additional
    'Final Quality - 3D Scanner',
    'Final Quality - Fotogrametri',
    'Final Quality - Pemodelan Manual',
    'Effectiveness - 3D Scanner',
    'Effectiveness - Fotogrametri',
    'Effectiveness - Pemodelan Manual'
  ];

  // Set header
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);

  // Format header
  const headerRange = sheet.getRange(1, 1, 1, headers.length);
  headerRange.setFontWeight('bold');
  headerRange.setBackground('#4285f4');
  headerRange.setFontColor('white');
  sheet.setFrozenRows(1);
  
  // Set lebar kolom
  sheet.setColumnWidth(1, 180); // Timestamp
  sheet.setColumnWidth(2, 120); // Submission ID
  sheet.setColumnWidth(3, 150); // Nama Responden
  sheet.setColumnWidth(4, 200); // Email
  sheet.setColumnWidth(5, 120); // WhatsApp
  sheet.setColumnWidth(6, 150); // Nama UMKM
  sheet.setColumnWidth(7, 250); // Alamat
  sheet.setColumnWidth(8, 250); // User Agent
}

/**
 * Fungsi untuk menyiapkan data baris dari input JSON dengan null checks
 * @param {Object} data - Data dari frontend
 * @return {Array} Array data yang siap ditulis ke sheet
 */
function prepareRowData(data) {
  // Validasi input data
  if (!data || typeof data !== 'object') {
    throw new Error("Data input tidak valid");
  }
  
  const respondent = data.respondent || {};
  const responses = data.responses || {};
  const metadata = data.metadata || {};
  
  // Fungsi helper untuk mendapatkan rating dengan null checks
  const getRating = (category, questionId, subId) => {
    try {
      if (!responses[category]) return '';
      if (!responses[category][questionId]) return '';
      return responses[category][questionId][subId] || '';
    } catch (error) {
      console.error(`Error mendapatkan rating untuk ${category}.${questionId}.${subId}:`, error);
      return '';
    }
  };

  return [
    // Metadata
    data.timestamp || new Date().toISOString(),
    metadata.submissionId || '',
    
    // Data Responden
    respondent.name || '',
    respondent.email || '',
    respondent.whatsapp || '',
    respondent.umkmName || '',
    respondent.address || '',
    metadata.userAgent || '',
    
    // Scanning 3D
    getRating('scanning3D', 'scan_cost', 'a'),
    getRating('scanning3D', 'scan_cost', 'b'),
    getRating('scanning3D', 'scan_cost', 'c'),
    getRating('scanning3D', 'scan_time', 'a'),
    getRating('scanning3D', 'scan_time', 'b'),
    getRating('scanning3D', 'scan_time', 'c'),
    getRating('scanning3D', 'scan_ease', 'a'),
    getRating('scanning3D', 'scan_ease', 'b'),
    getRating('scanning3D', 'scan_ease', 'c'),
    getRating('scanning3D', 'scan_simplicity', 'a'),
    getRating('scanning3D', 'scan_simplicity', 'b'),
    getRating('scanning3D', 'scan_simplicity', 'c'),
    getRating('scanning3D', 'scan_akurasi', 'a'),
    getRating('scanning3D', 'scan_akurasi', 'b'),
    getRating('scanning3D', 'scan_akurasi', 'c'),
    getRating('scanning3D', 'scan_ukuran', 'a'),
    getRating('scanning3D', 'scan_ukuran', 'b'),
    getRating('scanning3D', 'scan_ukuran', 'c'),
    
    // Photogrammetry
    getRating('photogrammetry', 'photo_cost', 'a'),
    getRating('photogrammetry', 'photo_cost', 'b'),
    getRating('photogrammetry', 'photo_time', 'a'),
    getRating('photogrammetry', 'photo_time', 'b'),
    getRating('photogrammetry', 'photo_ease', 'a'),
    getRating('photogrammetry', 'photo_ease', 'b'),
    getRating('photogrammetry', 'photo_simplicity', 'a'),
    getRating('photogrammetry', 'photo_simplicity', 'b'),
    getRating('photogrammetry', 'photo_akurasi', 'a'),
    getRating('photogrammetry', 'photo_akurasi', 'b'),
    getRating('photogrammetry', 'photo_ukuran', 'a'),
    getRating('photogrammetry', 'photo_ukuran', 'b'),
    
    // Modeling 3D
    getRating('modeling3D', 'model_software', 'a'),
    getRating('modeling3D', 'model_software', 'b'),
    getRating('modeling3D', 'model_software', 'c'),
    getRating('modeling3D', 'model_learning', 'a'),
    getRating('modeling3D', 'model_learning', 'b'),
    getRating('modeling3D', 'model_learning', 'c'),
    getRating('modeling3D', 'model_creativity', 'a'),
    getRating('modeling3D', 'model_creativity', 'b'),
    getRating('modeling3D', 'model_creativity', 'c'),
    getRating('modeling3D', 'model_precision', 'a'),
    getRating('modeling3D', 'model_precision', 'b'),
    getRating('modeling3D', 'model_precision', 'c'),
    getRating('modeling3D', 'model_time', 'a'),
    getRating('modeling3D', 'model_time', 'b'),
    getRating('modeling3D', 'model_time', 'c'),
    getRating('modeling3D', 'model_resources', 'a'),
    getRating('modeling3D', 'model_resources', 'b'),
    getRating('modeling3D', 'model_resources', 'c'),
    
    // Additional
    getRating('additional', 'final_quality', 'a'),
    getRating('additional', 'final_quality', 'b'),
    getRating('additional', 'final_quality', 'c'),
    getRating('additional', 'effectiveness', 'a'),
    getRating('additional', 'effectiveness', 'b'),
    getRating('additional', 'effectiveness', 'c')
  ];
}

/**
 * Fungsi untuk testing akses spreadsheet
 * @return {String} Hasil testing
 */
function testSpreadsheetAccess() {
  try {
    const spreadsheetId = '1P_Cs-8w0zDtYLG4nSkAtwygpMkydRHmeFgWV7uhzK2c';
    const spreadsheet = SpreadsheetApp.openById(spreadsheetId);
    const sheetName = 'Test Access';
    
    // Coba buat sheet baru
    let sheet = spreadsheet.getSheetByName(sheetName);
    if (!sheet) {
      sheet = spreadsheet.insertSheet(sheetName);
    }
    
    // Tulis data test
    const testData = [
      ['Test Data', new Date(), 'Success']
    ];
    sheet.getRange(1, 1, testData.length, testData[0].length).setValues(testData);
    
    // Baca data untuk verifikasi
    const readData = sheet.getRange(1, 1, 1, 3).getValues();
    
    return "Test berhasil:\n" + JSON.stringify({
      spreadsheetId: spreadsheetId,
      sheetName: sheetName,
      dataWritten: testData,
      dataRead: readData
    }, null, 2);
    
  } catch (error) {
    return "Test gagal:\n" + error.toString();
  }
}

/**
 * Fungsi untuk setup spreadsheet baru
 * @return {Object} Info spreadsheet yang dibuat
 */
function setupNewSpreadsheet() {
  try {
    const spreadsheet = SpreadsheetApp.create("Survey Responses - " + new Date().toISOString().split('T')[0]);
    const spreadsheetId = spreadsheet.getId();
    const sheetName = 'Survey Responses';
    
    // Buat sheet dengan headers
    const sheet = spreadsheet.insertSheet(sheetName);
    setupSheetHeaders(sheet);
    
    console.log("Spreadsheet baru dibuat:");
    console.log("ID:", spreadsheetId);
    console.log("URL:", spreadsheet.getUrl());
    console.log("Update line 89 di google-apps-script.js menjadi:");
    console.log("const spreadsheetId = '" + spreadsheetId + "';");
    
    return {
      success: true,
      spreadsheetId: spreadsheetId,
      spreadsheetName: spreadsheet.getName(),
      spreadsheetUrl: spreadsheet.getUrl(),
      sheetName: sheetName
    };
    
  } catch (error) {
    console.error("Error membuat spreadsheet baru:", error);
    return {
      success: false,
      error: error.message
    };
  }
} 