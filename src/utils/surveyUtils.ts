// Utility functions untuk survey

export interface SurveySubmissionData {
  timestamp: string;
  respondent: {
    name: string;
    address: string;
    whatsapp: string;
    umkmName: string;
    email: string;
  };
  responses: {
    scanning3D: { [key: string]: { [subKey: string]: string } };
    photogrammetry: { [key: string]: { [subKey: string]: string } };
    modeling3D: { [key: string]: { [subKey: string]: string } };
    additional: { [key: string]: { [subKey: string]: string } };
  };
  metadata: {
    userAgent: string;
    submissionId: string;
    errorMessage?: string;
  };
}

// Validasi data sebelum submit
export const validateSubmissionData = (data: SurveySubmissionData): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];

  // Validasi respondent data
  if (!data.respondent.name?.trim()) {
    errors.push('Nama responden harus diisi');
  }
  if (!data.respondent.email?.trim()) {
    errors.push('Email harus diisi');
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.respondent.email)) {
    errors.push('Format email tidak valid');
  }
  if (!data.respondent.whatsapp?.trim()) {
    errors.push('Nomor WhatsApp harus diisi');
  }
  if (!data.respondent.umkmName?.trim()) {
    errors.push('Nama UMKM harus diisi');
  }
  if (!data.respondent.address?.trim()) {
    errors.push('Alamat harus diisi');
  }

  // Validasi responses
  const categories = ['scanning3D', 'photogrammetry', 'modeling3D', 'additional'];
  categories.forEach(category => {
    const categoryResponses = data.responses[category as keyof typeof data.responses];
    if (!categoryResponses || Object.keys(categoryResponses).length === 0) {
      errors.push(`Kategori ${category} belum diisi`);
    }
  });

  return {
    isValid: errors.length === 0,
    errors
  };
};

// Generate submission ID
export function generateSubmissionId(): string {
  return `survey_${Date.now()}_${Math.random().toString(36).substring(2, 15)}`;
}

// Format data untuk Google Sheets
export const formatDataForSheets = (data: SurveySubmissionData) => {
  const ratingLabels = {
    '1': 'Sangat Tidak Setuju',
    '2': 'Tidak Setuju',
    '3': 'Netral',
    '4': 'Setuju',
    '5': 'Sangat Setuju'
  };

  const getRatingWithLabel = (category: string, questionId: string, subId: string): string => {
    const rating = data.responses[category as keyof typeof data.responses]?.[questionId]?.[subId];
    return rating ? `${rating} (${ratingLabels[rating as keyof typeof ratingLabels]})` : '';
  };

  return {
    timestamp: data.timestamp,
    submissionId: data.metadata.submissionId,
    respondent: data.respondent,
    userAgent: data.metadata.userAgent,
    ratings: {
      scanning3D: {
        scan_cost: {
          meja_putar: getRatingWithLabel('scanning3D', 'scan_cost', 'a'),
          scanner_berputar: getRatingWithLabel('scanning3D', 'scan_cost', 'b'),
          teknik_gantung: getRatingWithLabel('scanning3D', 'scan_cost', 'c')
        },
        scan_time: {
          meja_putar: getRatingWithLabel('scanning3D', 'scan_time', 'a'),
          scanner_berputar: getRatingWithLabel('scanning3D', 'scan_time', 'b'),
          teknik_gantung: getRatingWithLabel('scanning3D', 'scan_time', 'c')
        },
        scan_ease: {
          meja_putar: getRatingWithLabel('scanning3D', 'scan_ease', 'a'),
          scanner_berputar: getRatingWithLabel('scanning3D', 'scan_ease', 'b'),
          teknik_gantung: getRatingWithLabel('scanning3D', 'scan_ease', 'c')
        },
        scan_simplicity: {
          meja_putar: getRatingWithLabel('scanning3D', 'scan_simplicity', 'a'),
          scanner_berputar: getRatingWithLabel('scanning3D', 'scan_simplicity', 'b'),
          teknik_gantung: getRatingWithLabel('scanning3D', 'scan_simplicity', 'c')
        },
        scan_akurasi: {
          meja_putar: getRatingWithLabel('scanning3D', 'scan_akurasi', 'a'),
          scanner_berputar: getRatingWithLabel('scanning3D', 'scan_akurasi', 'b'),
          teknik_gantung: getRatingWithLabel('scanning3D', 'scan_akurasi', 'c')
        },
        scan_ukuran: {
          meja_putar: getRatingWithLabel('scanning3D', 'scan_ukuran', 'a'),
          scanner_berputar: getRatingWithLabel('scanning3D', 'scan_ukuran', 'b'),
          teknik_gantung: getRatingWithLabel('scanning3D', 'scan_ukuran', 'c')
        }
      },
      photogrammetry: {
        photo_cost: {
          multi_angle: getRatingWithLabel('photogrammetry', 'photo_cost', 'a'),
          turn_table: getRatingWithLabel('photogrammetry', 'photo_cost', 'b')
        },
        photo_time: {
          multi_angle: getRatingWithLabel('photogrammetry', 'photo_time', 'a'),
          turn_table: getRatingWithLabel('photogrammetry', 'photo_time', 'b')
        },
        photo_ease: {
          multi_angle: getRatingWithLabel('photogrammetry', 'photo_ease', 'a'),
          turn_table: getRatingWithLabel('photogrammetry', 'photo_ease', 'b')
        },
        photo_simplicity: {
          multi_angle: getRatingWithLabel('photogrammetry', 'photo_simplicity', 'a'),
          turn_table: getRatingWithLabel('photogrammetry', 'photo_simplicity', 'b')
        },
        photo_akurasi: {
          multi_angle: getRatingWithLabel('photogrammetry', 'photo_akurasi', 'a'),
          turn_table: getRatingWithLabel('photogrammetry', 'photo_akurasi', 'b')
        },
        photo_ukuran: {
          multi_angle: getRatingWithLabel('photogrammetry', 'photo_ukuran', 'a'),
          turn_table: getRatingWithLabel('photogrammetry', 'photo_ukuran', 'b')
        }
      },
      modeling3D: {
        model_software: {
          tinkercad: getRatingWithLabel('modeling3D', 'model_software', 'a'),
          sketchup: getRatingWithLabel('modeling3D', 'model_software', 'b'),
          blender_maya: getRatingWithLabel('modeling3D', 'model_software', 'c')
        },
        model_learning: {
          primitif: getRatingWithLabel('modeling3D', 'model_learning', 'a'),
          mesh: getRatingWithLabel('modeling3D', 'model_learning', 'b'),
          sculpting: getRatingWithLabel('modeling3D', 'model_learning', 'c')
        },
        model_creativity: {
          sederhana: getRatingWithLabel('modeling3D', 'model_creativity', 'a'),
          kompleks: getRatingWithLabel('modeling3D', 'model_creativity', 'b'),
          organik: getRatingWithLabel('modeling3D', 'model_creativity', 'c')
        },
        model_precision: {
          rendah: getRatingWithLabel('modeling3D', 'model_precision', 'a'),
          menengah: getRatingWithLabel('modeling3D', 'model_precision', 'b'),
          tinggi: getRatingWithLabel('modeling3D', 'model_precision', 'c')
        },
        model_time: {
          cepat: getRatingWithLabel('modeling3D', 'model_time', 'a'),
          moderat: getRatingWithLabel('modeling3D', 'model_time', 'b'),
          detail: getRatingWithLabel('modeling3D', 'model_time', 'c')
        },
        model_resources: {
          laptop_standar: getRatingWithLabel('modeling3D', 'model_resources', 'a'),
          pc_gaming: getRatingWithLabel('modeling3D', 'model_resources', 'b'),
          workstation: getRatingWithLabel('modeling3D', 'model_resources', 'c')
        }
      },
      additional: {
        final_quality: {
          scanner_3d: getRatingWithLabel('additional', 'final_quality', 'a'),
          fotogrametri: getRatingWithLabel('additional', 'final_quality', 'b'),
          pemodelan_manual: getRatingWithLabel('additional', 'final_quality', 'c')
        },
        effectiveness: {
          scanner_3d: getRatingWithLabel('additional', 'effectiveness', 'a'),
          fotogrametri: getRatingWithLabel('additional', 'effectiveness', 'b'),
          pemodelan_manual: getRatingWithLabel('additional', 'effectiveness', 'c')
        }
      }
    }
  };
};

// Error handling untuk API calls
export const handleApiError = (error: any): string => {
  console.log('Handling error:', error);
  
  // Network errors
  if (error.name === 'TypeError' && error.message.includes('fetch')) {
    return 'Tidak dapat terhubung ke server. Periksa koneksi internet Anda.';
  }
  
  // CORS errors
  if (error.message?.includes('CORS') || error.message?.includes('cross-origin')) {
    return 'Error CORS: Pastikan Google Apps Script sudah di-deploy dengan benar sebagai web app dengan akses "Anyone".';
  }
  
  // HTTP status errors
  if (error.message?.includes('404')) {
    return 'URL Google Apps Script tidak ditemukan. Periksa URL yang digunakan di file .env.';
  }
  
  if (error.message?.includes('403')) {
    return 'Akses ditolak. Periksa pengaturan akses Google Apps Script.';
  }
  
  if (error.message?.includes('401')) {
    return 'Autentikasi diperlukan. Pastikan Google Apps Script diatur dengan akses yang benar.';
  }
  
  if (error.message?.includes('500')) {
    return 'Error server internal di Google Apps Script. Periksa log eksekusi di Google Apps Script.';
  }
  
  // Opaque response errors
  if (error.message?.includes('opaque') || error.message?.includes('no-cors')) {
    return 'Respons tidak dapat dibaca karena mode no-cors. Ini normal, tetapi tidak dapat memverifikasi keberhasilan.';
  }
  
  // Google Sheets specific errors
  if (error.message?.includes('Spreadsheet') || error.message?.includes('sheet')) {
    return 'Error terkait Google Sheets. Pastikan ID spreadsheet benar dan Anda memiliki akses.';
  }
  
  // Timeout errors
  if (error.message?.includes('timeout') || error.name === 'AbortError') {
    return 'Request timeout. Koneksi internet mungkin lambat atau server tidak merespons.';
  }
  
  // Multiple URL failures
  if (error.message?.includes('Semua URL gagal')) {
    return 'Semua endpoint gagal. Periksa koneksi internet dan pastikan Google Apps Script aktif.';
  }
  
  // Fallback
  return error.message || 'Terjadi kesalahan yang tidak diketahui. Silakan coba lagi atau hubungi administrator.';
};

// Local storage utilities
export const saveToLocalStorage = (key: string, data: any): void => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.warn('Failed to save to localStorage:', error);
  }
};

export const loadFromLocalStorage = (key: string): any => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : null;
  } catch (error) {
    console.warn('Failed to load from localStorage:', error);
    return null;
  }
};

export const clearLocalStorage = (key: string): void => {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.warn('Failed to clear localStorage:', error);
  }
};