import React from 'react';
import {
  UserGroupIcon,
  EnvelopeIcon,
  AcademicCapIcon,
  BuildingOfficeIcon
} from '@heroicons/react/24/outline';
import GlassCard from '../components/GlassCard';
import { motion } from 'framer-motion';

const ResearchersPage: React.FC = () => {
  const researchers = [
    {
      id: 1,
      name: 'Tri Handaru Arif',
      program: 'S1 Sistem Informasi',
      university: 'Universitas Ahmad Dahlan',
      batch: 'Angkatan 2021',
      photo: '/img/handaru.jpg',
      interests: ['3D Modelling', 'UI/UX Design'],
      contact: {
        email: 'ariftrihandaru@gmail.com',
        linkedin: 'http://linkedin.com/in/trihandaruarifpriambodho',
        instagram: 'https://instagram.com/handaruarifp_'
      },
      achievements: [
        'Mahasiswa aktif Sistem Informasi UAD',
        'Tim pengembang platform dokumentasi 3D'
      ]
    },
    {
      id: 2,
      name: 'M Ali Mahsun',
      program: 'S1 Sistem Informasi',
      university: 'Universitas Ahmad Dahlan',
      batch: 'Angkatan 2021',
      photo: '/img/alimahsun.jpg',
      interests: ['3D Modelling', 'UI/UX Design'],
      contact: {
        email: 'alimahsun213@gmail.com',
        linkedin: 'https://www.linkedin.com/in/m-ali-mahsun',
        instagram: 'https://instagram.com/alimahhsun'
      },
      achievements: [
        'Mahasiswa aktif Sistem Informasi UAD',
        'Tim pengembang platform dokumentasi 3D'
      ]
    },
    {
      id: 3,
      name: 'Muslim Safiq',
      program: 'S1 Sistem Informasi',
      university: 'Universitas Ahmad Dahlan',
      batch: 'Angkatan 2021',
      photo: '/img/muslim.jpg',
      interests: ['3D Modelling', 'UI/UX Design'],
      contact: {
        email: 'rastafa378@gmail.com',
        linkedin: 'https://www.linkedin.com/in/muslim-safiq-2b2859260gjss',
        instagram: 'https://instagram.com/muslimsafiq'
      },
      achievements: [
        'Mahasiswa aktif Sistem Informasi UAD',
        'Tim pengembang platform dokumentasi 3D'
      ]
    }
  ];

  const socialIcons = {
    email: EnvelopeIcon,
    linkedin: (props: any) => (
      <svg {...props} fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
    instagram: (props: any) => (
      <svg {...props} fill="currentColor" viewBox="0 0 24 24">
        <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.987 11.987s11.987-5.367 11.987-11.987C24.014 5.367 18.647.001 12.017.001zM8.449 18.146c-1.387 0-2.511-1.123-2.511-2.511s1.124-2.511 2.511-2.511 2.511 1.123 2.511 2.511-1.124 2.511-2.511 2.511zm7.518 0c-1.387 0-2.511-1.123-2.511-2.511s1.124-2.511 2.511-2.511 2.511 1.123 2.511 2.511-1.124 2.511-2.511 2.511z" />
      </svg>
    )
  };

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
            Tim Peneliti
          </h1>
          <p className="text-xl text-gray-700 dark:text-gray-300 max-w-4xl mx-auto">
            Berkenalan dengan tim mahasiswa multidisiplin yang memiliki minat dan pengalaman dalam bidang 3D modeling, dan instrumentasi teknik melalui berbagai proyek dan kegiatan penelitian.
          </p>
        </motion.div>

        {/* Researchers Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 mb-16">
          {researchers.map((researcher, index) => (
            <motion.div
              key={researcher.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              <GlassCard className="h-full overflow-hidden">
                {/* Profile Header */}
                <div className="relative p-8 pb-6">
                  {/* Background Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-indigo-500/10" />

                  <div className="relative z-10 text-center">
                    <motion.img
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.3 }}
                      src={researcher.photo}
                      alt={researcher.name}
                      className="w-32 h-32 rounded-full mx-auto mb-6 object-cover ring-4 ring-white/20 dark:ring-gray-700/30 shadow-lg"
                    />

                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                      {researcher.name}
                    </h2>

                    <div className="flex items-center justify-center mb-2">
                      <AcademicCapIcon className="w-5 h-5 text-blue-600 dark:text-blue-400 mr-2" />
                      <span className="text-blue-600 dark:text-blue-400 font-semibold">
                        {researcher.program}
                      </span>
                    </div>

                    <div className="flex items-center justify-center mb-1">
                      <BuildingOfficeIcon className="w-4 h-4 text-gray-500 dark:text-gray-400 mr-2" />
                      <span className="text-gray-600 dark:text-gray-400 text-sm">
                        {researcher.university}
                      </span>
                    </div>

                    <div className="text-gray-500 dark:text-gray-500 text-sm">
                      {researcher.batch}
                    </div>
                  </div>
                </div>

                {/* Profile Content */}
                <div className="px-8 pb-8">
                  {/* Research Interests */}
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mt-3 mb-3">
                      Bidang Minat
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {researcher.interests.map((interest, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-medium rounded-full"
                        >
                          {interest}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Achievements */}
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                      Pencapaian
                    </h3>
                    <ul className="space-y-2">
                      {researcher.achievements.map((achievement, idx) => (
                        <li key={idx} className="flex items-start">
                          <div className="w-2 h-2 bg-green-500 rounded-full mr-3 mt-2 flex-shrink-0" />
                          <span className="text-gray-700 dark:text-gray-300 text-sm">
                            {achievement}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Contact */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                      Kontak
                    </h3>
                    <div className="space-y-3">
                      {/* Email */}
                      <motion.a
                        href={`mailto:${researcher.contact.email}`}
                        whileHover={{ scale: 1.02 }}
                        className="flex items-center p-3 rounded-xl bg-white/20 dark:bg-black/20 hover:bg-white/30 dark:hover:bg-black/30 transition-all duration-300 group"
                      >
                        <EnvelopeIcon className="w-5 h-5 text-gray-600 dark:text-gray-400 mr-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" />
                        <span className="text-gray-700 dark:text-gray-300 text-sm font-medium group-hover:text-gray-900 dark:group-hover:text-white transition-colors">
                          {researcher.contact.email}
                        </span>
                      </motion.a>

                      {/* Social Media */}
                      <div className="flex space-x-3">
                        <motion.a
                          href={researcher.contact.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.1, y: -2 }}
                          className="flex-1 flex items-center justify-center p-3 rounded-xl bg-blue-100 dark:bg-blue-900/30 hover:bg-blue-200 dark:hover:bg-blue-800/40 transition-all duration-300"
                        >
                          <socialIcons.linkedin className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                        </motion.a>

                        <motion.a
                          href={researcher.contact.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.1, y: -2 }}
                          className="flex-1 flex items-center justify-center p-3 rounded-xl bg-pink-100 dark:bg-pink-900/30 hover:bg-pink-200 dark:hover:bg-pink-800/40 transition-all duration-300"
                        >
                          <socialIcons.instagram className="w-5 h-5 text-pink-600 dark:text-pink-400" />
                        </motion.a>
                      </div>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* Team Statistics */}
        {/* <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16">
          <GlassCard className="p-8">
            <h2 className="text-2xl font-bold text-center mb-8 text-gray-900 dark:text-white">
              Statistik Tim
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                  3
                </div>
                <div className="text-gray-600 dark:text-gray-400">Anggota Tim</div>
              </div>

              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-2">
                  15+
                </div>
                <div className="text-gray-600 dark:text-gray-400">Tahun Pengalaman</div>
              </div>

              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">
                  25+
                </div>
                <div className="text-gray-600 dark:text-gray-400">Publikasi</div>
              </div>

              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600 dark:text-orange-400 mb-2">
                  50+
                </div>
                <div className="text-gray-600 dark:text-gray-400">Model 3D Created</div>
              </div>
            </div>
          </GlassCard>
        </motion.div> */}

        {/* Collaboration Section */}
        {/* <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <GlassCard className="p-8 bg-gradient-to-r from-blue-500/10 to-purple-500/10">
            <div className="text-center">
              <UserGroupIcon className="w-16 h-16 text-blue-600 dark:text-blue-400 mx-auto mb-6" />
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                Tertarik Berkolaborasi?
              </h2>
              <p className="text-xl text-gray-700 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
                Tim kami terbuka untuk kolaborasi penelitian, konsultasi teknis, dan pengembangan
                proyek di bidang computer vision dan 3D modeling. Jangan ragu untuk menghubungi kami!
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl"
                  onClick={() => window.location.href = 'mailto:ahmad.pratama@itb.ac.id'}
                >
                  <EnvelopeIcon className="w-5 h-5 inline mr-2" />
                  Hubungi Tim
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 backdrop-blur-md bg-white/20 dark:bg-black/20 text-gray-900 dark:text-white rounded-2xl font-semibold border border-white/30 dark:border-gray-600/30 hover:bg-white/30 dark:hover:bg-black/30 transition-all duration-300 shadow-lg hover:shadow-xl"
                  onClick={() => window.location.href = '/documentation'}
                >
                  Lihat Publikasi
                </motion.button>
              </div>
            </div>
          </GlassCard>
        </motion.div> */}
      </div>
    </div>
  );
};

export default ResearchersPage;