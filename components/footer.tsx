'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { 
  PhoneIcon, 
  EnvelopeIcon, 
  MapPinIcon,
  GlobeAltIcon,
  SparklesIcon,
  HeartIcon
} from '@heroicons/react/24/outline';
import { 
  FaFacebook, 
  FaInstagram,
} from 'react-icons/fa';

const footerLinks = {
  destinations: [
    { name: 'Istanbul', href: '/putovanja' },
    { name: 'Pariz', href: '/putovanja' },
    { name: 'Dubrovnik', href: '/putovanja' },
    { name: 'Sve destinacije', href: '/sve-destinacije' },
  ],
  services: [
    { name: 'Višednevna Putovanja', href: '/putovanja' },
    { name: 'Jednodnevni Izleti', href: '/putovanja' },
    { name: 'Dan državnosti', href: '/putovanja' },
    { name: 'Ekskurzije', href: '/ekskurzije' },
  ],
  company: [
    { name: 'Početna', href: '/' },
    { name: 'Putovanja', href: '/putovanja' },
    { name: 'Kontakt', href: '/kontakt' },
    { name: 'Blog', href: '/blog' },
  ],
};

export function Footer() {
  return (
    <footer className="text-white relative overflow-hidden" style={{ background: 'linear-gradient(180deg, #2d2420 0%, #1a1209 100%)' }}>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="relative z-10">
        {/* Main Footer Content */}
        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* Company Info - Left */}
            <motion.div 
              className="lg:col-span-1 space-y-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="space-y-4">
                <div>
                  <h3 className="text-2xl font-bold bg-gradient-to-r from-orange-300 to-amber-300 bg-clip-text text-transparent font-serif">
                    Demo Travel
                  </h3>
                  <div className="text-orange-300 text-sm font-medium mt-1">Turistička agencija</div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 text-gray-300">
                    <MapPinIcon className="w-5 h-5 text-orange-300" />
                    <span className="font-medium">Bosna i Hercegovina</span>
                  </div>
                  <div className="flex items-center space-x-3 text-gray-300">
                    <PhoneIcon className="w-5 h-5 text-orange-300" />
                    <span className="font-medium">+387 61 234 567</span>
                  </div>
                  <div className="flex items-center space-x-3 text-gray-300">
                    <EnvelopeIcon className="w-5 h-5 text-orange-300" />
                    <span className="font-medium">info@demotravel.ba</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Navigation Links - Center */}
            <motion.div 
              className="space-y-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h4 className="text-lg font-bold text-white">
                Navigacija
              </h4>
              <ul className="space-y-3">
                {footerLinks.company.map((link) => (
                  <li key={link.name}>
                    <Link 
                      href={link.href} 
                      className="text-gray-300 hover:text-orange-300 transition-colors duration-200 hover:translate-x-1 inline-block"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Destinations */}
            <motion.div 
              className="space-y-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h4 className="text-lg font-bold text-white">
                Destinacije
              </h4>
              <ul className="space-y-3">
                {footerLinks.destinations.map((link) => (
                  <li key={link.name}>
                    <Link 
                      href={link.href} 
                      className="text-gray-300 hover:text-orange-300 transition-colors duration-200 hover:translate-x-1 inline-block"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Social & Partners - Right */}
            <motion.div 
              className="space-y-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <h4 className="text-lg font-bold text-white">
                Pratite nas
              </h4>
              
              {/* Social Links */}
              <div className="flex space-x-3">
                {[
                  { 
                    name: 'Viber', 
                    href: 'viber://chat?number=1234567890', 
                    isSvg: true,
                    color: 'bg-purple-600 hover:bg-purple-700 text-white' 
                  },
                  { 
                    name: 'Facebook', 
                    href: 'https://www.facebook.com/', 
                    icon: FaFacebook,
                    color: 'bg-blue-600 hover:bg-blue-700 text-white' 
                  },
                  { 
                    name: 'Instagram', 
                    href: 'https://www.instagram.com/', 
                    icon: FaInstagram,
                    color: 'bg-pink-600 hover:bg-pink-700 text-white' 
                  }
                ].map((social) => (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    className={`${social.color} p-3 rounded-xl transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-xl inline-flex items-center justify-center`}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    target={social.name === 'Viber' ? undefined : '_blank'}
                    rel={social.name === 'Viber' ? undefined : 'noopener noreferrer'}
                  >
                    <span className="sr-only">{social.name}</span>
                    {'isSvg' in social && social.isSvg ? (
                      <Image src="/viber.svg" alt="" width={20} height={20} className="w-5 h-5" />
                    ) : 'icon' in social && social.icon ? (
                      <social.icon className="w-5 h-5" />
                    ) : null}
                  </motion.a>
                ))}
              </div>

              {/* Google Maps Link */}
              <div className="pt-4">
                <a 
                  href="https://maps.google.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-gray-300 hover:text-orange-300 transition-colors duration-200"
                >
                  <MapPinIcon className="w-4 h-4 mr-2" />
                  Lokacija na mapi
                </a>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10">
          <div className="container mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0 text-center md:text-left">
              <motion.div 
                className="text-gray-400 text-sm"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                © 2026 Demo Travel. Sva prava zadržana.
              </motion.div>
              
              <motion.div 
                className="flex items-center space-x-6 text-sm text-gray-400"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
              >
                <Button 
                  asChild
                  variant="ghost"
                  size="sm"
                  className="text-gray-400 hover:text-orange-300 hover:bg-transparent p-0 h-auto"
                >
                  <Link href="/pravne-informacije">
                    Pogledaj sve pravne informacije
                  </Link>
                </Button>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}