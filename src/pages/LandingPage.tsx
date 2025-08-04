import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  CubeIcon, 
  DocumentTextIcon, 
  ClipboardDocumentListIcon,
  UserGroupIcon,
  ChartBarIcon,
  BeakerIcon 
} from '@heroicons/react/24/outline';
import GlassCard from '../components/GlassCard';
import { motion } from 'framer-motion';

const LandingPage: React.FC = () => {
  useEffect(() => {
    // Initialize AOS
    if (typeof window !== 'undefined' && (window as any).AOS) {
      (window as any).AOS.init({
        duration: 1000,
        easing: 'ease-in-out',
        once: true,
      });
    }
  }, []);

  const features = [
    {
      icon: CubeIcon,
      title: 'Model 3D Interaktif',
      description: 'Jelajahi model 3D dengan teknologi X3DOM yang memungkinkan rotasi, zoom, dan pan secara real-time',
      link: '/models',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      icon: ClipboardDocumentListIcon,
      title: 'Survey Penilaian',
      description: 'Berikan penilaian dan feedback terhadap kualitas model 3D melalui form survey yang komprehensif',
      link: '/survey',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      icon: DocumentTextIcon,
      title: 'Dokumentasi Lengkap',
      description: 'Akses dokumentasi teknis, prosedur akuisisi, dan metodologi penelitian yang detail',
      link: '/documentation',
      gradient: 'from-green-500 to-emerald-500'
    },
    {
      icon: BeakerIcon,
      title: 'Aktivitas Penelitian',
      description: 'Pantau progress dan detail aktivitas penelitian dari berbagai metode akuisisi 3D',
      link: '/activities',
      gradient: 'from-orange-500 to-red-500'
    },
    {
      icon: UserGroupIcon,
      title: 'Tim Peneliti',
      description: 'Berkenalan dengan tim peneliti dan akademisi yang terlibat dalam proyek ini',
      link: '/researchers',
      gradient: 'from-indigo-500 to-purple-500'
    },
    {
      icon: ChartBarIcon,
      title: 'Analisis Data',
      description: 'Lihat hasil analisis dan statistik dari berbagai metode pemodelan 3D yang digunakan',
      link: '/documentation',
      gradient: 'from-teal-500 to-blue-500'
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-purple-600/20 to-indigo-600/20" />
        
        {/* Floating Shapes */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div 
            animate={{ 
              x: [0, 100, 0],
              y: [0, -100, 0],
              rotate: [0, 180, 360]
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute top-20 left-20 w-32 h-32 bg-blue-500/10 rounded-full blur-xl"
          />
          <motion.div 
            animate={{ 
              x: [0, -100, 0],
              y: [0, 100, 0],
              rotate: [360, 180, 0]
            }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-20 right-20 w-48 h-48 bg-purple-500/10 rounded-full blur-xl"
          />
          <motion.div 
            animate={{ 
              x: [0, 50, 0],
              y: [0, -50, 0],
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/2 left-1/2 w-24 h-24 bg-indigo-500/10 rounded-full blur-lg"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-gray-900 dark:text-white">
              Platform
              <span className="block bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                Testbed 3D
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed">
              Dokumentasi dan observasi model 3D untuk penelitian akademik dengan teknologi 
              interaktif terdepan dan metodologi yang komprehensif
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  to="/models"
                  className="inline-flex items-center px-8 py-4 text-lg font-semibold rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  <CubeIcon className="w-6 h-6 mr-2" />
                  Jelajahi Model 3D
                </Link>
              </motion.div>
              
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  to="/activities"
                  className="inline-flex items-center px-8 py-4 text-lg font-semibold rounded-2xl backdrop-blur-md bg-white/20 dark:bg-black/20 text-gray-900 dark:text-white border border-white/30 dark:border-gray-600/30 hover:bg-white/30 dark:hover:bg-black/30 transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  <BeakerIcon className="w-6 h-6 mr-2" />
                  Lihat Aktivitas
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900 dark:text-white">
              Fitur Unggulan
            </h2>
            <p className="text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
              Eksplorasi lengkap platform dokumentasi 3D dengan berbagai tools dan metodologi penelitian
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Link to={feature.link}>
                  <GlassCard className="p-8 h-full group">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${feature.gradient} p-4 mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      <feature.icon className="w-8 h-8 text-white" />
                    </div>
                    
                    <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
                      {feature.title}
                    </h3>
                    
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                      {feature.description}
                    </p>
                    
                    <div className="mt-6 inline-flex items-center text-blue-600 dark:text-blue-400 font-semibold group-hover:translate-x-2 transition-transform duration-300">
                      Pelajari Lebih Lanjut →
                    </div>
                  </GlassCard>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      {/* <section className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-indigo-600/10" />
        
        <div className="relative z-10 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900 dark:text-white">
              Data Platform
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { number: '50+', label: 'Model 3D Tersedia' },
              { number: '3', label: 'Metode Akuisisi' },
              { number: '5', label: 'Peneliti Aktif' },
              { number: '100+', label: 'Survey Responden' }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <GlassCard className="p-8 text-center">
                  <div className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    {stat.number}
                  </div>
                  <div className="text-lg font-semibold text-gray-700 dark:text-gray-300">
                    {stat.label}
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section> */}

      {/* CTA Section */}
      {/* <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <GlassCard className="p-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900 dark:text-white">
                Siap Mulai Eksplorasi?
              </h2>
              <p className="text-xl text-gray-700 dark:text-gray-300 mb-8">
                Bergabunglah dengan komunitas peneliti dan mulai menjelajahi dunia pemodelan 3D
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link
                    to="/survey"
                    className="inline-flex items-center px-8 py-4 text-lg font-semibold rounded-2xl bg-gradient-to-r from-green-600 to-blue-600 text-white hover:from-green-700 hover:to-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl"
                  >
                    Isi Survey
                  </Link>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link
                    to="/researchers"
                    className="inline-flex items-center px-8 py-4 text-lg font-semibold rounded-2xl backdrop-blur-md bg-white/20 dark:bg-black/20 text-gray-900 dark:text-white border border-white/30 dark:border-gray-600/30 hover:bg-white/30 dark:hover:bg-black/30 transition-all duration-300 shadow-lg hover:shadow-xl"
                  >
                    Kontak Tim
                  </Link>
                </motion.div>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </section> */}
    </div>
  );
};

export default LandingPage;