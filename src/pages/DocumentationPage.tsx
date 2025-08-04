import React, { useState } from 'react';
import {
  CameraIcon,
  WrenchScrewdriverIcon,
  CubeIcon,
  ComputerDesktopIcon,
  CheckCircleIcon,
  ChartBarIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  ClockIcon
} from '@heroicons/react/24/outline';
import GlassCard from '../components/GlassCard';
import { motion, AnimatePresence } from 'framer-motion';

const DocumentationPage: React.FC = () => {
  const [activeMethod, setActiveMethod] = useState('photogrammetry');

  // Method navigation
  const methods = [
    {
      id: 'photogrammetry',
      title: 'Fotogrametri',
      icon: CameraIcon,
      color: 'blue',
      description: 'Rekonstruksi 3D dari serangkaian foto'
    },
    {
      id: 'scanner',
      title: 'Pemindaian 3D',
      icon: WrenchScrewdriverIcon,
      color: 'green',
      description: 'Akuisisi data menggunakan 3D scanner'
    },
    {
      id: 'manual-modeling',
      title: 'Rekayasa Pemodelan 3D',
      icon: CubeIcon,
      color: 'purple',
      description: 'Pemodelan manual menggunakan software 3D'
    }
  ];

  // Comprehensive method data
  const methodsData = {
    photogrammetry: {
      title: 'Dokumentasi Fotogrametri',
      description: 'Metode rekonstruksi 3D menggunakan serangkaian foto dari berbagai sudut pandang dengan teknik computer vision dan photogrammetric processing.',
      icon: CameraIcon,
      color: 'blue',
      videoReferences: [
        'https://www.youtube.com/embed/dQw4w9WgXcQ'
      ],
      requirements: {
        hardware: [
          { name: 'iPhone 15', purpose: 'Kamera utama untuk mobile photogrammetry', specs: '48MP main camera, stabilization' },
          { name: 'Canon EOS M50', purpose: 'Kamera DSLR untuk fotogrametri profesional', specs: '24.1MP APS-C sensor, manual controls' },
          { name: 'Tripod', purpose: 'Stabilisasi kamera', specs: 'Carbon fiber, adjustable height' },
          { name: 'Lighting Soft Box', purpose: 'Pencahayaan terkontrol', specs: '5600K daylight, diffused lighting' },
          { name: 'Meja Putar', purpose: 'Rotasi objek presisi', specs: '360° rotation, speed control' }
        ],
        software: [
          { name: 'Kirin Engine', purpose: 'Optimalisasi otomatis untuk UMKM', version: 'v2.1' },
          { name: 'Polycam', purpose: 'Mobile photogrammetry', version: 'iOS App v3.2' },
          { name: 'Agisoft Metashape', purpose: 'Professional photogrammetry', version: 'v1.8.5' },
          { name: 'MeshLab', purpose: 'Post-processing dan optimisasi', version: 'v2022.02' }
        ]
      },
      techniques: [
        {
          name: 'Teknik Turn-table',
          description: 'Objek diputar pada meja putar dengan kamera dalam posisi tetap untuk konsistensi rotasi optimal.',
          procedure: [
            {
              step: 1,
              title: 'Persiapan Setup',
              details: 'Setup meja putar dan sistem pencahayaan LED box dengan diffuser untuk menghindari noise pada objek',
              duration: '10 menit',
              tools: ['Meja putar', 'LED Lighting Box', 'Tripod']
            },
            {
              step: 2,
              title: 'Kalibrasi Kamera',
              details: 'Posisikan kamera pada tripod dengan jarak 20-40cm dari objek, set manual focus dan exposure',
              duration: '5 menit',
              tools: ['Camera', 'Hp Iphone', 'Tripod']
            },
            {
              step: 3,
              title: 'Pengambilan Foto',
              details: 'Ambil foto setiap 15° rotasi (24 foto total) dengan overlap minimal 60% antar foto',
              duration: '3-5 menit',
              tools: ['Kamera', 'Hp Iphone', 'Meja putar']
            },
            {
              step: 4,
              title: 'Processing',
              details: 'Import foto ke software, align photos, generate dense cloud, create mesh, dan texture mapping',
              duration: '1-60 menit',
              tools: ['Kirin Engine/Polycam/Metashape', 'Computer']
            },
            {
              step: 5,
              title: 'Optimisasi',
              details: 'Decimation mesh, texture compression, dan export untuk web (X3D format)',
              duration: '10 menit',
              tools: ['MeshLab']
            }
          ],
          metrics: {
            geometricAccuracy: { value: 85, description: 'Akurasi geometri berdasarkan perbandingan dengan ground truth measurements' },
            surfaceCompleteness: { value: 78, description: 'Kelengkapan permukaan tanpa missing areas atau holes' },
            processingEfficiency: { value: 92, description: 'Efisiensi waktu pemrosesan dibanding metode lain' },
            noiseLevel: { value: 15, description: 'Tingkat noise pada mesh final (lower is better)' }
          },
          outputSpecs: {
            formats: ['X3D'],
            resolution: '0.1-0.5mm vertex spacing',
            textureResolution: '2048x2048 - 4096x4096 pixels',
            fileSize: '8-15 MB average',
            processingTime: '45-75 minutes total'
          },
          qualityNotes: [
            'Optimal untuk objek simetris dengan permukaan matte',
            'Pencahayaan konsisten menghasilkan texture berkualitas tinggi',
            'Rotasi presisi mengurangi alignment errors',
            'Tidak cocok untuk objek transparan atau reflektif'
          ]
        },
        {
          name: 'Teknik Multi-angle',
          description: 'Kamera bergerak mengelilingi objek statis untuk menangkap detail permukaan kompleks.',
          procedure: [
            {
              step: 1,
              title: 'Setup Objek',
              details: 'Posisikan objek pada permukaan stabil dengan background netral dan pencahayaan ambient',
              duration: '8 menit',
              tools: ['Stable surface', 'Background', 'Ambient lighting']
            },
            {
              step: 2,
              title: 'Perencanaan Jalur',
              details: 'Rencanakan jalur pergerakan kamera dalam pola lingkaran dengan 3 ketinggian berbeda',
              duration: '5 menit',
              tools: ['Marking tape', 'Measurement tools']
            },
            {
              step: 3,
              title: 'Akuisisi Multi-Level',
              details: 'Ambil foto dari ketinggian rendah (45°), sedang (0°), dan tinggi (-45°) dengan overlap 70%',
              duration: '25 menit',
              tools: ['Handheld camera', 'Stabilizer']
            },
            {
              step: 4,
              title: 'Processing Advanced',
              details: 'Alignment dengan high accuracy, dense cloud generation, dan mesh reconstruction',
              duration: '60-90 menit',
              tools: ['Agisoft Metashape', 'High-end computer']
            },
            {
              step: 5,
              title: 'Post-Processing',
              details: 'Noise removal, hole filling, texture optimization, dan format conversion',
              duration: '20 menit',
              tools: ['MeshLab', 'Photoshop/GIMP']
            }
          ],
          metrics: {
            geometricAccuracy: { value: 88, description: 'Akurasi tinggi karena multiple viewpoints' },
            surfaceCompleteness: { value: 92, description: 'Coverage excellent untuk permukaan kompleks' },
            processingEfficiency: { value: 75, description: 'Waktu processing lebih lama karena foto lebih banyak' },
            noiseLevel: { value: 12, description: 'Noise rendah karena redundant data' }
          },
          outputSpecs: {
            formats: ['X3D'],
            resolution: '0.05-0.3mm vertex spacing',
            textureResolution: '4096x4096 - 8192x8192 pixels',
            fileSize: '15-35 MB average',
            processingTime: '80-120 minutes total'
          },
          qualityNotes: [
            'Excellent untuk objek dengan detail permukaan kompleks',
            'Membutuhkan stabilitas tangan yang baik',
            'Hasil terbaik dengan pencahayaan natural diffused',
            'Cocok untuk objek organic dan architectural details'
          ]
        }
      ],
      calculationMethods: {
        geometricAccuracy: 'Diukur menggunakan perbandingan dengan ground truth measurements menggunakan caliper digital. Akurasi = (1 - |measured - actual|/actual) × 100%',
        surfaceCompleteness: 'Dihitung berdasarkan persentase area permukaan yang berhasil direkonstruksi tanpa holes atau missing data. Completeness = (reconstructed_area/total_area) × 100%',
        processingEfficiency: 'Efisiensi waktu = (baseline_time/actual_time) × 100%, dimana baseline adalah waktu processing standar untuk objek serupa',
        noiseLevel: 'Diukur menggunakan standard deviation dari vertex positions relatif terhadap fitted surface. Lower values indicate less noise'
      }
    },
    scanner: {
      title: 'Dokumentasi Pemindaian 3D',
      description: 'Metode akuisisi data 3D menggunakan teknologi structured light scanning untuk mendapatkan point cloud dan mesh data dengan presisi tinggi.',
      icon: WrenchScrewdriverIcon,
      color: 'green',
      videoReferences: [
        'https://www.youtube.com/embed/6Dh-RL__uN4'
      ],
      requirements: {
        hardware: [
          { name: 'XYZPrinting Scanner 2.0', purpose: 'Scanner 3D utama', specs: 'Structured light, 0.1mm accuracy' },
          { name: 'Tripod', purpose: 'Stabilisasi scanner', specs: 'Heavy-duty, vibration dampening' },
          { name: 'Meja Putar', purpose: 'Rotasi objek untuk scanning', specs: 'Precision stepper motor control' },
          { name: 'Lighting Soft Box', purpose: 'pencahayaan', specs: 'High-contrast geometric patterns' },
          { name: 'Laptop/PC', purpose: 'Processing scan data', specs: 'Intel i7, 32GB RAM, dedicated GPU' }
        ],
        software: [
          { name: 'ScanHandy', purpose: 'Untuk mengoperasikan scanner dan menangkap brntuk objek menjadi data digital', version: 'v3.1.2' },
          { name: 'MeshLab', purpose: 'optimalisasi seperti pembersihan noise dan pengurangan polygon', version: 'v2022.02' },
          { name: 'Blender', purpose: 'penyusunan ulang tekstur(UV Mapping)', version: 'v3.6 LTS' }
        ]
      },
      techniques: [
        {
          name: 'Teknik Meja Putar',
          description: 'Objek diletakkan di atas meja putar otomatis yang bergerak memutar secara perlahan, sementara scanner tetap diam di satu posisi.',
          procedure: [
            {
              step: 1,
              title: 'Setup Scanner',
              details: 'atur pencahayaan dan meja putar diatas meja atau lantai, posisikan scanner mengarah ke objek',
              duration: '15 menit',
              tools: ['XYZ Scanner', 'Lighting', 'meja putar']
            },
            {
              step: 2,
              title: 'Pengaturan Sistem',
              details: 'pada pengaturan pilih export format menjadi with texture dan scan sensifity di angka 7',
              duration: '10 menit',
              tools: ['Calibration targets', 'ScanHandy software']
            },
            {
              step: 3,
              title: 'Posisi Objek',
              details: 'Posisikan objek di tengah meja putar',
              duration: '5 menit',
              tools: ['Rotating table', 'Positioning aids', 'Markers']
            },
            {
              step: 4,
              title: 'Scanning Process',
              details: 'objek diletakkan di atas meja berputar otomatis, sementara meja berputar perlahan, scanner menangkap/memindai objek berputar 360 derajat',
              duration: '2-4 menit',
              tools: ['Automated rotation', 'ScanHandy', 'Scanner']
            },
            {
              step: 5,
              title: 'Data Processing',
              details: 'Merge point clouds, noise removal, mesh generation, dan texture mapping',
              duration: '60 menit',
              tools: ['MeshLab', 'CloudCompare', 'Blender']
            }
          ],
          metrics: {
            geometricAccuracy: { value: 96, description: 'Akurasi sangat tinggi karena structured light precision' },
            surfaceCompleteness: { value: 89, description: 'Coverage baik dengan minimal blind spots' },
            processingEfficiency: { value: 88, description: 'Processing relatif cepat karena direct 3D capture' },
            noiseLevel: { value: 5, description: 'Noise sangat rendah karena controlled scanning environment' }
          },
          outputSpecs: {
            formats: ['X3D'],
            resolution: '0.1mm point spacing',
            pointDensity: '100,000 - 500,000 points',
            fileSize: '20-45 MB average',
            processingTime: '25-40 minutes total'
          },
          qualityNotes: [
            'Akurasi dimensional sangat tinggi untuk measurement',
            'Konsistensi data excellent karena controlled rotation',
            'Optimal untuk objek dengan permukaan yang tidak tertutup atau noise',
            'Membutuhkan objek yang fit dalam scanning volume'
          ]
        },
        {
          name: 'Scanner Berputar',
          description: 'Scanner bergerak mengelilingi objek dengan kontrol manual untuk fleksibilitas posisi.',
          procedure: [
            {
              step: 1,
              title: 'Object Setup',
              details: 'posisikan objek ditempat yang mudah dijangkau oleh scanner',
              duration: '10 menit',
              tools: ['scanner', 'Lighting']
            },
            {
              step: 2,
              title: 'Pengaturan scanner',
              details: 'pada pengaturan pilih export format menjadi with texture dan scan sensifity di angka 7',
              duration: '10 menit',
              tools: ['Scanner', 'Calibration tools', 'Distance meter']
            },
            {
              step: 3,
              title: 'Arah Putaran',
              details: 'berputar searah jarum jam sampai semua objek terekam',
              duration: '5 menit',
              tools: ['Marking system', 'Elevation guides']
            },
            {
              step: 4,
              title: 'Scanning',
              details: 'Scan berputar memutar 360 derajat mengelilingi objek. ',
              duration: '3-5 menit',
              tools: ['Handheld scanner', 'Distance guides', 'Real-time preview']
            },
            {
              step: 5,
              title: 'Advanced Processing',
              details: 'Registration multiple scans, global optimization, mesh reconstruction',
              duration: '45 menit',
              tools: ['CloudCompare', 'MeshLab', 'Registration algorithms']
            }
          ],
          metrics: {
            geometricAccuracy: { value: 91, description: 'Akurasi baik dengan variasi karena manual operation' },
            surfaceCompleteness: { value: 94, description: 'Coverage excellent karena fleksibilitas posisi' },
            processingEfficiency: { value: 82, description: 'Processing moderate karena registration complexity' },
            noiseLevel: { value: 12, description: 'Noise moderate karena handheld operation' }
          },
          outputSpecs: {
            formats: ['X3D'],
            resolution: '0.15mm point spacing',
            pointDensity: '300,000 - 800,000 points',
            fileSize: '20-50 MB average',
            processingTime: '40-60 minutes total'
          },
          qualityNotes: [
            'Fleksibilitas tinggi untuk objek dengan bentuk kompleks',
            'Membutuhkan operator yang berpengalaman',
            'Hasil bervariasi tergantung skill operator',
            'Cocok untuk objek besar atau tidak bisa diputar'
          ]
        },
        {
          name: 'Objek Gantung',
          description: 'Objek digantung dengan benang untuk pemindaian 360° sehingga bagian bawah dapat di pindai',
          procedure: [
            {
              step: 1,
              title: 'setup pengaturan',
              details: 'Gantung objek dengan benang transparan',
              duration: '5 menit',
              tools: ['benang', 'tripod', 'Stabilizers']
            },
            {
              step: 2,
              title: 'Scanner Positioning',
              details: 'Setup scanner pada berbagai posisi untuk full 360°',
              duration: '10 menit',
              tools: ['Multiple tripod positions', 'Angle guides']
            },
            {
              step: 3,
              title: 'Multi-Position Scanning',
              details: 'putar objek perlahan dengan benang agar scanner tetap fokus pada objek dan tidak bergerak',
              duration: '2-3 menit',
              tools: ['Scanner', 'Position markers', 'Timing system']
            },
            {
              step: 4,
              title: 'optimalisasi',
              details: 'Identify dan remove thread artifacts dari scan data menggunakan filtering',
              duration: '20 menit',
              tools: ['MeshLab filters', 'Manual editing tools']
            },
            {
              step: 5,
              title: 'Optimalisasi',
              details: 'Merge all scans, global registration, hole filling, dan final mesh optimization',
              duration: '50 menit',
              tools: ['Advanced registration', 'Hole filling algorithms', 'Mesh optimization']
            }
          ],
          metrics: {
            geometricAccuracy: { value: 93, description: 'Akurasi tinggi dengan comprehensive coverage' },
            surfaceCompleteness: { value: 98, description: 'Coverage hampir sempurna termasuk bottom surface' },
            processingEfficiency: { value: 70, description: 'Processing complex karena multiple scan registration' },
            noiseLevel: { value: 8, description: 'Noise rendah setelah artifact removal' }
          },
          outputSpecs: {
            formats: ['X3D'],
            resolution: '0.08mm point spacing',
            pointDensity: '1,200,000 - 4,000,000 points',
            fileSize: '20-30 MB average',
            processingTime: '60-90 minutes total'
          },
          qualityNotes: [
            'Coverage terlengkap tanpa blind spots',
            'Setup paling kompleks dan time-consuming',
            'Membutuhkan post-processing untuk thread removal',
            'Ideal untuk dokumentasi complete 360° objects'
          ]
        }
      ],
      calculationMethods: {
        geometricAccuracy: 'Diukur menggunakan certified reference objects dengan dimensi known. Accuracy = (1 - RMS_error/object_dimension) × 100%',
        surfaceCompleteness: 'Dihitung berdasarkan coverage analysis menggunakan CloudCompare. Completeness = (scanned_surface_area/total_surface_area) × 100%',
        processingEfficiency: 'Efisiensi = (standard_processing_time/actual_processing_time) × 100%, benchmark terhadap similar complexity objects',
        noiseLevel: 'Measured as standard deviation of point-to-surface distances after best-fit alignment. Values in mm units'
      }
    },
    'manual-modeling': {
      title: 'Dokumentasi Rekayasa Pemodelan 3D',
      description: 'Metode pembuatan model 3D secara manual menggunakan software modeling dengan kontrol artistik dan presisi geometri penuh.',
      icon: CubeIcon,
      color: 'purple',
      videoReferences: [
        'https://www.youtube.com/embed/L_jWHffIx5E'
      ],
      requirements: {
        hardware: [
          { name: 'Workstation PC', purpose: 'Modeling dan rendering', specs: 'Intel i7/AMD Ryzen 7, 32GB RAM, RTX 3070' },
          { name: 'Graphics Tablet', purpose: 'Sculpting dan detail work', specs: 'Wacom Intuos Pro, pressure sensitive' },
          { name: 'Dual Monitor Setup', purpose: 'Workflow efficiency', specs: '27" 4K primary, 24" secondary' },
          { name: 'Reference Materials', purpose: 'Measurement dan detail reference', specs: 'Calipers, rulers, photo references' }
        ],
        software: [
          { name: 'Blender', purpose: 'Primary 3D modeling suite', version: 'v3.6 LTS' },
          { name: 'Substance Painter', purpose: 'Texture painting', version: 'v2023.1' },
          { name: 'ZBrush', purpose: 'Advanced sculpting', version: 'v2023.2' },
          { name: 'Marvelous Designer', purpose: 'Cloth simulation', version: 'v12' }
        ]
      },
      techniques: [
        {
          name: 'Polygonal Modeling (Insert + Extrude)',
          description: 'Teknik efisien untuk bentuk arsitektural menggunakan operasi insert dan extrude dengan presisi geometri tinggi.',
          procedure: [
            {
              step: 1,
              title: 'Reference Setup',
              details: 'Import reference images, setup orthographic views, dan establish scale measurements',
              duration: '15 menit',
              tools: ['Reference images', 'Blender viewport setup', 'Scale references']
            },
            {
              step: 2,
              title: 'Base Mesh Creation',
              details: 'Create base mesh menggunakan primitive shapes, establish main proportions',
              duration: '25 menit',
              tools: ['Blender primitives', 'Edit mode tools', 'Proportional editing']
            },
            {
              step: 3,
              title: 'Insert Faces Detail',
              details: 'Gunakan Insert Faces untuk membuat detail struktural dan architectural elements',
              duration: '45 menit',
              tools: ['Insert Faces tool', 'Edge loops', 'Face selection']
            },
            {
              step: 4,
              title: 'Extrude Operations',
              details: 'Extrude faces untuk menambah dimensi, depth, dan architectural details',
              duration: '60 menit',
              tools: ['Extrude tool', 'Scale operations', 'Inset faces']
            },
            {
              step: 5,
              title: 'Refinement & UV',
              details: 'Refine topology, add supporting geometry, UV unwrap, dan texture assignment',
              duration: '40 menit',
              tools: ['Loop cuts', 'UV unwrapping', 'Material nodes']
            }
          ],
          metrics: {
            geometricAccuracy: { value: 98, description: 'Akurasi sangat tinggi karena manual precision control' },
            surfaceCompleteness: { value: 100, description: 'Complete control atas semua surface elements' },
            processingEfficiency: { value: 75, description: 'Time-intensive tapi hasil optimal untuk architectural' },
            noiseLevel: { value: 0, description: 'Zero noise karena clean manual modeling' }
          },
          outputSpecs: {
            formats: ['OBJ', 'FBX', 'GLTF', 'X3D', 'STL'],
            resolution: 'Variable, optimized per use case',
            polygonCount: '15,000 - 50,000 faces typical',
            fileSize: '5-25 MB average',
            processingTime: '3-6 hours total modeling time'
          },
          qualityNotes: [
            'Presisi geometri tertinggi untuk architectural elements',
            'Clean topology optimal untuk animation dan modification',
            'Membutuhkan skill modeling yang advanced',
            'Time-intensive tapi hasil professional-grade'
          ]
        },
        {
          name: 'Box Modeling (Add Cube)',
          description: 'Pendekatan fleksibel dimulai dari cube primitive untuk bentuk unik dengan iterative refinement.',
          procedure: [
            {
              step: 1,
              title: 'Primitive Planning',
              details: 'Analyze target object, plan subdivision strategy, start dengan Add Cube',
              duration: '10 menit',
              tools: ['Blender Add Cube', 'Reference analysis', 'Planning sketches']
            },
            {
              step: 2,
              title: 'Strategic Subdivision',
              details: 'Subdivide faces sesuai kebutuhan detail areas, maintain quad topology',
              duration: '30 menit',
              tools: ['Subdivide tool', 'Loop cuts', 'Edge selection']
            },
            {
              step: 3,
              title: 'Shape Development',
              details: 'Extrude dan scale faces untuk bentuk dasar, establish main volumes',
              duration: '50 menit',
              tools: ['Extrude', 'Scale', 'Grab tool', 'Proportional editing']
            },
            {
              step: 4,
              title: 'Detail Refinement',
              details: 'Add edge loops, refine shape dengan vertex-level editing, smooth surfaces',
              duration: '70 menit',
              tools: ['Loop cuts', 'Vertex editing', 'Smooth modifier', 'Crease edges']
            },
            {
              step: 5,
              title: 'Topology Cleanup',
              details: 'Optimize topology, remove unnecessary geometry, prepare untuk UV mapping',
              duration: '35 menit',
              tools: ['Merge vertices', 'Dissolve edges', 'Retopology tools']
            }
          ],
          metrics: {
            geometricAccuracy: { value: 92, description: 'Akurasi baik dengan flexibility untuk organic shapes' },
            surfaceCompleteness: { value: 95, description: 'Complete surface dengan smooth transitions' },
            processingEfficiency: { value: 80, description: 'Efficient workflow untuk general purpose modeling' },
            noiseLevel: { value: 0, description: 'Clean manual modeling tanpa artifacts' }
          },
          outputSpecs: {
            formats: ['OBJ', 'FBX', 'GLTF', 'X3D', 'PLY'],
            resolution: 'Adaptive based on detail requirements',
            polygonCount: '10,000 - 80,000 faces range',
            fileSize: '8-40 MB average',
            processingTime: '3-8 hours depending on complexity'
          },
          qualityNotes: [
            'Fleksibilitas tinggi untuk berbagai bentuk objek',
            'Learning curve moderate, suitable untuk beginners',
            'Good balance antara control dan efficiency',
            'Topology bersih untuk further modification'
          ]
        },
        {
          name: 'Sculpting (UV Sphere)',
          description: 'Pembentukan seperti tanah liat digital untuk detail organik dan artistik dengan high-resolution mesh.',
          procedure: [
            {
              step: 1,
              title: 'Base Mesh Setup',
              details: 'Start dengan UV Sphere, enable Dynamic Topology, setup sculpting workspace',
              duration: '8 menit',
              tools: ['UV Sphere', 'Dynamic Topology', 'Sculpting workspace']
            },
            {
              step: 2,
              title: 'Primary Forms',
              details: 'Gunakan Grab brush untuk bentuk dasar, establish main volumes dan proportions',
              duration: '35 menit',
              tools: ['Grab brush', 'Smooth brush', 'Inflate brush']
            },
            {
              step: 3,
              title: 'Secondary Details',
              details: 'Clay Strips untuk menambah volume, Crease untuk sharp edges, build up forms',
              duration: '60 menit',
              tools: ['Clay Strips', 'Crease brush', 'Pinch brush', 'Flatten brush']
            },
            {
              step: 4,
              title: 'Fine Detailing',
              details: 'Detail brushes untuk tekstur permukaan, surface imperfections, fine features',
              duration: '90 menit',
              tools: ['Detail brushes', 'Alpha textures', 'Mask tools', 'Custom brushes']
            },
            {
              step: 5,
              title: 'Retopology & Optimization',
              details: 'Create low-poly retopo mesh, bake detail maps, optimize untuk production',
              duration: '120 menit',
              tools: ['Retopology tools', 'Baking setup', 'Normal maps', 'Decimation']
            }
          ],
          metrics: {
            geometricAccuracy: { value: 88, description: 'Akurasi baik untuk organic forms, less precise untuk hard surfaces' },
            surfaceCompleteness: { value: 98, description: 'Excellent surface continuity dan organic flow' },
            processingEfficiency: { value: 65, description: 'Time-intensive karena high-detail sculpting process' },
            noiseLevel: { value: 3, description: 'Minimal noise dengan proper retopology' }
          },
          outputSpecs: {
            formats: ['OBJ', 'FBX', 'GLTF', 'STL', 'ZTL'],
            resolution: 'High-res sculpt: 2-10M polygons, Game-ready: 5-20K',
            detailMaps: 'Normal, Displacement, Ambient Occlusion maps',
            fileSize: '50-200 MB sculpt, 10-30 MB game-ready',
            processingTime: '5-15 hours total including retopology'
          },
          qualityNotes: [
            'Excellent untuk organic shapes dan character modeling',
            'Membutuhkan powerful hardware untuk high-res sculpting',
            'Retopology essential untuk production use',
            'Artistic freedom tinggi dengan natural workflow'
          ]
        }
      ],
      calculationMethods: {
        geometricAccuracy: 'Untuk architectural models: measured against technical drawings. Untuk organic: compared dengan reference photos/scans. Accuracy = (1 - average_deviation/reference_dimension) × 100%',
        surfaceCompleteness: 'Visual assessment dan topology analysis. Completeness = (modeled_features/reference_features) × 100%',
        processingEfficiency: 'Time efficiency = (industry_standard_time/actual_modeling_time) × 100%, benchmarked against similar complexity projects',
        noiseLevel: 'Topology quality assessment: 0 = perfect quads, higher values indicate triangles, n-gons, atau topology issues'
      }
    }
  };

  // Navigation between methods
  const navigateMethod = (direction: 'prev' | 'next') => {
    const currentIndex = methods.findIndex(m => m.id === activeMethod);
    if (direction === 'prev' && currentIndex > 0) {
      setActiveMethod(methods[currentIndex - 1].id);
    } else if (direction === 'next' && currentIndex < methods.length - 1) {
      setActiveMethod(methods[currentIndex + 1].id);
    }
  };

  const currentMethodData = methodsData[activeMethod as keyof typeof methodsData];
  const currentMethodIndex = methods.findIndex(m => m.id === activeMethod);

  // Metric visualization component
  const MetricBar: React.FC<{ label: string; value: number; description: string; color: string }> = ({
    label, value, description, color
  }) => (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{label}</span>
        <span className={`text-sm font-bold ${color === 'blue' ? 'text-blue-600 dark:text-blue-400' :
          color === 'green' ? 'text-green-600 dark:text-green-400' :
            'text-purple-600 dark:text-purple-400'}`}>
          {value}%
        </span>
      </div>
      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
        <div
          className={`h-2 rounded-full transition-all duration-1000 ease-out ${color === 'blue' ? 'bg-blue-500' :
            color === 'green' ? 'bg-green-500' : 'bg-purple-500'}`}
          style={{ width: `${value}%` }}
        />
      </div>
      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{description}</p>
    </div>
  );

  return (
    <div className="pt-24 pb-16 min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Method Navigation Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8 md:mb-12"
        >
          <div className="flex flex-wrap justify-center gap-2 md:gap-4">
            {methods.map((method) => {
              const isActive = activeMethod === method.id;
              const colorClass = isActive ?
                (method.color === 'blue' ? 'from-blue-500 to-blue-600' :
                  method.color === 'green' ? 'from-green-500 to-green-600' :
                    'from-purple-500 to-purple-600') :
                'bg-white/20 dark:bg-black/20 hover:bg-white/30 dark:hover:bg-black/30';

              return (
                <motion.button
                  key={method.id}
                  onClick={() => setActiveMethod(method.id)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`flex items-center px-4 py-3 md:px-6 md:py-4 rounded-xl md:rounded-2xl font-semibold transition-all duration-300 ${isActive ?
                    `bg-gradient-to-r ${colorClass} text-white shadow-lg scale-[1.02]` :
                    'text-gray-700 dark:text-gray-300 backdrop-blur-sm border border-white/30 dark:border-gray-600/30'}`}
                >
                  <method.icon className="w-5 h-5 md:w-6 md:h-6 mr-2 md:mr-3" />
                  <div className="text-left">
                    <div className="text-sm md:text-base font-bold">{method.title}</div>
                    <div className="text-xs opacity-80 hidden md:block">{method.description}</div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* Method Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeMethod}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.5 }}
          >
            {/* Method Header */}
            <div className="text-center mb-8 md:mb-12">
              <div className="flex flex-col md:flex-row items-center justify-center mb-4">
                <currentMethodData.icon className={`w-10 h-10 md:w-12 md:h-12 ${currentMethodData.color === 'blue' ? 'text-blue-600 dark:text-blue-400' :
                  currentMethodData.color === 'green' ? 'text-green-600 dark:text-green-400' :
                    'text-purple-600 dark:text-purple-400'} mr-0 md:mr-4 mb-2 md:mb-0`} />
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white">
                  {currentMethodData.title}
                </h1>
              </div>
              <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 max-w-4xl mx-auto px-4">
                {currentMethodData.description}
              </p>
            </div>

            {/* Video Referensi Section */}
            <section className="mb-12 md:mb-16">
              <GlassCard className="p-4 sm:p-6 md:p-8">
                <h2 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-4 md:mb-6">
                  Video Referensi
                </h2>
                <div className="flex flex-wrap justify-center gap-4 md:gap-8">
                  {currentMethodData.videoReferences && currentMethodData.videoReferences.map((src, idx) => (
                    <div key={idx} className="w-full lg:w-4/5">
                      <div className="aspect-w-16 aspect-h-9">
                        <iframe
                          src={src}
                          title={`YouTube video referensi ${idx + 1}`}
                          frameBorder="0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          allowFullScreen
                          className="w-full h-64 sm:h-80 md:h-96 lg:h-[500px] rounded-lg md:rounded-xl shadow-lg md:shadow-2xl"
                        ></iframe>
                      </div>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </section>

            {/* Requirements Section */}
            <section className="mb-12 md:mb-16">
              <GlassCard className="p-4 sm:p-6 md:p-8">
                <h2 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-4 md:mb-6">
                  Kebutuhan Perangkat & Software
                </h2>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-8">
                  {/* Hardware Requirements */}
                  <div>
                    <h3 className="text-base md:text-lg font-semibold text-gray-900 dark:text-white mb-3 md:mb-4 flex items-center">
                      <WrenchScrewdriverIcon className="w-4 h-4 md:w-5 md:h-5 mr-2 text-blue-600 dark:text-blue-400" />
                      Perangkat Keras
                    </h3>
                    <div className="space-y-2 md:space-y-3">
                      {currentMethodData.requirements.hardware.map((item, index) => (
                        <div key={index} className="p-3 md:p-4 rounded-lg bg-white/10 dark:bg-black/10">
                          <div className="font-semibold text-gray-900 dark:text-white text-sm md:text-base">{item.name}</div>
                          <div className="text-xs md:text-sm text-gray-600 dark:text-gray-400 mb-1">{item.purpose}</div>
                          <div className="text-xs text-gray-500 dark:text-gray-500">{item.specs}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Software Requirements */}
                  <div>
                    <h3 className="text-base md:text-lg font-semibold text-gray-900 dark:text-white mb-3 md:mb-4 flex items-center">
                      <ComputerDesktopIcon className="w-4 h-4 md:w-5 md:h-5 mr-2 text-purple-600 dark:text-purple-400" />
                      Perangkat Lunak
                    </h3>
                    <div className="space-y-2 md:space-y-3">
                      {currentMethodData.requirements.software.map((item, index) => (
                        <div key={index} className="p-3 md:p-4 rounded-lg bg-white/10 dark:bg-black/10">
                          <div className="flex justify-between items-start">
                            <div className="font-semibold text-gray-900 dark:text-white text-sm md:text-base">{item.name}</div>
                            <span className="text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 px-2 py-1 rounded">
                              {item.version}
                            </span>
                          </div>
                          <div className="text-xs md:text-sm text-gray-600 dark:text-gray-400">{item.purpose}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </GlassCard>
            </section>

            {/* Techniques Section */}
            <section className="mb-12 md:mb-16">
              <div className="space-y-8 md:space-y-12">
                {currentMethodData.techniques.map((technique, techniqueIndex) => (
                  <motion.div
                    key={techniqueIndex}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: techniqueIndex * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <GlassCard className="p-4 sm:p-6 md:p-8">
                      <div className="mb-6 md:mb-8">
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-3 md:mb-4">
                          {technique.name}
                        </h2>
                        <p className="text-base md:text-lg text-gray-700 dark:text-gray-300">
                          {technique.description}
                        </p>
                      </div>

                      {/* Procedure Steps */}
                      <div className="mb-8 md:mb-12">
                        <h3 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white mb-4 md:mb-6">
                          Prosedur Langkah-demi-Langkah
                        </h3>

                        <div className="space-y-4 md:space-y-6">
                          {technique.procedure.map((step, stepIndex) => (
                            <div key={stepIndex} className="flex items-start">
                              <div className={`flex-shrink-0 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center font-bold text-lg mr-4 md:mr-6 rounded-full 
                                ${currentMethodData.color === 'blue' ? 'bg-gradient-to-r from-blue-500 to-blue-600' :
                                  currentMethodData.color === 'green' ? 'bg-gradient-to-r from-green-500 to-green-600' :
                                    'bg-gradient-to-r from-purple-500 to-purple-600'} text-white`}>
                                {step.step}
                              </div>
                              <div className="flex-1">
                                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-1 md:mb-2">
                                  <h4 className="text-base md:text-lg font-semibold text-gray-900 dark:text-white">
                                    {step.title}
                                  </h4>
                                  <div className="flex items-center text-xs md:text-sm text-gray-500 dark:text-gray-400">
                                    <ClockIcon className="w-3 h-3 md:w-4 md:h-4 mr-1" />
                                    {step.duration}
                                  </div>
                                </div>
                                <p className="text-sm md:text-base text-gray-700 dark:text-gray-300 mb-2 md:mb-3">
                                  {step.details}
                                </p>
                                <div className="flex flex-wrap gap-1 md:gap-2">
                                  {step.tools.map((tool, toolIndex) => (
                                    <span
                                      key={toolIndex}
                                      className={`px-2 py-1 text-xs rounded-full ${currentMethodData.color === 'blue' ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400' :
                                        currentMethodData.color === 'green' ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400' :
                                          'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400'}`}
                                    >
                                      {tool}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Performance Metrics */}
                      <div className="mb-8 md:mb-12">
                        <h3 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white mb-4 md:mb-6 flex items-center">
                          <ChartBarIcon className="w-5 h-5 md:w-6 md:h-6 mr-2" />
                          Evaluasi Performa
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
                          <div>
                            <MetricBar
                              label="Akurasi Geometri"
                              value={technique.metrics.geometricAccuracy.value}
                              description={technique.metrics.geometricAccuracy.description}
                              color={currentMethodData.color}
                            />
                            <MetricBar
                              label="Kelengkapan Permukaan"
                              value={technique.metrics.surfaceCompleteness.value}
                              description={technique.metrics.surfaceCompleteness.description}
                              color={currentMethodData.color}
                            />
                          </div>
                          <div>
                            <MetricBar
                              label="Efisiensi Pemrosesan"
                              value={technique.metrics.processingEfficiency.value}
                              description={technique.metrics.processingEfficiency.description}
                              color={currentMethodData.color}
                            />
                            <MetricBar
                              label="Tingkat Noise"
                              value={100 - technique.metrics.noiseLevel.value}
                              description={technique.metrics.noiseLevel.description}
                              color={currentMethodData.color}
                            />
                          </div>
                        </div>
                      </div>

                      {/* Output Specifications */}
                      <div className="mb-8 md:mb-12">
                        <h3 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white mb-4 md:mb-6">
                          Spesifikasi Output
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                          <div className="space-y-3 md:space-y-4">
                            <div>
                              <span className="font-semibold text-gray-900 dark:text-white">Format File:</span>
                              <div className="flex flex-wrap gap-1 md:gap-2 mt-1 md:mt-2">
                                {technique.outputSpecs.formats.map((format, index) => (
                                  <span key={index} className="px-2 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-xs rounded">
                                    {format}
                                  </span>
                                ))}
                              </div>
                            </div>
                            <div>
                              <span className="font-semibold text-gray-900 dark:text-white">Resolusi: </span>
                              <span className="text-sm md:text-base text-gray-700 dark:text-gray-300">{technique.outputSpecs.resolution}</span>
                            </div>
                          </div>
                          <div className="space-y-3 md:space-y-4">
                            <div>
                              <span className="font-semibold text-gray-900 dark:text-white">Ukuran File: </span>
                              <span className="text-sm md:text-base text-gray-700 dark:text-gray-300">{technique.outputSpecs.fileSize}</span>
                            </div>
                            <div>
                              <span className="font-semibold text-gray-900 dark:text-white">Waktu Pemrosesan: </span>
                              <span className="text-sm md:text-base text-gray-700 dark:text-gray-300">{technique.outputSpecs.processingTime}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Quality Notes */}
                      <div>
                        <h3 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white mb-3 md:mb-4">
                          Catatan Kualitas
                        </h3>
                        <ul className="space-y-1 md:space-y-2">
                          {technique.qualityNotes.map((note, index) => (
                            <li key={index} className="flex items-start">
                              <CheckCircleIcon className={`w-4 h-4 md:w-5 md:h-5 ${currentMethodData.color === 'blue' ? 'text-blue-500' :
                                currentMethodData.color === 'green' ? 'text-green-500' :
                                  'text-purple-500'} mr-2 md:mr-3 mt-0.5 flex-shrink-0`} />
                              <span className="text-sm md:text-base text-gray-700 dark:text-gray-300">{note}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </GlassCard>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* Calculation Methods */}
            <section className="mb-12 md:mb-16">
              <GlassCard className="p-4 sm:p-6 md:p-8">
                <h2 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-4 md:mb-6">
                  Metodologi Perhitungan Evaluasi
                </h2>

                <div className="space-y-4 md:space-y-6">
                  {Object.entries(currentMethodData.calculationMethods).map(([key, method]) => (
                    <div key={key} className="p-3 md:p-4 rounded-lg bg-white/10 dark:bg-black/10">
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-1 md:mb-2 capitalize text-sm md:text-base">
                        {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                      </h3>
                      <p className="text-xs md:text-sm text-gray-700 dark:text-gray-300">{method}</p>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </section>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Between Methods */}
        <div className="flex flex-col sm:flex-row justify-between items-center mt-8 md:mt-16 gap-4">
          <motion.button
            onClick={() => navigateMethod('prev')}
            disabled={currentMethodIndex === 0}
            whileHover={{ scale: currentMethodIndex === 0 ? 1 : 1.05 }}
            whileTap={{ scale: currentMethodIndex === 0 ? 1 : 0.95 }}
            className={`flex items-center px-4 py-2 sm:px-6 sm:py-3 rounded-lg sm:rounded-xl font-semibold transition-all duration-300 w-full sm:w-auto justify-center ${currentMethodIndex === 0
              ? 'bg-gray-300 dark:bg-gray-700 text-gray-500 cursor-not-allowed'
              : 'bg-gradient-to-r from-gray-600 to-gray-700 text-white hover:from-gray-700 hover:to-gray-800 shadow-lg hover:shadow-xl'
              }`}
          >
            <ArrowLeftIcon className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
            {currentMethodIndex > 0 ? methods[currentMethodIndex - 1].title : 'Sebelumnya'}
          </motion.button>

          <div className="text-center order-first sm:order-none mb-2 sm:mb-0">
            <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
              {currentMethodIndex + 1} dari {methods.length}
            </div>
            <div className="font-semibold text-gray-900 dark:text-white text-sm sm:text-base">
              {methods[currentMethodIndex].title}
            </div>
          </div>

          <motion.button
            onClick={() => navigateMethod('next')}
            disabled={currentMethodIndex === methods.length - 1}
            whileHover={{ scale: currentMethodIndex === methods.length - 1 ? 1 : 1.05 }}
            whileTap={{ scale: currentMethodIndex === methods.length - 1 ? 1 : 0.95 }}
            className={`flex items-center px-4 py-2 sm:px-6 sm:py-3 rounded-lg sm:rounded-xl font-semibold transition-all duration-300 w-full sm:w-auto justify-center ${currentMethodIndex === methods.length - 1
              ? 'bg-gray-300 dark:bg-gray-700 text-gray-500 cursor-not-allowed'
              : 'bg-gradient-to-r from-gray-600 to-gray-700 text-white hover:from-gray-700 hover:to-gray-800 shadow-lg hover:shadow-xl'
              }`}
          >
            {currentMethodIndex < methods.length - 1 ? methods[currentMethodIndex + 1].title : 'Selanjutnya'}
            <ArrowRightIcon className="w-4 h-4 sm:w-5 sm:h-5 ml-2" />
          </motion.button>
        </div>
      </div>
    </div>
  );
};

export default DocumentationPage;