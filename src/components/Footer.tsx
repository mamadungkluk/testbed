import React from 'react';
import { Link } from 'react-router-dom';
import {
  CubeIcon,
  EnvelopeIcon,
  MapPinIcon,
  PhoneIcon,
  AcademicCapIcon
} from '@heroicons/react/24/outline';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const navigation = {
    platform: [
      { name: 'Home', href: '/' },
      { name: 'Model 3D', href: '/models' },
      { name: 'Survey', href: '/survey' },
      { name: 'Aktivitas', href: '/activities' }
    ],
    resources: [
      { name: 'Dokumentasi', href: '/documentation' },
      { name: 'Tim Peneliti', href: '/researchers' },
      { name: 'Publikasi', href: '/documentation' },
      { name: 'Tutorial', href: '/documentation' }
    ],
    support: [
      { name: 'FAQ', href: '#' },
      { name: 'Bantuan Teknis', href: '#' },
      { name: 'Kontak', href: '/researchers' },
      { name: 'Feedback', href: '/survey' }
    ]
  };

  const socialLinks = [
    {
      name: 'LinkedIn',
      href: 'http://linkedin.com/in/trihandaruarifpriambodho',
      icon: (props: any) => (
        <svg {...props} fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      )
    },
    {
      name: 'Instagram',
      href: 'https://instagram.com/handaruarifp_',
      icon: (props: any) => (
        <svg {...props} fill="currentColor" viewBox="0 0 24 24">
          <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.987 11.987s11.987-5.367 11.987-11.987C24.014 5.367 18.647.001 12.017.001zM8.449 18.146c-1.387 0-2.511-1.123-2.511-2.511s1.124-2.511 2.511-2.511 2.511 1.123 2.511 2.511-1.124 2.511-2.511 2.511zm7.518 0c-1.387 0-2.511-1.123-2.511-2.511s1.124-2.511 2.511-2.511 2.511 1.123 2.511 2.511-1.124 2.511-2.511 2.511z" />
        </svg>
      )
    },
    {
      name: 'Email',
      href: 'mailto:ariftrihandaru@gmail.com',
      icon: EnvelopeIcon
    }
  ];

  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-indigo-900 text-white">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20" />
        <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Link to="/" className="flex items-center mb-6">
                  <CubeIcon className="w-8 h-8 text-blue-400 mr-3" />
                  <span className="text-2xl font-bold">3D Platform</span>
                </Link>

                <p className="text-gray-300 mb-6 leading-relaxed">
                  Platform dokumentasi dan observasi model 3D untuk penelitian akademik dengan
                  teknologi interaktif terdepan dan metodologi yang komprehensif.
                </p>

                <div className="flex items-center mb-4">
                  <AcademicCapIcon className="w-5 h-5 text-blue-400 mr-3" />
                  <span className="text-gray-300 text-sm">Universitas Ahmad Dahlan</span>
                </div>

                <div className="flex items-center mb-6">
                  <MapPinIcon className="w-5 h-5 text-blue-400 mr-3" />
                  <span className="text-gray-300 text-sm">Yogyakarta, Indonesia</span>
                </div>

                <div className="flex space-x-4">
                  {socialLinks.map((social) => (
                    <motion.a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1, y: -2 }}
                      className="w-10 h-10 bg-gray-700/50 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-all duration-300"
                    >
                      <social.icon className="w-5 h-5" />
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            </div>

            <div className="lg:col-span-3">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  viewport={{ once: true }}
                >
                  <h3 className="text-lg font-semibold mb-6 text-blue-400">Platform</h3>
                  <ul className="space-y-3">
                    {navigation.platform.map((item) => (
                      <li key={item.name}>
                        <Link to={item.href} className="text-gray-300 hover:text-white transition-colors duration-300 text-sm">
                          {item.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  <h3 className="text-lg font-semibold mb-6 text-blue-400">Sumber Daya</h3>
                  <ul className="space-y-3">
                    {navigation.resources.map((item) => (
                      <li key={item.name}>
                        <Link to={item.href} className="text-gray-300 hover:text-white transition-colors duration-300 text-sm">
                          {item.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  viewport={{ once: true }}
                >
                  <h3 className="text-lg font-semibold mb-6 text-blue-400">Dukungan</h3>
                  <ul className="space-y-3">
                    {navigation.support.map((item) => (
                      <li key={item.name}>
                        <Link to={item.href} className="text-gray-300 hover:text-white transition-colors duration-300 text-sm">
                          {item.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="text-gray-400 text-sm mb-4 md:mb-0"
              >
                © {currentYear} Platform Testbed 3D.
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
