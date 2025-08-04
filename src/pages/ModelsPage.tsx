import React from 'react';
import {
  CameraIcon,
  WrenchScrewdriverIcon,
  ComputerDesktopIcon,
  ArrowTopRightOnSquareIcon
} from '@heroicons/react/24/outline';
import GlassCard from '../components/GlassCard';
import { motion } from 'framer-motion';

const ModelsPage: React.FC = () => {
  const cards = [
    {
      id: 'photogrammetry',
      title: 'Fotogrametri',
      description: 'Model dari teknik fotogrametri dengan berbagai sudut pengambilan',
      icon: CameraIcon,
      color: 'blue',
      imagePath: '/img/topeng.jpg',
      externalUrl: 'https://fotogrametri.netlify.app'
    },
    {
      id: 'scanner',
      title: '3D Scanner',
      description: 'Model hasil pemindaian menggunakan teknologi 3D scanner',
      icon: WrenchScrewdriverIcon,
      color: 'green',
      imagePath: '/img/candi.jpg',
      externalUrl: 'https://scanner3d.netlify.app'
    },
    {
      id: 'engineering',
      title: 'Rekayasa 3D',
      description: 'Model dibuat secara manual menggunakan software 3D modeling',
      icon: ComputerDesktopIcon,
      color: 'purple',
      imagePath: '/img/jamgadang.jpg',
      externalUrl: 'https://rekayasa3d.netlify.app'
    }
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
            Koleksi Model 3D
          </h1>
          <p className="text-xl text-gray-700 dark:text-gray-300 max-w-4xl mx-auto">
            Jelajahi koleksi model 3D interaktif hasil dari tiga metodologi utama
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <GlassCard className="h-full flex flex-col">
                {/* Card Image */}
                <div className="h-48 overflow-hidden">
                  <img
                    src={card.imagePath}
                    alt={card.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Card Content */}
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center mb-4">
                    <div className={`w-10 h-10 rounded-full bg-${card.color}-100 dark:bg-${card.color}-900/30 flex items-center justify-center mr-3`}>
                      <card.icon className={`w-5 h-5 text-${card.color}-600 dark:text-${card.color}-400`} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                      {card.title}
                    </h3>
                  </div>

                  <p className="text-gray-600 dark:text-gray-400 mb-6 flex-1">
                    {card.description}
                  </p>

                  {/* Action Button */}
                  <a
                    href={card.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`mt-auto px-4 py-3 bg-gradient-to-r from-${card.color}-500 to-${card.color}-600 text-white rounded-lg font-semibold hover:from-${card.color}-600 hover:to-${card.color}-700 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center`}
                  >
                    <span>Lihat Detail Model 3D</span>
                    <ArrowTopRightOnSquareIcon className="w-4 h-4 ml-2" />
                  </a>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ModelsPage;