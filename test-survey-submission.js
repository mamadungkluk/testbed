/**
 * Test script untuk memverifikasi survey submission
 * Jalankan dengan: node test-survey-submission.js
 */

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
      scan_cost: { a: "5", b: "3", c: "4" },
      scan_time: { a: "4", b: "5", c: "3" },
      scan_ease: { a: "5", b: "4", c: "3" },
      scan_simplicity: { a: "5", b: "3", c: "4" },
      scan_akurasi: { a: "4", b: "3", c: "5" },
      scan_ukuran: { a: "4", b: "3", c: "2" }
    },
    photogrammetry: {
      photo_cost: { a: "5", b: "2" },
      photo_time: { a: "3", b: "5" },
      photo_ease: { a: "4", b: "5" },
      photo_simplicity: { a: "5", b: "3" },
      photo_akurasi: { a: "3", b: "5" },
      photo_ukuran: { a: "5", b: "3" }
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
      final_quality: { a: "4", b: "5", c: "3" },
      effectiveness: { a: "4", b: "5", c: "3" }
    }
  },
  metadata: {
    userAgent: "Test Script",
    submissionId: `test_${Date.now()}_${Math.random().toString(36).substring(2, 15)}`
  }
};

const urls = [
  'https://script.google.com/a/macros/webmail.uad.ac.id/s/AKfycbwRUuYuKpSrnMuTVtJJg7eZxVMemy3i8sYhydidaABBdp1DMKDjJyV3Xc6HXm9Ut0t9Lg/exec'
];

async function testConnection(url) {
  console.log(`\n🔍 Testing connection to: ${url}`);
  
  try {
    const response = await fetch(`${url}?test=true`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      }
    });
    
    console.log(`✅ GET Response: ${response.status} ${response.statusText}`);
    
    if (response.ok) {
      const data = await response.json();
      console.log('📄 Response data:', JSON.stringify(data, null, 2));
      return true;
    } else {
      console.log(`❌ GET failed: ${response.status} ${response.statusText}`);
      return false;
    }
  } catch (error) {
    console.log(`❌ GET error: ${error.message}`);
    return false;
  }
}

async function testSubmission(url) {
  console.log(`\n📤 Testing submission to: ${url}`);
  
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(testData)
    });
    
    console.log(`📊 POST Response: ${response.status} ${response.statusText}`);
    console.log(`📊 Response type: ${response.type}`);
    
    if (response.ok || response.type === 'opaque') {
      console.log('✅ Submission successful!');
      
      if (response.type !== 'opaque') {
        try {
          const data = await response.json();
          console.log('📄 Response data:', JSON.stringify(data, null, 2));
        } catch (e) {
          console.log('⚠️ Could not read response data');
        }
      }
      
      return true;
    } else {
      console.log(`❌ Submission failed: ${response.status} ${response.statusText}`);
      
      if (response.type !== 'opaque') {
        try {
          const errorText = await response.text();
          console.log('📄 Error response:', errorText);
        } catch (e) {
          console.log('⚠️ Could not read error response');
        }
      }
      
      return false;
    }
  } catch (error) {
    console.log(`❌ Submission error: ${error.message}`);
    return false;
  }
}

async function runTests() {
  console.log('🚀 Starting Survey Submission Tests...\n');
  console.log('📋 Test data:', JSON.stringify(testData, null, 2));
  
  let connectionSuccess = false;
  let submissionSuccess = false;
  
  for (const url of urls) {
    // Test connection
    const connectionOk = await testConnection(url);
    if (connectionOk) {
      connectionSuccess = true;
      
      // Test submission
      const submissionOk = await testSubmission(url);
      if (submissionOk) {
        submissionSuccess = true;
        break;
      }
    }
  }
  
  console.log('\n📊 Test Results:');
  console.log(`🔗 Connection: ${connectionSuccess ? '✅ SUCCESS' : '❌ FAILED'}`);
  console.log(`📤 Submission: ${submissionSuccess ? '✅ SUCCESS' : '❌ FAILED'}`);
  
  if (connectionSuccess && submissionSuccess) {
    console.log('\n🎉 All tests passed! Survey submission is working correctly.');
  } else {
    console.log('\n⚠️ Some tests failed. Check the error messages above.');
    
    if (!connectionSuccess) {
      console.log('\n💡 Connection troubleshooting:');
      console.log('1. Check if Google Apps Script is deployed as web app');
      console.log('2. Verify the URL is correct');
      console.log('3. Check if "Who has access" is set to "Anyone"');
    }
    
    if (!submissionSuccess) {
      console.log('\n💡 Submission troubleshooting:');
      console.log('1. Check Google Apps Script logs for errors');
      console.log('2. Verify spreadsheet ID is correct');
      console.log('3. Check spreadsheet permissions');
      console.log('4. Look for CORS issues in browser console');
    }
  }
}

// Run tests if this file is executed directly
if (typeof window === 'undefined') {
  // Node.js environment
  const fetch = require('node-fetch');
  runTests().catch(console.error);
} else {
  // Browser environment
  console.log('🌐 Running in browser environment');
  runTests().catch(console.error);
} 