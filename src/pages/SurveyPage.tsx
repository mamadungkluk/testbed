import React, { useState, useEffect } from 'react';
import GlassCard from '../components/GlassCard';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Building, Smartphone, Monitor, Send, ArrowLeft, ArrowRight, CheckCircle, Camera, Cuboid as Cube, Wrench, FileText, MapPin, Phone, Mail, AlertCircle, Clock, Star } from 'lucide-react';
import {
  validateSubmissionData,
  generateSubmissionId,
  handleApiError,
  saveToLocalStorage,
  loadFromLocalStorage,
  clearLocalStorage,
  type SurveySubmissionData
} from '../utils/surveyUtils';

interface RespondentData {
  name: string;
  address: string;
  whatsapp: string;
  umkmName: string;
  email: string;
}

interface SurveyResponses {
  scanning3D: { [key: string]: { [subKey: string]: string } };
  photogrammetry: { [key: string]: { [subKey: string]: string } };
  modeling3D: { [key: string]: { [subKey: string]: string } };
  additional: { [key: string]: { [subKey: string]: string } };
}

interface FormData {
  respondent: RespondentData;
  responses: SurveyResponses;
}

interface SurveyQuestion {
  id: string;
  question: string;
  subquestions: {
    id: string;
    technique: string;
    question: string;
    type: 'rating';
  }[];
}

interface SurveyCategory {
  [key: string]: SurveyQuestion[];
}

const SurveyPage: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    respondent: {
      name: '',
      address: '',
      whatsapp: '',
      umkmName: '',
      email: ''
    },
    responses: {
      scanning3D: {},
      photogrammetry: {},
      modeling3D: {},
      additional: {}
    }
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [ratingErrors, setRatingErrors] = useState<{ [key: string]: string }>({});
  const [connectionStatus, setConnectionStatus] = useState<'checking' | 'connected' | 'error'>('checking');

  const totalSteps = 6;

  // Survey questions for each category with subquestions
  const surveyQuestions: SurveyCategory = {
    scanning3D: [
      {
        id: 'scan_cost',
        question: 'Menurut Anda, prosedur pemindaian mana yang paling murah dari segi biaya alat dan pelaksanaan?',
        subquestions: [
          {
            id: 'a',
            technique: 'Teknik meja putar',
            question: 'Objek diletakkan di atas meja yang bisa berputar, sementara kamera atau pemindai tetap diam. Total biaya yang dikeluarkan untuk teknik ini adalah Rp8.420.000',
            type: 'rating'
          },
          {
            id: 'b',
            technique: 'Scanner berputar',
            question: 'Objek tetap diam, sedangkan pemindai digerakkan secara manual mengelilingi objek. Total pengeluaran sebesar Rp8.185.000',
            type: 'rating'
          },
          {
            id: 'c',
            technique: 'Teknik gantung',
            question: 'Objek digantung agar seluruh bagian, termasuk bawah, bisa dipindai. Total biaya sebesar Rp8.335.000',
            type: 'rating'
          }
        ]
      },
      {
        id: 'scan_time',
        question: 'Menurut Anda, teknik mana yang memiliki waktu pemindaian paling cepat untuk menyelesaikan satu objek?',
        subquestions: [
          {
            id: 'a',
            technique: 'Teknik meja putar',
            question: 'Teknik ini membutuhkan waktu sekitar 15-20 menit per objek',
            type: 'rating'
          },
          {
            id: 'b',
            technique: 'Scanner berputar',
            question: 'Teknik ini membutuhkan waktu sekitar 20-25 menit per objek',
            type: 'rating'
          },
          {
            id: 'c',
            technique: 'Teknik gantung',
            question: 'Teknik ini membutuhkan waktu sekitar 25-30 menit per objek',
            type: 'rating'
          }
        ]
      },
      {
        id: 'scan_ease',
        question: 'Prosedur mana yang menurut Anda paling mudah dilakukan?',
        subquestions: [
          {
            id: 'a',
            technique: 'Teknik meja putar',
            question: 'Hanya perlu memutar meja tanpa menggerakkan scanner',
            type: 'rating'
          },
          {
            id: 'b',
            technique: 'Scanner berputar',
            question: 'Perlu bergerak mengelilingi objek dengan scanner',
            type: 'rating'
          },
          {
            id: 'c',
            technique: 'Teknik gantung',
            question: 'Perlu menggantung objek dan memindai dari berbagai sudut',
            type: 'rating'
          }
        ]
      },
      {
        id: 'scan_simplicity',
        question: 'Menurut Anda teknik mana yang paling sederhana?',
        subquestions: [
          {
            id: 'a',
            technique: 'Teknik meja putar',
            question: 'Hanya membutuhkan meja putar dan scanner tetap',
            type: 'rating'
          },
          {
            id: 'b',
            technique: 'Scanner berputar',
            question: 'Membutuhkan pergerakan scanner mengelilingi objek',
            type: 'rating'
          },
          {
            id: 'c',
            technique: 'Teknik gantung',
            question: 'Membutuhkan sistem gantung dan scanner manual',
            type: 'rating'
          }
        ]
      },
      {
        id: 'scan_akurasi',
        question: 'Seberapa akurat model 3D yang ditampilkan dibandingkan dengan objek aslinya?',
        subquestions: [
          {
            id: 'a',
            technique: 'Teknik meja putar',
            question: 'Akurasi tinggi dengan konsistensi sudut pandang',
            type: 'rating'
          },
          {
            id: 'b',
            technique: 'Scanner berputar',
            question: 'Akurasi tergantung pada keahlian operator',
            type: 'rating'
          },
          {
            id: 'c',
            technique: 'Teknik gantung',
            question: 'Akurasi baik untuk bagian bawah objek',
            type: 'rating'
          }
        ]
      },
      {
        id: 'scan_ukuran',
        question: 'Seberapa efisien ukuran file model 3D yang digunakan? (Semakin kecil ukuran file tanpa menurunkan kualitas, semakin baik)',
        subquestions: [
          {
            id: 'a',
            technique: 'Teknik meja putar',
            question: 'Ukuran file rata-rata 15-20MB',
            type: 'rating'
          },
          {
            id: 'b',
            technique: 'Scanner berputar',
            question: 'Ukuran file rata-rata 20-25MB',
            type: 'rating'
          },
          {
            id: 'c',
            technique: 'Teknik gantung',
            question: 'Ukuran file rata-rata 25-30MB',
            type: 'rating'
          }
        ]
      }
    ],
    photogrammetry: [
      {
        id: 'photo_cost',
        question: 'Menurut Anda, prosedur fotogrametri mana yang paling murah dari segi biaya alat dan pelaksanaan?',
        subquestions: [
          {
            id: 'a',
            technique: 'Teknik Multi-angle',
            question: 'Menggunakan kamera smartphone biasa dengan tripod. Total biaya sekitar Rp3.000.000',
            type: 'rating'
          },
          {
            id: 'b',
            technique: 'Teknik Turn-table',
            question: 'Menggunakan meja putar dan kamera DSLR. Total biaya sekitar Rp12.000.000',
            type: 'rating'
          }
        ]
      },
      {
        id: 'photo_time',
        question: 'Menurut Anda, teknik mana yang memiliki waktu pemrosesan paling cepat untuk menyelesaikan satu objek?',
        subquestions: [
          {
            id: 'a',
            technique: 'Teknik Multi-angle',
            question: 'Waktu pemrosesan sekitar 30-45 menit per objek',
            type: 'rating'
          },
          {
            id: 'b',
            technique: 'Teknik Turn-table',
            question: 'Waktu pemrosesan sekitar 20-30 menit per objek',
            type: 'rating'
          }
        ]
      },
      {
        id: 'photo_ease',
        question: 'Prosedur mana yang menurut Anda paling mudah dilakukan?',
        subquestions: [
          {
            id: 'a',
            technique: 'Teknik Multi-angle',
            question: 'Perlu mengambil foto dari berbagai sudut secara manual',
            type: 'rating'
          },
          {
            id: 'b',
            technique: 'Teknik Turn-table',
            question: 'Hanya perlu memutar meja dan mengambil foto secara teratur',
            type: 'rating'
          }
        ]
      },
      {
        id: 'photo_simplicity',
        question: 'Menurut Anda teknik mana yang paling sederhana?',
        subquestions: [
          {
            id: 'a',
            technique: 'Teknik Multi-angle',
            question: 'Hanya membutuhkan kamera dan tripod',
            type: 'rating'
          },
          {
            id: 'b',
            technique: 'Teknik Turn-table',
            question: 'Membutuhkan meja putar dan pencahayaan khusus',
            type: 'rating'
          }
        ]
      },
      {
        id: 'photo_akurasi',
        question: 'Seberapa akurat model 3D yang ditampilkan dibandingkan dengan objek aslinya?',
        subquestions: [
          {
            id: 'a',
            technique: 'Teknik Multi-angle',
            question: 'Akurasi tergantung pada jumlah dan kualitas foto',
            type: 'rating'
          },
          {
            id: 'b',
            technique: 'Teknik Turn-table',
            question: 'Akurasi lebih konsisten karena sudut pengambilan teratur',
            type: 'rating'
          }
        ]
      },
      {
        id: 'photo_ukuran',
        question: 'Seberapa efisien ukuran file model 3D yang digunakan? (Semakin kecil ukuran file tanpa menurunkan kualitas, semakin baik)',
        subquestions: [
          {
            id: 'a',
            technique: 'Teknik Multi-angle',
            question: 'Ukuran file rata-rata 10-15MB',
            type: 'rating'
          },
          {
            id: 'b',
            technique: 'Teknik Turn-table',
            question: 'Ukuran file rata-rata 15-20MB',
            type: 'rating'
          }
        ]
      }
    ],
    modeling3D: [
      {
        id: 'model_software',
        question: 'Evaluasi kemudahan penggunaan software pemodelan 3D:',
        subquestions: [
          {
            id: 'a',
            technique: 'Tinkercad',
            question: 'Software berbasis web yang sangat mudah digunakan untuk pemula',
            type: 'rating'
          },
          {
            id: 'b',
            technique: 'SketchUp',
            question: 'Software dengan antarmuka intuitif untuk desain arsitektur',
            type: 'rating'
          },
          {
            id: 'c',
            technique: 'Blender/Maya',
            question: 'Software profesional dengan kurva belajar yang curam',
            type: 'rating'
          }
        ]
      },
      {
        id: 'model_learning',
        question: 'Evaluasi tingkat kesulitan mempelajari pemodelan 3D:',
        subquestions: [
          {
            id: 'a',
            technique: 'Pemodelan primitif',
            question: 'Menggabungkan bentuk-bentuk dasar seperti kubus, bola, dll.',
            type: 'rating'
          },
          {
            id: 'b',
            technique: 'Modifikasi mesh',
            question: 'Mengedit vertices, edges, dan faces dari objek 3D',
            type: 'rating'
          },
          {
            id: 'c',
            technique: 'Sculpting digital',
            question: 'Membentuk model seperti memahat tanah liat digital',
            type: 'rating'
          }
        ]
      },
      {
        id: 'model_creativity',
        question: 'Evaluasi kebebasan kreatif dalam pemodelan 3D:',
        subquestions: [
          {
            id: 'a',
            technique: 'Desain sederhana',
            question: 'Untuk objek-objek dasar dengan bentuk geometris',
            type: 'rating'
          },
          {
            id: 'b',
            technique: 'Desain kompleks',
            question: 'Untuk objek dengan banyak bagian dan detail',
            type: 'rating'
          },
          {
            id: 'c',
            technique: 'Desain organik',
            question: 'Untuk objek alami seperti tumbuhan atau hewan',
            type: 'rating'
          }
        ]
      },
      {
        id: 'model_precision',
        question: 'Evaluasi tingkat presisi yang dapat dicapai:',
        subquestions: [
          {
            id: 'a',
            technique: 'Presisi rendah',
            question: 'Cukup untuk prototipe cepat dan konsep dasar',
            type: 'rating'
          },
          {
            id: 'b',
            technique: 'Presisi menengah',
            question: 'Untuk produk akhir dengan toleransi sedang',
            type: 'rating'
          },
          {
            id: 'c',
            technique: 'Presisi tinggi',
            question: 'Untuk komponen teknis dengan toleransi ketat',
            type: 'rating'
          }
        ]
      },
      {
        id: 'model_time',
        question: 'Evaluasi waktu yang dibutuhkan untuk pemodelan:',
        subquestions: [
          {
            id: 'a',
            technique: 'Model cepat (<1 jam)',
            question: 'Untuk objek sederhana dengan detail minimal',
            type: 'rating'
          },
          {
            id: 'b',
            technique: 'Model moderat (1-4 jam)',
            question: 'Untuk objek dengan beberapa bagian dan detail',
            type: 'rating'
          },
          {
            id: 'c',
            technique: 'Model detail (>4 jam)',
            question: 'Untuk objek kompleks dengan banyak detail',
            type: 'rating'
          }
        ]
      },
      {
        id: 'model_resources',
        question: 'Evaluasi kebutuhan sumber daya (hardware/software):',
        subquestions: [
          {
            id: 'a',
            technique: 'Laptop standar',
            question: 'Cukup untuk software dasar seperti Tinkercad',
            type: 'rating'
          },
          {
            id: 'b',
            technique: 'PC gaming',
            question: 'Dibutuhkan untuk software menengah seperti SketchUp',
            type: 'rating'
          },
          {
            id: 'c',
            technique: 'Workstation profesional',
            question: 'Dibutuhkan untuk software berat seperti Blender/Maya',
            type: 'rating'
          }
        ]
      }
    ],
    additional: [
      {
        id: 'final_quality',
        question: 'Berdasarkan prosedur, metode mana yang menurut Anda paling mudah dan efisien untuk dilakukan?',
        subquestions: [
          {
            id: 'a',
            technique: 'Motode 3D Scanner',
            question: 'Menggunakan perangkat scanner khusus',
            type: 'rating'
          },
          {
            id: 'b',
            technique: 'Motode Fotogrametri',
            question: 'Menggunakan kamera biasa dan software',
            type: 'rating'
          },
          {
            id: 'c',
            technique: 'Motode Pemodelan Manual',
            question: 'Membuat model dari awal menggunakan software 3D',
            type: 'rating'
          }
        ]
      },
      {
        id: 'effectiveness',
        question: 'Berdasarkan hasil model, metode mana yang menurut Anda menghasilkan model paling baik?',
        subquestions: [
          {
            id: 'a',
            technique: 'Motode 3D Scanner',
            question: 'Akurasi tinggi tetapi membutuhkan peralatan khusus',
            type: 'rating'
          },
          {
            id: 'b',
            technique: 'Motode Fotogrametri',
            question: 'Kualitas baik dengan peralatan terjangkau',
            type: 'rating'
          },
          {
            id: 'c',
            technique: 'Motode Pemodelan Manual',
            question: 'Fleksibilitas tinggi tetapi membutuhkan keahlian',
            type: 'rating'
          }
        ]
      }
    ]
  };

  // Steps configuration
  const steps = [
    {
      id: 1,
      title: 'Informasi Responden',
      icon: User,
      description: 'Data pribadi dan UMKM'
    },
    {
      id: 2,
      title: 'Survey Pemindaian 3D',
      icon: Wrench,
      description: 'Evaluasi teknologi scanner 3D'
    },
    {
      id: 3,
      title: 'Survey Fotogrametri',
      icon: Camera,
      description: 'Evaluasi metode fotogrametri'
    },
    {
      id: 4,
      title: 'Survey Pemodelan 3D',
      icon: Cube,
      description: 'Evaluasi pemodelan manual'
    },
    {
      id: 5,
      title: 'Pertanyaan Tambahan',
      icon: FileText,
      description: 'Evaluasi tambahan'
    },
    {
      id: 6,
      title: 'Ringkasan & Konfirmasi',
      icon: CheckCircle,
      description: 'Review sebelum submit'
    }
  ];

  // Check for duplicate ratings within a question
  const checkDuplicateRatings = (category: keyof SurveyResponses, questionId: string, currentValue: string, currentSubId: string): boolean => {
    const questionResponses = formData.responses[category][questionId] || {};
    let hasDuplicate = false;

    // Check if this rating value already exists for other subquestions
    Object.entries(questionResponses).forEach(([subId, value]) => {
      if (subId !== currentSubId && value === currentValue) {
        hasDuplicate = true;
      }
    });

    return hasDuplicate;
  };

  // Validation functions
  const validateStep = (step: number): boolean => {
    const newErrors: { [key: string]: string } = {};
    const newRatingErrors: { [key: string]: string } = {};

    if (step === 1) {
      if (!formData.respondent.name.trim()) {
        newErrors.name = 'Nama harus diisi';
      }
      if (!formData.respondent.address.trim()) {
        newErrors.address = 'Alamat harus diisi';
      }
      if (!formData.respondent.whatsapp.trim()) {
        newErrors.whatsapp = 'Nomor WhatsApp harus diisi';
      } else if (!/^(\+62|62|0)[0-9]{9,13}$/.test(formData.respondent.whatsapp)) {
        newErrors.whatsapp = 'Format nomor WhatsApp tidak valid';
      }
      if (!formData.respondent.umkmName.trim()) {
        newErrors.umkmName = 'Nama UMKM harus diisi';
      }
      if (!formData.respondent.email.trim()) {
        newErrors.email = 'Email harus diisi';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.respondent.email)) {
        newErrors.email = 'Format email tidak valid';
      }
    }

    // Validate survey responses with rating uniqueness check
    if ([2, 3, 4, 5].includes(step)) {
      const categoryMap = {
        2: 'scanning3D',
        3: 'photogrammetry',
        4: 'modeling3D',
        5: 'additional'
      };
      const category = categoryMap[step as keyof typeof categoryMap] as keyof SurveyResponses;
      const questions = surveyQuestions[category];

      let hasUnanswered = false;
      let hasDuplicateRatings = false;

      questions.forEach(question => {
        // Check if all subquestions are answered
        const unanswered = question.subquestions.filter(
          sq => !formData.responses[category][question.id]?.[sq.id]
        );

        if (unanswered.length > 0) {
          hasUnanswered = true;
        }

        // Check for duplicate ratings within this question
        const ratingsMap: { [key: string]: string[] } = {};
        question.subquestions.forEach(sq => {
          const rating = formData.responses[category][question.id]?.[sq.id];
          if (rating) {
            if (!ratingsMap[rating]) {
              ratingsMap[rating] = [];
            }
            ratingsMap[rating].push(sq.id);
          }
        });

        // Check if any rating value is used more than once
        Object.entries(ratingsMap).forEach(([rating, subIds]) => {
          if (subIds.length > 1) {
            hasDuplicateRatings = true;
            newRatingErrors[`${category}_${question.id}`] =
              `Rating ${rating} digunakan untuk lebih dari satu teknik. Harap beri nilai yang unik untuk setiap teknik.`;
          }
        });
      });

      if (hasUnanswered) {
        newErrors[category] = 'Harap jawab semua pertanyaan dalam kategori ini';
      }

      if (hasDuplicateRatings) {
        newErrors[category] = 'Ada rating yang duplikat dalam beberapa pertanyaan';
      }
    }

    setErrors(newErrors);
    setRatingErrors(newRatingErrors);
    return Object.keys(newErrors).length === 0 && Object.keys(newRatingErrors).length === 0;
  };

  // Handle input changes with rating validation
  const handleRespondentChange = (field: keyof RespondentData, value: string) => {
    setFormData(prev => ({
      ...prev,
      respondent: {
        ...prev.respondent,
        [field]: value
      }
    }));

    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleResponseChange = (category: keyof SurveyResponses, questionId: string, subquestionId: string, value: string) => {
    // First check if this rating would create a duplicate
    const isDuplicate = checkDuplicateRatings(category, questionId, value, subquestionId);

    // Update the form data
    setFormData(prev => {
      const newFormData = {
        ...prev,
        responses: {
          ...prev.responses,
          [category]: {
            ...prev.responses[category],
            [questionId]: {
              ...(prev.responses[category][questionId] || {}),
              [subquestionId]: value
            }
          }
        }
      };

      // Then check for duplicate ratings in the same question
      const question = surveyQuestions[category].find(q => q.id === questionId);
      if (question && value) {
        const ratingsMap: { [key: string]: string[] } = {};
        question.subquestions.forEach(sq => {
          const rating = newFormData.responses[category][question.id]?.[sq.id];
          if (rating) {
            if (!ratingsMap[rating]) {
              ratingsMap[rating] = [];
            }
            ratingsMap[rating].push(sq.id);
          }
        });

        // Check for duplicates
        let hasDuplicates = false;
        Object.entries(ratingsMap).forEach(([rating, subIds]) => {
          if (subIds.length > 1) {
            hasDuplicates = true;
          }
        });

        if (hasDuplicates) {
          setRatingErrors(prev => ({
            ...prev,
            [`${category}_${questionId}`]: 'Setiap teknik harus memiliki rating yang unik dalam satu pertanyaan'
          }));
        } else {
          setRatingErrors(prev => {
            const newErrors = { ...prev };
            delete newErrors[`${category}_${questionId}`];
            return newErrors;
          });
        }
      }

      return newFormData;
    });
  };

  // Navigation functions
  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, totalSteps));
    }
  };

  const handleBack = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  // Submit function with improved error handling
  const handleSubmit = async () => {
    if (!validateStep(5)) return;

    setIsSubmitting(true);

    try {
      // Prepare data for Google Sheets
      const submissionData: SurveySubmissionData = {
        timestamp: new Date().toISOString(),
        respondent: formData.respondent,
        responses: formData.responses,
        metadata: {
          userAgent: navigator.userAgent,
          submissionId: generateSubmissionId()
        }
      };

      // Validate data before submission
      const validation = validateSubmissionData(submissionData);
      if (!validation.isValid) {
        throw new Error(`Validasi gagal: ${validation.errors.join(', ')}`);
      }

      // Multiple fallback URLs untuk Google Apps Script
      const urls = [
        import.meta.env.VITE_GOOGLE_APPS_SCRIPT_URL,
        'https://script.google.com/macros/s/AKfycbyVflvTtWpmIAWu-5AiWMAqWeyeSPjXaJPTZ3xS99L4dZtZuB0mJdI40Lf7pHxYoAIWKg/exec',
        '/api/survey' // Proxy melalui Netlify
      ].filter(Boolean);

      console.log('Available URLs:', urls);
      
      let lastError: Error | null = null;
      let success = false;

      // Coba setiap URL sampai berhasil
      for (const url of urls) {
        try {
          console.log(`Mencoba mengirim ke: ${url}`);
          
          // Test koneksi terlebih dahulu
          try {
            const testResponse = await fetch(`${url}?test=true`, {
              method: 'GET',
              mode: 'cors',
              headers: {
                'Content-Type': 'application/json',
              }
            });
            console.log(`Test response dari ${url}:`, testResponse.status);
          } catch (testError) {
            console.log(`Test gagal untuk ${url}:`, testError);
          }

          // Coba dengan berbagai mode
          const modes = ['no-cors', 'cors'];
          
          for (const mode of modes) {
            try {
              console.log(`Mencoba dengan mode: ${mode}`);
              
              const response = await fetch(url, {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                },
                mode: mode as RequestMode,
                body: JSON.stringify(submissionData)
              });
              
              console.log(`Response dari ${url} (${mode}):`, response.status, response.statusText, response.type);
              
              // Untuk no-cors mode, kita tidak bisa membaca response
              if (response.ok || response.type === 'opaque') {
                console.log(`Berhasil mengirim ke ${url} dengan mode ${mode}`);
                success = true;
                break;
              } else if (response.type !== 'opaque') {
                // Coba baca error response
                try {
                  const errorText = await response.text();
                  console.log(`Error response dari ${url}:`, errorText);
                } catch (e) {
                  console.log(`Tidak bisa membaca error response dari ${url}`);
                }
              }
            } catch (modeError) {
              console.error(`Error dengan mode ${mode} untuk ${url}:`, modeError);
              lastError = modeError as Error;
            }
          }
          
          if (success) break;
          
        } catch (urlError) {
          console.error(`Error dengan URL ${url}:`, urlError);
          lastError = urlError as Error;
        }
      }

      if (success) {
        console.log('Survey berhasil dikirim!');
        setIsSubmitted(true);
        
        // Clear form data
        setFormData({
          respondent: {
            name: '',
            address: '',
            whatsapp: '',
            umkmName: '',
            email: ''
          },
          responses: {
            scanning3D: {},
            photogrammetry: {},
            modeling3D: {},
            additional: {}
          }
        });
        
        // Clear localStorage
        clearLocalStorage('surveyFormData');
        clearLocalStorage('pendingSubmission');
        
        // Tampilkan pesan sukses
        alert('Data survey berhasil dikirim! Terima kasih atas partisipasi Anda.');
      } else {
        throw lastError || new Error('Semua URL gagal');
      }

    } catch (error) {
      console.error('Error submitting survey:', error);
      const errorMessage = handleApiError(error as Error);
      
      // Simpan data ke localStorage untuk pengiriman nanti
      const pendingSubmission: SurveySubmissionData = {
        timestamp: new Date().toISOString(),
        respondent: formData.respondent,
        responses: formData.responses,
        metadata: {
          userAgent: navigator.userAgent,
          submissionId: generateSubmissionId(),
          errorMessage: error.message
        }
      };
      
      saveToLocalStorage('surveyFormData', formData);
      saveToLocalStorage('pendingSubmission', pendingSubmission);
      
      // Tampilkan pesan error yang lebih informatif
      alert(`Terjadi kesalahan saat mengirim survey: ${errorMessage}\n\nData Anda telah disimpan di browser dan dapat dikirim nanti.\n\nDetail teknis: ${error.message}`);
      
      // Log error untuk debugging
      console.log('Technical error details:', {
        message: error.message,
        stack: error.stack,
        name: error.name
      });
      
      // Update status koneksi
      setConnectionStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Test connection to Google Apps Script
  const testConnection = async () => {
    setConnectionStatus('checking');
    try {
      const urls = [
        import.meta.env.VITE_GOOGLE_APPS_SCRIPT_URL,
        'https://script.google.com/macros/s/AKfycbyVflvTtWpmIAWu-5AiWMAqWeyeSPjXaJPTZ3xS99L4dZtZuB0mJdI40Lf7pHxYoAIWKg/exec',
        '/api/survey'
      ].filter(Boolean);
      
      console.log('Testing connection to Google Apps Script...');
      
      for (const url of urls) {
        try {
          console.log(`Testing URL: ${url}`);
          const testResponse = await fetch(`${url}?test=true`, {
            method: 'GET',
            mode: 'cors',
            headers: {
              'Content-Type': 'application/json',
            }
          });
          
          console.log(`Test response from ${url}:`, testResponse.status, testResponse.statusText);
          
          if (testResponse.ok) {
            console.log('Connection test successful!');
            setConnectionStatus('connected');
            return true;
          }
        } catch (error) {
          console.error(`Test failed for ${url}:`, error);
        }
      }
      
      console.error('All connection tests failed');
      setConnectionStatus('error');
      return false;
    } catch (error) {
      console.error('Connection test error:', error);
      setConnectionStatus('error');
      return false;
    }
  };
  
  // Fungsi untuk mencoba mengirim data yang tersimpan di localStorage
  const trySendPendingSubmission = async () => {
    const pendingSubmission = loadFromLocalStorage('pendingSubmission');
    if (!pendingSubmission) return;
    
    if (connectionStatus !== 'connected') {
      console.log('Koneksi belum tersedia, tidak dapat mengirim data yang tertunda');
      return;
    }
    
    try {
      setIsSubmitting(true);
      
      const urls = [
        import.meta.env.VITE_GOOGLE_APPS_SCRIPT_URL,
        'https://script.google.com/macros/s/AKfycbyVflvTtWpmIAWu-5AiWMAqWeyeSPjXaJPTZ3xS99L4dZtZuB0mJdI40Lf7pHxYoAIWKg/exec',
        '/api/survey'
      ].filter(Boolean);
      
      console.log('Mencoba mengirim data tertunda:', pendingSubmission);
      
      let success = false;
      
      for (const url of urls) {
        try {
          console.log(`Mencoba mengirim data tertunda ke: ${url}`);
          
          // Coba dengan berbagai mode
          const modes = ['no-cors', 'cors'];
          
          for (const mode of modes) {
            try {
              const response = await fetch(url, {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                },
                mode: mode as RequestMode,
                body: JSON.stringify(pendingSubmission)
              });
              
              if (response.ok || response.type === 'opaque') {
                console.log(`Berhasil mengirim data tertunda ke ${url} dengan mode ${mode}`);
                success = true;
                break;
              }
            } catch (modeError) {
              console.error(`Error dengan mode ${mode} untuk ${url}:`, modeError);
            }
          }
          
          if (success) break;
          
        } catch (urlError) {
          console.error(`Error dengan URL ${url}:`, urlError);
        }
      }
      
      if (success) {
        console.log('Berhasil mengirim data tertunda');
        clearLocalStorage('pendingSubmission');
        alert('Data survei yang tersimpan berhasil dikirim ke Google Spreadsheet!');
        return true;
      } else {
        console.error('Gagal mengirim data tertunda');
        alert('Gagal mengirim data tertunda. Silakan coba lagi nanti.');
        return false;
      }
    } catch (error) {
      console.error('Error mengirim data tertunda:', error);
      alert('Terjadi kesalahan saat mengirim data tertunda.');
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };
  
  // Auto-save to localStorage and test connection on mount
  useEffect(() => {
    const savedData = loadFromLocalStorage('surveyFormData');
    if (savedData) {
      setFormData(savedData);
    }
    
    // Test connection on component mount
    testConnection().then(success => {
      if (success) {
        // Jika koneksi berhasil, coba kirim data tertunda
        const hasPendingData = loadFromLocalStorage('pendingSubmission');
        if (hasPendingData) {
          const confirmSend = window.confirm('Ditemukan data survei yang belum terkirim. Apakah Anda ingin mencoba mengirimnya sekarang?');
          if (confirmSend) {
            trySendPendingSubmission();
          }
        }
      } else {
        console.warn('Connection to Google Apps Script failed. Survey submission may not work.');
      }
    });
  }, []);

  useEffect(() => {
    saveToLocalStorage('surveyFormData', formData);
  }, [formData]);

  // Progress indicator component
  const ProgressIndicator = () => (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-4">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-center">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-300 ${currentStep >= step.id
              ? 'bg-blue-600 text-white shadow-lg'
              : 'bg-gray-200 dark:bg-gray-700 text-gray-500'
              }`}>
              {currentStep > step.id ? (
                <CheckCircle className="w-5 h-5" />
              ) : (
                <step.icon className="w-5 h-5" />
              )}
            </div>
            {index < steps.length - 1 && (
              <div className={`w-16 h-1 mx-2 transition-all duration-300 ${currentStep > step.id ? 'bg-blue-600' : 'bg-gray-200 dark:bg-gray-700'
                }`} />
            )}
          </div>
        ))}
      </div>
      <div className="text-center">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          {steps[currentStep - 1].title}
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          {steps[currentStep - 1].description}
        </p>
      </div>
    </div>
  );

  // Rating component with validation
  const ScaleInput: React.FC<{
    value: string;
    onChange: (value: string) => void;
    questionId: string;
    category: string;
    subquestionId: string;
    isDuplicate: boolean;
  }> = ({ value, onChange, questionId, category, subquestionId, isDuplicate }) => {
    const scaleLabels = [
      'Sangat Tidak Setuju',
      'Tidak Setuju',
      'Netral',
      'Setuju',
      'Sangat Setuju'
    ];

    return (
      <div className="space-y-4">
        <div className="flex justify-between items-center text-xs text-gray-500 dark:text-gray-400">
          <span>Sangat Tidak Setuju</span>
          <span>Sangat Setuju</span>
        </div>

        <div className="flex items-center justify-between space-x-2">
          {[1, 2, 3, 4, 5].map((rating) => (
            <div key={rating} className="flex flex-col items-center space-y-2">
              <button
                type="button"
                onClick={() => onChange(rating.toString())}
                className={`w-12 h-12 rounded-full border-2 transition-all duration-200 flex items-center justify-center font-bold ${value === rating.toString()
                  ? isDuplicate
                    ? 'bg-red-600 border-red-600 text-white shadow-lg scale-110'
                    : 'bg-blue-600 border-blue-600 text-white shadow-lg scale-110'
                  : 'border-gray-300 dark:border-gray-600 text-gray-500 dark:text-gray-400 hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400'
                  }`}
              >
                {rating}
              </button>
              <span className="text-xs text-center text-gray-500 dark:text-gray-400 max-w-16 leading-tight">
                {scaleLabels[rating - 1]}
              </span>
            </div>
          ))}
        </div>

        {value && (
          <div className="text-center mt-3">
            <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${isDuplicate
              ? 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-200'
              : 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-200'
              }`}>
              Dipilih: {scaleLabels[parseInt(value) - 1]}
              {isDuplicate && (
                <AlertCircle className="w-4 h-4 ml-1" />
              )}
            </span>
          </div>
        )}
      </div>
    );
  };

  // Render step content
  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <GlassCard className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  <User className="w-4 h-4 inline mr-2" />
                  Nama Lengkap *
                </label>
                <input
                  type="text"
                  value={formData.respondent.name}
                  onChange={(e) => handleRespondentChange('name', e.target.value)}
                  className={`w-full px-4 py-3 rounded-lg border ${errors.name ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                    } bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                  placeholder="Masukkan nama lengkap Anda"
                />
                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  <Mail className="w-4 h-4 inline mr-2" />
                  Email *
                </label>
                <input
                  type="email"
                  value={formData.respondent.email}
                  onChange={(e) => handleRespondentChange('email', e.target.value)}
                  className={`w-full px-4 py-3 rounded-lg border ${errors.email ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                    } bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                  placeholder="nama@email.com"
                />
                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  <MapPin className="w-4 h-4 inline mr-2" />
                  Alamat Lengkap *
                </label>
                <textarea
                  value={formData.respondent.address}
                  onChange={(e) => handleRespondentChange('address', e.target.value)}
                  rows={3}
                  className={`w-full px-4 py-3 rounded-lg border ${errors.address ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                    } bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                  placeholder="Masukkan alamat lengkap Anda"
                />
                {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  <Phone className="w-4 h-4 inline mr-2" />
                  Nomor WhatsApp *
                </label>
                <input
                  type="tel"
                  value={formData.respondent.whatsapp}
                  onChange={(e) => handleRespondentChange('whatsapp', e.target.value)}
                  className={`w-full px-4 py-3 rounded-lg border ${errors.whatsapp ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                    } bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                  placeholder="08123456789 atau +6281234567890"
                />
                {errors.whatsapp && <p className="text-red-500 text-sm mt-1">{errors.whatsapp}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  <Building className="w-4 h-4 inline mr-2" />
                  Nama UMKM *
                </label>
                <input
                  type="text"
                  value={formData.respondent.umkmName}
                  onChange={(e) => handleRespondentChange('umkmName', e.target.value)}
                  className={`w-full px-4 py-3 rounded-lg border ${errors.umkmName ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
                    } bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                  placeholder="Masukkan nama UMKM Anda"
                />
                {errors.umkmName && <p className="text-red-500 text-sm mt-1">{errors.umkmName}</p>}
              </div>
            </div>
          </GlassCard>
        );

      case 2:
      case 3:
      case 4:
      case 5:
        const categoryMap = {
          2: 'scanning3D',
          3: 'photogrammetry',
          4: 'modeling3D',
          5: 'additional'
        };
        const category = categoryMap[currentStep as keyof typeof categoryMap] as keyof SurveyResponses;
        const questions = surveyQuestions[category];
        const categoryTitle = {
          scanning3D: 'Pemindaian 3D',
          photogrammetry: 'Fotogrametri',
          modeling3D: 'Pemodelan 3D',
          additional: 'Pertanyaan Tambahan'
        };

        return (
          <GlassCard className="p-8">
            <div className="mb-6">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                {categoryTitle[category]}
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                {currentStep === 5
                  ? 'Berikan penilaian Anda terhadap pertanyaan tambahan berikut'
                  : `Berikan penilaian Anda terhadap berbagai aspek metode ${categoryTitle[category].toLowerCase()}`}
              </p>
            </div>

            {errors[category] && (
              <div className="mb-6 p-4 bg-red-100 dark:bg-red-900/30 border border-red-300 dark:border-red-700 rounded-lg">
                <div className="flex items-center">
                  <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 mr-2" />
                  <p className="text-red-600 dark:text-red-400 text-sm">{errors[category]}</p>
                </div>
              </div>
            )}

            <div className="space-y-8">
              {questions.map((question, qIndex) => {
                // Check for duplicate ratings in this question
                const ratingsMap: { [key: string]: string[] } = {};
                question.subquestions.forEach(sq => {
                  const rating = formData.responses[category][question.id]?.[sq.id];
                  if (rating) {
                    if (!ratingsMap[rating]) {
                      ratingsMap[rating] = [];
                    }
                    ratingsMap[rating].push(sq.id);
                  }
                });

                // Determine which ratings are duplicates
                const duplicateRatings = new Set<string>();
                Object.entries(ratingsMap).forEach(([rating, subIds]) => {
                  if (subIds.length > 1) {
                    subIds.forEach(id => duplicateRatings.add(id));
                  }
                });

                return (
                  <div key={question.id} className="p-6 bg-white/10 dark:bg-black/10 rounded-lg">
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                      {qIndex + 1}. {question.question}
                    </h4>

                    {ratingErrors[`${category}_${question.id}`] && (
                      <div className="mb-4 p-3 bg-red-100 dark:bg-red-900/30 border border-red-300 dark:border-red-700 rounded-lg">
                        <div className="flex items-center">
                          <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400 mr-2" />
                          <p className="text-red-600 dark:text-red-400 text-sm">
                            {ratingErrors[`${category}_${question.id}`]}
                          </p>
                        </div>
                      </div>
                    )}

                    <div className="space-y-6">
                      {question.subquestions.map((subquestion) => {
                        const isDuplicate = duplicateRatings.has(subquestion.id);
                        const currentValue = formData.responses[category][question.id]?.[subquestion.id];

                        return (
                          <div key={`${question.id}_${subquestion.id}`} className="pl-4 border-l-2 border-blue-500/20">
                            <label className="block text-sm font-medium text-gray-800 dark:text-gray-200 mb-2">
                              {subquestion.technique}
                            </label>
                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                              {subquestion.question}
                            </p>

                            <ScaleInput
                              value={currentValue || ''}
                              onChange={(value) => handleResponseChange(category, question.id, subquestion.id, value)}
                              questionId={question.id}
                              category={category}
                              subquestionId={subquestion.id}
                              isDuplicate={isDuplicate && !!currentValue}
                            />
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </GlassCard>
        );

      case 6:
        return (
          <GlassCard className="p-8">
            <div className="mb-6">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                Ringkasan Survey
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Periksa kembali data Anda sebelum mengirim survey
              </p>
            </div>

            <div className="space-y-6">
              {/* Respondent Summary */}
              <div className="p-6 bg-white/10 dark:bg-black/10 rounded-lg">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-4">
                  <User className="w-5 h-5 inline mr-2" />
                  Informasi Responden
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-500">Nama:</span>
                    <span className="ml-2 text-gray-900 dark:text-white">{formData.respondent.name}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Email:</span>
                    <span className="ml-2 text-gray-900 dark:text-white">{formData.respondent.email}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">WhatsApp:</span>
                    <span className="ml-2 text-gray-900 dark:text-white">{formData.respondent.whatsapp}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">UMKM:</span>
                    <span className="ml-2 text-gray-900 dark:text-white">{formData.respondent.umkmName}</span>
                  </div>
                  <div className="md:col-span-2">
                    <span className="text-gray-500">Alamat:</span>
                    <span className="ml-2 text-gray-900 dark:text-white">{formData.respondent.address}</span>
                  </div>
                </div>
              </div>

              {/* Survey Responses Summary */}
              <div className="p-6 bg-white/10 dark:bg-black/10 rounded-lg">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-4">
                  <FileText className="w-5 h-5 inline mr-2" />
                  Ringkasan Jawaban Survey
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div>
                    <span className="text-gray-500">Pemindaian 3D:</span>
                    <span className="ml-2 text-gray-900 dark:text-white">
                      {Object.keys(formData.responses.scanning3D).length} pertanyaan dijawab
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-500">Fotogrametri:</span>
                    <span className="ml-2 text-gray-900 dark:text-white">
                      {Object.keys(formData.responses.photogrammetry).length} pertanyaan dijawab
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-500">Pemodelan 3D:</span>
                    <span className="ml-2 text-gray-900 dark:text-white">
                      {Object.keys(formData.responses.modeling3D).length} pertanyaan dijawab
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-500">Pertanyaan Tambahan:</span>
                    <span className="ml-2 text-gray-900 dark:text-white">
                      {Object.keys(formData.responses.additional).length} pertanyaan dijawab
                    </span>
                  </div>
                </div>
              </div>

              {/* Submission Info */}
              <div className="p-4 bg-blue-100 dark:bg-blue-900/30 border border-blue-300 dark:border-blue-700 rounded-lg">
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-blue-600 dark:text-blue-400 mr-2" />
                  <p className="text-blue-600 dark:text-blue-400 text-sm">
                    Data Anda siap untuk dikirim. Dengan mengirim survey ini, Anda menyetujui bahwa data akan digunakan untuk keperluan penelitian.
                  </p>
                </div>
              </div>
            </div>
          </GlassCard>
        );

      default:
        return null;
    }
  };

  // Success message
  if (isSubmitted) {
    return (
      <div className="pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <GlassCard className="p-12">
              <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-6" />
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                Survey Berhasil Dikirim!
              </h1>
              <p className="text-xl text-gray-700 dark:text-gray-300 mb-8">
                Terima kasih atas partisipasi Anda dalam penelitian ini. Data Anda sangat berharga untuk pengembangan teknologi 3D di UMKM.
              </p>
              <div className="space-y-4">
                <p className="text-gray-600 dark:text-gray-400">
                  Tim peneliti akan menghubungi Anda jika diperlukan informasi tambahan.
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setIsSubmitted(false);
                    setCurrentStep(1);
                    localStorage.removeItem('surveyFormData');
                  }}
                  className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300"
                >
                  Isi Survey Lagi
                </motion.button>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900 dark:text-white">
            Survey Penelitian 3D
          </h1>
          <p className="text-xl text-gray-700 dark:text-gray-300 max-w-4xl mx-auto">
            Bantu kami mengevaluasi efektivitas metode pembuatan model 3D untuk pengembangan UMKM
          </p>
          
          {/* Connection Status Indicator */}
          <div className="flex flex-col items-center justify-center mt-4 space-y-2">
            <div className="flex items-center space-x-2">
              <div className="connection-status" style={{ 
                padding: '5px 10px', 
                borderRadius: '4px', 
                display: 'inline-block', 
                fontSize: '14px', 
                fontWeight: 'bold', 
                backgroundColor: 
                  connectionStatus === 'connected' ? '#e6f7e6' : 
                  connectionStatus === 'error' ? '#ffebee' : 
                  '#fff9c4', 
                color: 
                  connectionStatus === 'connected' ? '#2e7d32' : 
                  connectionStatus === 'error' ? '#c62828' : 
                  '#f57f17',
                border: '1px solid',
                borderColor: 
                  connectionStatus === 'connected' ? '#a5d6a7' : 
                  connectionStatus === 'error' ? '#ef9a9a' : 
                  '#fff59d'
              }}>
                {connectionStatus === 'connected' && '✓ Terhubung ke Google Spreadsheet'}
                {connectionStatus === 'error' && '✗ Gagal terhubung ke Google Spreadsheet'}
                {connectionStatus === 'checking' && '⟳ Memeriksa koneksi...'}
              </div>
              
              {connectionStatus === 'error' && (
                <button 
                  onClick={testConnection}
                  className="px-2 py-1 text-xs font-medium text-blue-700 bg-blue-100 border border-blue-300 rounded hover:bg-blue-200 transition-colors"
                  disabled={connectionStatus === 'checking'}
                >
                  {connectionStatus === 'checking' ? 'Memeriksa...' : 'Coba Lagi'}
                </button>
              )}
            </div>
            
            {connectionStatus === 'error' && (
              <div className="text-xs text-red-600 max-w-md bg-red-50 p-2 rounded border border-red-200">
                <p>Koneksi ke Google Spreadsheet gagal. Data survei Anda akan disimpan di browser dan dapat dikirim nanti.</p>
                <p className="mt-1">Kemungkinan penyebab: masalah jaringan, CORS, atau konfigurasi Google Apps Script.</p>
              </div>
            )}
            
            {/* Tombol untuk mengirim data tertunda */}
            {connectionStatus === 'connected' && loadFromLocalStorage('pendingSubmission') && (
              <div className="mt-2 p-2 bg-blue-50 border border-blue-200 rounded text-sm">
                <div className="flex items-center justify-center space-x-2">
                  <span className="text-blue-700">Ada data survei yang belum terkirim</span>
                  <button 
                    onClick={trySendPendingSubmission}
                    className="px-3 py-1 text-xs font-medium text-white bg-blue-600 rounded hover:bg-blue-700 transition-colors"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Mengirim...' : 'Kirim Sekarang'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </motion.div>

        {/* Progress Indicator */}
        <ProgressIndicator />

        {/* Step Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {renderStepContent()}
          </motion.div>
        </AnimatePresence>

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-8">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleBack}
            disabled={currentStep === 1}
            className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center ${currentStep === 1
              ? 'bg-gray-300 dark:bg-gray-700 text-gray-500 cursor-not-allowed'
              : 'bg-gray-500 hover:bg-gray-600 text-white'
              }`}
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Kembali
          </motion.button>

          {currentStep < totalSteps ? (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleNext}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-all duration-300 flex items-center"
            >
              Selanjutnya
              <ArrowRight className="w-5 h-5 ml-2" />
            </motion.button>
          ) : (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleSubmit}
              disabled={isSubmitting}
              className={`px-8 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center ${isSubmitting
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-green-600 hover:bg-green-700'
                } text-white`}
            >
              {isSubmitting ? (
                <>
                  <Clock className="w-5 h-5 mr-2 animate-spin" />
                  Mengirim...
                </>
              ) : (
                <>
                  <Send className="w-5 h-5 mr-2" />
                  Kirim Survey
                </>
              )}
            </motion.button>
          )}
        </div>

        {/* Auto-save indicator */}
        <div className="mt-4 text-center">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            💾 Data Anda tersimpan otomatis saat mengisi form
          </p>
        </div>
      </div>
    </div>
  );
};

export default SurveyPage;