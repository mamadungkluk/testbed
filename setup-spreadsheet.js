/**
 * Script untuk setup dan test Google Spreadsheet
 * Jalankan di Google Apps Script Editor
 */

function setupSpreadsheet() {
  console.log("=== SETUP SPREADSHEET ===");
  
  try {
    // 1. Buat spreadsheet baru
    console.log("1. Membuat spreadsheet baru...");
    const spreadsheet = SpreadsheetApp.create("Survey Responses - " + new Date().toISOString().split('T')[0]);
    const spreadsheetId = spreadsheet.getId();
    const spreadsheetName = spreadsheet.getName();
    
    console.log("✅ Spreadsheet berhasil dibuat:");
    console.log("   - Nama:", spreadsheetName);
    console.log("   - ID:", spreadsheetId);
    console.log("   - URL:", spreadsheet.getUrl());
    
    // 2. Buat sheet dengan headers
    console.log("\n2. Membuat sheet dengan headers...");
    const sheetName = 'Survey Responses';
    const sheet = spreadsheet.insertSheet(sheetName);
    
    // Setup headers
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
    
    // Set headers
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
    
    console.log("✅ Sheet berhasil dibuat dengan", headers.length, "kolom");
    
    // 3. Test data
    console.log("\n3. Menambahkan data test...");
    const testData = [
      new Date().toISOString(),
      'test_' + Date.now(),
      'Test User',
      'test@example.com',
      '08123456789',
      'Test UMKM',
      'Test Address',
      'Test Script',
      // Scanning 3D test data
      '5', '3', '4', '4', '5', '3', '5', '4', '3', '5', '3', '4', '4', '3', '5', '4', '3', '2',
      // Photogrammetry test data
      '5', '2', '3', '5', '4', '5', '5', '3', '3', '5', '5', '3',
      // Modeling 3D test data
      '5', '4', '2', '5', '3', '1', '3', '4', '5', '2', '4', '5', '5', '3', '1', '5', '3', '1',
      // Additional test data
      '4', '5', '3', '4', '5', '3'
    ];
    
    sheet.appendRow(testData);
    const lastRow = sheet.getLastRow();
    console.log("✅ Data test berhasil ditambahkan ke baris", lastRow);
    
    // 4. Verifikasi
    console.log("\n4. Verifikasi data...");
    const addedData = sheet.getRange(lastRow, 1, 1, testData.length).getValues()[0];
    console.log("Data yang ditambahkan:", addedData);
    
    // 5. Output informasi penting
    console.log("\n" + "=".repeat(50));
    console.log("🎉 SETUP BERHASIL!");
    console.log("=".repeat(50));
    console.log("📊 Spreadsheet Info:");
    console.log("   - Nama:", spreadsheetName);
    console.log("   - ID:", spreadsheetId);
    console.log("   - URL:", spreadsheet.getUrl());
    console.log("   - Sheet:", sheetName);
    console.log("   - Total Kolom:", headers.length);
    console.log("   - Data Test Baris:", lastRow);
    
    console.log("\n🔧 LANGKAH SELANJUTNYA:");
    console.log("1. Copy spreadsheet ID:", spreadsheetId);
    console.log("2. Update di google-apps-script.js line 89:");
    console.log("   const spreadsheetId = '" + spreadsheetId + "';");
    console.log("3. Deploy ulang Google Apps Script");
    console.log("4. Test survey submission");
    
    return {
      success: true,
      spreadsheetId: spreadsheetId,
      spreadsheetName: spreadsheetName,
      spreadsheetUrl: spreadsheet.getUrl(),
      sheetName: sheetName,
      totalColumns: headers.length,
      testRow: lastRow
    };
    
  } catch (error) {
    console.error("❌ Error dalam setup:", error);
    console.error("Error details:", {
      message: error.message,
      name: error.name,
      stack: error.stack
    });
    
    return {
      success: false,
      error: error.message
    };
  }
}

function testSpreadsheetAccess() {
  console.log("=== TEST SPREADSHEET ACCESS ===");
  
  try {
    // Test dengan ID yang ada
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
      
      if (lastRow > 0) {
        const headers = surveySheet.getRange(1, 1, 1, lastCol).getValues()[0];
        console.log("   - Headers:", headers);
      }
    } else {
      console.log("❌ Sheet 'Survey Responses' tidak ditemukan");
    }
    
    return {
      success: true,
      spreadsheetName: spreadsheet.getName(),
      sheets: sheets.map(s => s.getName())
    };
    
  } catch (error) {
    console.error("❌ Error mengakses spreadsheet:", error);
    return {
      success: false,
      error: error.message
    };
  }
}

function addTestData() {
  console.log("=== ADD TEST DATA ===");
  
  try {
    const spreadsheetId = '1vp0tnHvmi8iLFIT3hvBd8Vbpq8keCWsuezzQ7bzbBwk';
    const spreadsheet = SpreadsheetApp.openById(spreadsheetId);
    const sheet = spreadsheet.getSheetByName('Survey Responses');
    
    if (!sheet) {
      console.log("❌ Sheet 'Survey Responses' tidak ditemukan");
      return { success: false, error: "Sheet tidak ditemukan" };
    }
    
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
    const lastRow = sheet.getLastRow();
    
    console.log("✅ Data test manual berhasil ditambahkan ke baris", lastRow);
    
    return {
      success: true,
      rowNumber: lastRow,
      dataLength: testData.length
    };
    
  } catch (error) {
    console.error("❌ Error menambahkan data test:", error);
    return {
      success: false,
      error: error.message
    };
  }
} 