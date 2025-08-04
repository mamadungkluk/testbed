import React, { useEffect } from 'react';
import { 
  CalendarIcon, 
  MapPinIcon, 
  UserGroupIcon, 
  WrenchScrewdriverIcon,
  ComputerDesktopIcon,
  CubeIcon,
  ExclamationTriangleIcon,
  CameraIcon,
  LinkIcon,
  AcademicCapIcon,
  ClockIcon,
  DocumentTextIcon
} from '@heroicons/react/24/outline';
import GlassCard from '../components/GlassCard';
import { motion } from 'framer-motion';

const ActivitiesPage: React.FC = () => {
  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).AOS) {
      (window as any).AOS.init({
        duration: 1000,
        easing: 'ease-in-out',
        once: true,
      });
    }
  }, []);

  const researchObjects = [
    {
      name: 'Jam Gadang',
      dimensions: { height: '19cm', width: '12cm' },
      image: '/img/jamgadang.jpg'
    },
    {
      name: 'Candi',
      dimensions: { height: '20cm', width: '13cm' },
      image: '/img/candi.jpg'
    },
    {
      name: 'Topeng',
      dimensions: { height: '16cm', width: '12cm' },
      image: '/img/topeng.jpg'
    }
  ];

  const software = [
    {
      name: 'Kirin Engine',
      description: 'Software optimalisasi otomatis khusus untuk UMKM dengan proses yang disederhanakan',
      icon: ComputerDesktopIcon,
      features: ['Optimalisasi otomatis', 'User-friendly untuk UMKM', 'Proses cepat']
    },
    {
      name: 'Polycam',
      description: 'Aplikasi pemindaian 3D via smartphone untuk fotogrametri mobile yang mudah digunakan',
      icon: CameraIcon,
      features: ['Mobile scanning', 'Real-time processing', 'Smartphone-based']
    },
    {
      name: 'Agisoft Metashape',
      description: 'Software fotogrametri profesional untuk rekonstruksi 3D berkualitas tinggi',
      icon: ComputerDesktopIcon,
      features: ['Professional photogrammetry', 'High-quality output', 'Advanced processing']
    },
    {
      name: 'MeshLab',
      description: 'Software editing manual untuk pembersihan noise, decimation, dan optimisasi mesh',
      icon: WrenchScrewdriverIcon,
      features: ['Mesh cleaning', 'Manual editing', 'Noise reduction']
    },
    {
      name: 'Blender',
      description: 'Platform lengkap untuk pemodelan polygonal, sculpting, dan UV mapping',
      icon: CubeIcon,
      features: ['Polygonal modeling', 'Sculpting', 'UV Mapping']
    },
    {
      name: 'ScanHandy',
      description: 'Software operasi scanner untuk kontrol dan pengaturan proses pemindaian 3D',
      icon: ComputerDesktopIcon,
      features: ['Scanner operation', 'Scan control', 'Data processing']
    }
  ];

  const techniques = [
    {
      name: 'Fotogrametri - TurnTable',
      description: 'Objek diputar di meja putar dengan kamera tetap. Cocok untuk objek simetris dengan hasil konsisten',
      pros: ['Konsistensi rotasi', 'Kontrol pencahayaan optimal', 'Cocok untuk objek simetris'],
      cons: ['Terbatas pada objek kecil', 'Setup meja putar diperlukan', 'Kurang fleksibel untuk bentuk kompleks']
    },
    {
      name: 'Fotogrametri - MultiAngle',
      description: 'Kamera bergerak mengelilingi objek statis. Cocok untuk permukaan kompleks dan detail yang rumit',
      pros: ['Fleksibilitas tinggi', 'Detail permukaan kompleks', 'Tidak perlu meja putar'],
      cons: ['Konsistensi pencahayaan sulit', 'Membutuhkan stabilitas tangan', 'Waktu pengambilan lebih lama']
    },
    {
      name: 'Pemodelan Manual - Polygonal (Insert + Extrude)',
      description: 'Teknik efisien untuk bentuk arsitektural menggunakan insert dan extrude operations',
      pros: ['Efisien untuk arsitektur', 'Kontrol presisi tinggi', 'Workflow terstruktur'],
      cons: ['Membutuhkan skill modeling', 'Waktu pembuatan lama', 'Tidak cocok untuk organic shapes']
    },
    {
      name: 'Pemodelan Manual - Box Modeling (Add Cube)',
      description: 'Pendekatan fleksibel untuk bentuk unik dimulai dari primitive cube',
      pros: ['Fleksibel untuk bentuk unik', 'Mudah dipelajari', 'Kontrol penuh atas topology'],
      cons: ['Membutuhkan perencanaan matang', 'Proses iteratif panjang', 'Skill requirement tinggi']
    },
    {
      name: 'Pemodelan Manual - Sculpting (UV Sphere)',
      description: 'Pembentukan seperti tanah liat digital untuk detail organik dan artistik',
      pros: ['Natural untuk organic forms', 'Detail artistik tinggi', 'Intuitive workflow'],
      cons: ['High-poly output', 'Membutuhkan retopology', 'Resource intensive']
    },
    {
      name: '3D Scanner - Meja Putar',
      description: 'Objek diputar dengan scanner tetap untuk akuisisi data yang konsisten',
      pros: ['Konsistensi data', 'Kontrol rotasi presisi', 'Hasil seragam'],
      cons: ['Terbatas ukuran objek', 'Setup meja putar', 'Blind spots possible']
    },
    {
      name: '3D Scanner - Scanner Berputar',
      description: 'Scanner bergerak mengelilingi objek statis dengan kontrol manual',
      pros: ['Fleksibilitas posisi', 'Tidak perlu meja putar', 'Coverage adaptif'],
      cons: ['Konsistensi jarak sulit', 'Stabilitas tangan', 'Kalibrasi berulang']
    },
    {
      name: '3D Scanner - Objek Gantung',
      description: 'Objek digantung dengan benang untuk pemindaian 360° tanpa blind spots',
      pros: ['Akses 360° penuh', 'Tidak ada blind spot', 'Coverage maksimal'],
      cons: ['Stabilitas objek', 'Goyangan benang', 'Setup kompleks']
    }
  ];

  const tools = [
    {
      name: 'iPhone 15',
      function: 'Smartphone untuk fotogrametri mobile dengan kamera berkualitas tinggi',
      image: 'public/img/ip 15.jpg'
    },
    {
      name: 'Kamera EOS M50',
      function: 'Kamera DSLR profesional untuk fotogrametri dengan kontrol manual penuh',
      image: 'public/img/kamera.jpg'
    },
    {
      name: 'XYZPrinting Scanner 2.0',
      function: 'Scanner 3D dedicated untuk akuisisi point cloud dan mesh data presisi tinggi',
      image: 'public/img/XYZPrinting.jpg'
    },
    {
      name: 'Tripod',
      function: 'Stabilisasi kamera dan scanner untuk hasil optimal dan konsistensi posisi',
      image: 'public/img/tripod.jpg'
    },
    {
      name: 'Softbox Lighting',
      function: 'Sistem pencahayaan terkontrol untuk kondisi iluminasi konsisten',
      image: 'public/img/lighting.jpg'
    },
    {
      name: 'Meja Putar',
      function: 'Meja putar presisi untuk rotasi objek dengan kecepatan dan sudut konstan',
      image: 'public/img/mejaputar.jpg'
    },
    {
      name: 'Benang Jahit',
      function: 'Sistem gantung objek untuk pemindaian 360° tanpa blind spots',
      image: 'public/img/benang.jpg'
    }
  ];

  const team = [
    {
      name: 'Tri Handaru Arif Priambodho',
      role: 'Lead Developer',
      program: 'S1 Sistem Informasi',
      university: 'Universitas Ahmad Dahlan',
      photo: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      name: 'M Ali Mahsun',
      role: 'Research Analyst',
      program: 'S1 Sistem Informasi',
      university: 'Universitas Ahmad Dahlan',
      photo: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      name: 'Muslim Safiq',
      role: 'Technical Specialist',
      program: 'S1 Sistem Informasi',
      university: 'Universitas Ahmad Dahlan',
      photo: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=300'
    }
  ];

  const procedures = [
    {
      method: 'Fotogrametri',
      steps: [
        'Persiapan tempat dan alat (kamera, lighting, meja putar)',
        'Pengambilan foto dengan teknik TurnTable dan MultiAngle',
        'Impor foto ke software (Kirin Engine/Polycam/Agisoft Metashape)',
        'Proses pembuatan model',
        'Penyimpanan dan optimisasi model 3D'
      ]
    },
    {
      method: 'Pemodelan Manual',
      steps: [
        'Pembuatan model dasar menggunakan primitive shapes',
        'Penambahan detail dengan teknik extrude dan sculpting',
        'Penyempurnaan tekstur dan struktur permukaan',
        'UV mapping dan material assignment',
        'Final rendering dan export model'
      ]
    },
    {
      method: '3D Scanner',
      steps: [
        'Persiapan alat scanner dan objek penelitian',
        'Pemindaian dengan teknik yang dipilih (meja putar/scanner berputar/objek gantung)',
        'Pengolahan data mentah di ScanHandy',
        'Penyimpanan dan optimisasi model 3D'
      ]
    }
  ];

  const documentation = [
    'public/img/aktivitas1.jpg',
    'public/img/aktivitas2.jpg',
    'public/img/aktivitas3.jpg',
    'public/img/aktivitas4.jpg',
    'public/img/gambar5.jpg',
    'public/img/gambar6.jpg'
  ];

  return (
    <div className="pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-gray-900 dark:text-white">
            Aktivitas Penelitian
          </h1>
          <p className="text-xl text-gray-700 dark:text-gray-300 max-w-4xl mx-auto">
            Dokumentasi lengkap penelitian perbandingan tiga metode akuisisi model 3D: 
            Fotogrametri, Pemodelan Manual, dan 3D Scanner dengan berbagai teknik dan software
          </p>
        </motion.div>

        {/* 1. Research Objects */}
        <section className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center mb-8">
              <CubeIcon className="w-8 h-8 text-blue-600 dark:text-blue-400 mr-4" />
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
                1. Objek Penelitian
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {researchObjects.map((object, index) => (
                <motion.div
                  key={object.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <GlassCard className="p-6">
                    <img 
                      src={object.image} 
                      alt={object.name}
                      className="w-full h-48 object-cover rounded-xl mb-4"
                    />
                    <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">
                      {object.name}
                    </h3>
                    <div className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                      <span className="font-semibold">Dimensi:</span> {object.dimensions.height} × {object.dimensions.width}
                    </div>
                    <p className="text-gray-700 dark:text-gray-300">
                      {object.description}
                    </p>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* 2. Software Used */}
        <section className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center mb-8">
              <ComputerDesktopIcon className="w-8 h-8 text-purple-600 dark:text-purple-400 mr-4" />
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
                2. Software yang Digunakan
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {software.map((soft, index) => (
                <motion.div
                  key={soft.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <GlassCard className="p-6 h-full">
                    <div className="flex items-center mb-4">
                      <soft.icon className="w-8 h-8 text-blue-600 dark:text-blue-400 mr-3" />
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                        {soft.name}
                      </h3>
                    </div>
                    <p className="text-gray-700 dark:text-gray-300 mb-4">
                      {soft.description}
                    </p>
                    <div className="space-y-2">
                      {soft.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center">
                          <div className="w-2 h-2 bg-blue-500 rounded-full mr-3" />
                          <span className="text-sm text-gray-600 dark:text-gray-400">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* 3. Acquisition Techniques */}
        <section className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center mb-8">
              <WrenchScrewdriverIcon className="w-8 h-8 text-green-600 dark:text-green-400 mr-4" />
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
                3. Teknik Akuisisi & Pemodelan
              </h2>
            </div>

            <div className="space-y-6">
              {techniques.map((technique, index) => (
                <motion.div
                  key={technique.name}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <GlassCard className="p-6">
                    <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                      {technique.name}
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300 mb-6">
                      {technique.description}
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="text-lg font-semibold mb-3 text-green-600 dark:text-green-400">
                          Kelebihan:
                        </h4>
                        <ul className="space-y-2">
                          {technique.pros.map((pro, idx) => (
                            <li key={idx} className="flex items-center">
                              <div className="w-2 h-2 bg-green-500 rounded-full mr-3" />
                              <span className="text-gray-700 dark:text-gray-300">{pro}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h4 className="text-lg font-semibold mb-3 text-red-600 dark:text-red-400">
                          Kekurangan:
                        </h4>
                        <ul className="space-y-2">
                          {technique.cons.map((con, idx) => (
                            <li key={idx} className="flex items-center">
                              <div className="w-2 h-2 bg-red-500 rounded-full mr-3" />
                              <span className="text-gray-700 dark:text-gray-300">{con}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* 4. Tools Used */}
        <section className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center mb-8">
              <WrenchScrewdriverIcon className="w-8 h-8 text-orange-600 dark:text-orange-400 mr-4" />
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
                4. Alat yang Digunakan
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {tools.map((tool, index) => (
                <motion.div
                  key={tool.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <GlassCard className="p-4 h-full">
                    <img 
                      src={tool.image} 
                      alt={tool.name}
                      className="w-full h-32 object-cover rounded-lg mb-3"
                    />
                    <h3 className="text-lg font-bold mb-2 text-gray-900 dark:text-white">
                      {tool.name}
                    </h3>
                    <p className="text-sm text-gray-700 dark:text-gray-300">
                      {tool.function}
                    </p>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* 5. Procedures */}
        <section className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center mb-8">
              <DocumentTextIcon className="w-8 h-8 text-indigo-600 dark:text-indigo-400 mr-4" />
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
                5. Prosedur Penelitian
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {procedures.map((procedure, index) => (
                <motion.div
                  key={procedure.method}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <GlassCard className="p-6 h-full">
                    <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
                      {procedure.method}
                    </h3>
                    <ol className="space-y-3">
                      {procedure.steps.map((step, idx) => (
                        <li key={idx} className="flex items-start">
                          <span className="flex-shrink-0 w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-semibold mr-3 mt-0.5">
                            {idx + 1}
                          </span>
                          <span className="text-gray-700 dark:text-gray-300 text-sm">
                            {step}
                          </span>
                        </li>
                      ))}
                    </ol>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* 6-8. Date, Location, Team */}
        <section className="mb-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Date */}
            {/* <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <GlassCard className="p-6 text-center">
                <CalendarIcon className="w-12 h-12 text-blue-600 dark:text-blue-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">
                  6. Tanggal Pelaksanaan
                </h3>
                <div className="text-lg font-semibold text-blue-600 dark:text-blue-400 mb-1">
                  15 - 22 November 2024
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Durasi: 7 hari kerja
                </div>
              </GlassCard>
            </motion.div> */}

            {/* Location */}
            {/* <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <GlassCard className="p-6 text-center">
                <MapPinIcon className="w-12 h-12 text-green-600 dark:text-green-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">
                  7. Lokasi Kegiatan
                </h3>
                <div className="text-lg font-semibold text-green-600 dark:text-green-400 mb-1">
                  Lab Sistem Informasi
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Fakultas Teknologi Industri<br />
                  Universitas Ahmad Dahlan
                </div>
              </GlassCard>
            </motion.div> */}

            {/* Team Overview */}
            {/* <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <GlassCard className="p-6 text-center">
                <UserGroupIcon className="w-12 h-12 text-purple-600 dark:text-purple-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">
                  8. Tim Peneliti
                </h3>
                <div className="text-lg font-semibold text-purple-600 dark:text-purple-400 mb-1">
                  3 Anggota Tim
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Mahasiswa S1 Sistem Informasi<br />
                  Universitas Ahmad Dahlan
                </div>
              </GlassCard>
            </motion.div> */}
          </div>

          {/* Team Details */}
          {/* <div className="mt-12">
            <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white text-center">
              Detail Tim Peneliti
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {team.map((member, index) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <GlassCard className="p-6 text-center">
                    <img 
                      src={member.photo} 
                      alt={member.name}
                      className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
                    />
                    <h4 className="text-lg font-bold mb-2 text-gray-900 dark:text-white">
                      {member.name}
                    </h4>
                    <div className="text-sm text-blue-600 dark:text-blue-400 font-semibold mb-1">
                      {member.role}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                      {member.program}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-500">
                      {member.university}
                    </div>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </div> */}
        </section>

        {/* 9. Activity Description */}
        <section className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center mb-8">
              <DocumentTextIcon className="w-8 h-8 text-indigo-600 dark:text-indigo-400 mr-4" />
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
                6. Deskripsi Aktivitas Penelitian
              </h2>
            </div>

            <GlassCard className="p-8">
              <div className="prose prose-lg max-w-none text-gray-700 dark:text-gray-300">
                <p className="mb-6">
                  Penelitian ini membandingkan tiga metode akuisisi model 3D yang berbeda untuk mengevaluasi 
                  efektivitas, efisiensi, dan kualitas hasil masing-masing pendekatan. Setiap metode diuji 
                  menggunakan objek yang sama untuk memastikan konsistensi perbandingan.
                </p>
                
                <p className="mb-6">
                  <strong>Metode Fotogrametri</strong> menggunakan kombinasi teknik TurnTable dan MultiAngle 
                  dengan software Kirin Engine dan Polycam untuk mobile scanning, dan 
                  Agisoft Metashape untuk pembuatan manual. Fokus pada kemudahan penggunaan untuk UMKM.
                </p>
                
                <p className="mb-6">
                  <strong>Metode Pemodelan Manual</strong> menggunakan Blender dengan teknik polygonal modeling 
                  (Insert+Extrude, Box Modeling) dan sculpting untuk objek arsitektural seperti Jam Gadang, 
                  Candi, dan Topeng. Menekankan kontrol artistik dan presisi detail.
                </p>
                
                <p>
                  <strong>Metode 3D Scanner</strong> menggunakan XYZPrinting Scanner 2.0 dengan tiga teknik berbeda: 
                  meja putar, scanner berputar, dan objek gantung. Data diproses menggunakan ScanHandy, 
                  dibersihkan di MeshLab, dan difinalisasi di Blender untuk UV mapping.
                </p>
              </div>
            </GlassCard>
          </motion.div>
        </section>

        {/* 10. Technical Challenges */}
        <section className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center mb-8">
              <ExclamationTriangleIcon className="w-8 h-8 text-red-600 dark:text-red-400 mr-4" />
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
                7. Tantangan & Masalah Teknis
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  title: 'Konsistensi Pencahayaan Fotogrametri',
                  description: 'Variasi pencahayaan antara foto menyebabkan inkonsistensi warna dan bayangan',
                  solution: 'Penggunaan lighting box terkontrol dan white balance manual'
                },
                {
                  title: 'Kompleksitas Pemodelan Manual',
                  description: 'Membutuhkan skill tinggi dan waktu lama untuk detail yang akurat',
                  solution: 'Pembagian tugas berdasarkan keahlian dan workflow terstruktur'
                },
                {
                  title: 'Stabilitas Scanner 3D',
                  description: 'Getaran dan pergerakan scanner menghasilkan noise pada data',
                  solution: 'Penggunaan tripod profesional dan teknik scanning yang stabil'
                },
                {
                  title: 'Optimisasi File Size',
                  description: 'Model high-poly menghasilkan file berukuran besar untuk web',
                  solution: 'Decimation di MeshLab dan optimisasi untuk platform web'
                }
              ].map((challenge, index) => (
                <motion.div
                  key={challenge.title}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <GlassCard className="p-6 border-l-4 border-red-500 dark:border-red-400">
                    <h3 className="text-lg font-bold mb-3 text-red-600 dark:text-red-400">
                      {challenge.title}
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300 mb-4">
                      {challenge.description}
                    </p>
                    <div className="text-sm text-green-600 dark:text-green-400 font-semibold">
                      Solusi: {challenge.solution}
                    </div>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* 11. Photo Documentation */}
        <section className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center mb-8">
              <CameraIcon className="w-8 h-8 text-teal-600 dark:text-teal-400 mr-4" />
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
                8. Dokumentasi Foto Aktivitas
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {documentation.map((photo, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <GlassCard className="overflow-hidden group cursor-pointer">
                    <img 
                      src={photo} 
                      alt={`Documentation ${index + 1}`}
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="p-4">
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        Aktivitas Penelitian #{index + 1}
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* 12. Links to 3D Models */}
        <section className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center mb-8">
              <LinkIcon className="w-8 h-8 text-cyan-600 dark:text-cyan-400 mr-4" />
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
                9. Tautan ke Model 3D Terkait
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {['Fotogrametri', 'Pemodelan Manual', '3D Scanner'].map((method, index) => (
                <motion.div
                  key={method}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <GlassCard className="p-6 text-center">
                    <CubeIcon className="w-16 h-16 text-blue-600 dark:text-blue-400 mx-auto mb-4" />
                    <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">
                      Model {method}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
                      Koleksi model 3D hasil metode {method.toLowerCase()}
                    </p>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-cyan-700 transition-all duration-300 shadow-lg hover:shadow-xl"
                      onClick={() => window.location.href = '/models'}
                    >
                      Lihat Model 3D
                    </motion.button>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>
      </div>
    </div>
  );
};

export default ActivitiesPage;