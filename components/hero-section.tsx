'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import Image from 'next/image';
import { LocationPicker } from '@/components/location-picker';

const heroImages = [
  {
    url: '/images/hero-images/istanbul.jpg',
    title: 'Istanbul',
    subtitle: 'Gdje se Istok i Zapad susreću'
  },
  {
    url: '/images/hero-images/pariz.jpg',
    title: 'Pariz',
    subtitle: 'Grad ljubavi'
  },
  {
    url: '/images/hero-images/dubrovnik.jpg',
    title: 'Dubrovnik',
    subtitle: 'Biser Jadrana'
  },
  {
    url: '/images/hero-images/bec.jpg',
    title: 'Beč',
    subtitle: 'Carstvo muzike'
  }
];

export function HeroSection() {
  const [selectedLocation, setSelectedLocation] = useState('');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const handleLocationSelect = (location: string) => {
    setSelectedLocation(location);
    console.log('Selected location:', location);
  };

  const handleSearch = () => {
    if (selectedLocation) {
      console.log('Searching for:', selectedLocation);
      // TODO: Implement search functionality
    }
  };

  // Auto-rotate images
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Images with Animation */}
      <div className="absolute inset-0">
        {heroImages.map((image, index) => (
          <motion.div
            key={index}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ 
              opacity: index === currentImageIndex ? 1 : 0,
              scale: index === currentImageIndex ? 1 : 1.1
            }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
          >
            <div 
              className="w-full h-full bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: `url(${image.url})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          </motion.div>
        ))}
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[
          { left: 15, top: 25, delay: 0, duration: 3.5 },
          { left: 85, top: 15, delay: 0.5, duration: 4 },
          { left: 45, top: 70, delay: 1, duration: 3.2 },
          { left: 25, top: 45, delay: 1.5, duration: 4.2 },
          { left: 75, top: 60, delay: 2, duration: 3.8 },
          { left: 60, top: 30, delay: 2.5, duration: 3.6 },
        ].map((particle, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-white/20 rounded-full"
            style={{
              left: `${particle.left}%`,
              top: `${particle.top}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              delay: particle.delay,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative container mx-auto px-4 py-20 z-10">
        <div className="max-w-6xl mx-auto text-center space-y-12">
          {/* Main Heading */}
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            
            <h1 className="text-6xl md:text-7xl font-bold leading-tight font-serif">
              <span className="text-white">Pronađite</span>
              <br />
              <span className="bg-gradient-to-r from-orange-300 via-amber-300 to-yellow-300 bg-clip-text text-transparent">
                idealno putovanje
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed font-light">
              Otkrijte svijet kroz nezaboravna iskustva. Od magičnog Istanbula do 
              romantičnog Pariza - vaša avantura počinje ovdje.
            </p>
          </motion.div>

          {/* Search Widget */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Card className="max-w-2xl mx-auto bg-white/95 border-white/20 shadow-2xl">
              <CardContent className="p-8">
                <div className="space-y-6">
                  {/* Location Input */}
                  <div>
                    <label className="text-sm font-semibold text-gray-700 flex items-center mb-3">
                      Destinacija
                    </label>
                    <LocationPicker
                      onLocationSelect={handleLocationSelect}
                      placeholder="Odaberite destinaciju"
                    />
                  </div>

                  {/* Search Button */}
                  <Button 
                    onClick={handleSearch}
                    disabled={!selectedLocation}
                    className="w-full h-14 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    size="lg"
                  >
                    <MagnifyingGlassIcon className="w-5 h-5 mr-2" />
                    Pretraži ponude
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Stats - Hidden on mobile */}
          <motion.div 
            className="space-y-8 hidden md:block"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
              {[
                { number: '500+', label: 'Zadovoljnih putnika' },
                { number: '50+', label: 'Destinacija' },
                { number: '20+', label: 'Godina iskustva' }
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="text-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                >
                  <div className="text-3xl font-bold text-white mb-2">{stat.number}</div>
                  <div className="text-white/80 text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator - Hidden on mobile */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden md:block"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1 }}
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-3 bg-white/70 rounded-full mt-2"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}