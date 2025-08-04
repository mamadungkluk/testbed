// Test script untuk Google Apps Script
// Jalankan di browser console atau Node.js

const testGoogleAppsScript = async () => {
  // Ganti dengan URL Google Apps Script Anda
  const GOOGLE_APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyVflvTtWpmIAWu-5AiWMAqWeyeSPjXaJPTZ3xS99L4dZtZuB0mJdI40Lf7pHxYoAIWKg/exec';
  
  // Data test
  const testData = {
    timestamp: new Date().toISOString(),
    respondent: {
      name: "Test User",
      address: "Test Address",
      whatsapp: "08123456789",
      umkmName: "Test UMKM",
      email: "test@example.com"
    },
    responses: {
      scanning3D: {
        scan_cost: { a: "4", b: "3", c: "5" },
        scan_time: { a: "5", b: "3", c: "2" },
        scan_ease: { a: "4", b: "3", c: "2" },
        scan_simplicity: { a: "5", b: "3", c: "2" },
        scan_akurasi: { a: "4", b: "3", c: "4" },
        scan_ukuran: { a: "3", b: "4", c: "2" }
      },
      photogrammetry: {
        photo_cost: { a: "5", b: "2" },
        photo_time: { a: "3", b: "4" },
        photo_ease: { a: "4", b: "3" },
        photo_simplicity: { a: "5", b: "3" },
        photo_akurasi: { a: "3", b: "4" },
        photo_ukuran: { a: "4", b: "3" }
      },
      modeling3D: {
        model_software: { a: "5", b: "4", c: "2" },
        model_learning: { a: "5", b: "3", c: "1" },
        model_creativity: { a: "3", b: "4", c: "5" },
        model_precision: { a: "2", b: "4", c: "5" },
        model_time: { a: "5", b: "3", c: "1" },
        model_resources: { a: "5", b: "3", c: "1" }
      },
      additional: {
        final_quality: { a: "4", b: "3", c: "2" },
        effectiveness: { a: "4", b: "3", c: "2" }
      }
    },
    metadata: {
      userAgent: navigator.userAgent || "Test User Agent",
      submissionId: `test_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    }
  };

  try {
    console.log('🚀 Testing Google Apps Script...');
    console.log('📤 Sending test data:', testData);
    
    const response = await fetch(GOOGLE_APPS_SCRIPT_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(testData)
    });

    console.log('📥 Response status:', response.status);
    console.log('📥 Response headers:', response.headers);

    if (response.ok) {
      const result = await response.json();
      console.log('✅ Success! Response:', result);
      
      if (result.success) {
        console.log('🎉 Data berhasil disimpan ke Google Sheets!');
        console.log('📊 Submission ID:', result.submissionId || testData.metadata.submissionId);
        console.log('⏰ Timestamp:', result.timestamp);
      } else {
        console.error('❌ Google Apps Script error:', result.message);
      }
    } else {
      console.error('❌ HTTP Error:', response.status, response.statusText);
      const errorText = await response.text();
      console.error('❌ Error details:', errorText);
    }
  } catch (error) {
    console.error('❌ Network Error:', error);
    
    if (error.message.includes('CORS')) {
      console.error('🔧 CORS Error - Pastikan Google Apps Script sudah di-deploy dengan benar');
    }
    
    if (error.message.includes('fetch')) {
      console.error('🔧 Network Error - Periksa koneksi internet dan URL');
    }
  }
};

// Test GET request (optional)
const testGetRequest = async () => {
  const GOOGLE_APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyVflvTtWpmIAWu-5AiWMAqWeyeSPjXaJPTZ3xS99L4dZtZuB0mJdI40Lf7pHxYoAIWKg/exec';
  
  try {
    console.log('🔍 Testing GET request...');
    const response = await fetch(GOOGLE_APPS_SCRIPT_URL);
    const result = await response.json();
    console.log('✅ GET response:', result);
  } catch (error) {
    console.error('❌ GET request failed:', error);
  }
};

// Export untuk Node.js
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { testGoogleAppsScript, testGetRequest };
}

// Auto-run jika di browser
if (typeof window !== 'undefined') {
  console.log('🧪 Survey Test Script Loaded');
  console.log('📝 Untuk menjalankan test:');
  console.log('   testGoogleAppsScript()');
  console.log('   testGetRequest()');
} 