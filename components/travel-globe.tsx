'use client';

import { useState, useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { MapPinIcon, CalendarIcon, CurrencyDollarIcon } from '@heroicons/react/24/outline';

// Dynamically import Globe to avoid SSR issues
const Globe = dynamic(() => import('react-globe.gl'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-teal-600"></div>
    </div>
  )
});

interface Offer {
  id: string;
  destination: string;
  title: string;
  priceBam: string; // Prisma Decimal fields are returned as strings
  nights: number;
  href: string;
}

interface DestinationPin {
  lat: number;
  lng: number;
  name: string;
  color: string;
}

const destinations: DestinationPin[] = [
  { lat: 41.0082, lng: 28.9784, name: 'Istanbul', color: '#f97316' },
  { lat: 36.8969, lng: 30.7133, name: 'Antalya', color: '#fb923c' },
  { lat: 25.2048, lng: 55.2708, name: 'Dubai', color: '#facc15' },
  { lat: 48.8566, lng: 2.3522, name: 'Paris', color: '#ea580c' },
  { lat: 41.9028, lng: 12.4964, name: 'Rome', color: '#f59e0b' },
  { lat: 42.9258, lng: 17.6167, name: 'Neum', color: '#d97706' },
  { lat: 42.4247, lng: 18.7719, name: 'Kotor', color: '#b45309' }
];

export function TravelGlobe() {
  const [selectedDestination, setSelectedDestination] = useState<string | null>(null);
  const [offers, setOffers] = useState<Offer[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const globeRef = useRef<any>(null);

  useEffect(() => {
    // Auto-rotate the globe with a delay to ensure it's loaded
    const timer = setTimeout(() => {
      if (globeRef.current) {
        globeRef.current.controls().autoRotate = true;
        globeRef.current.controls().autoRotateSpeed = 0.8;
        globeRef.current.controls().enableZoom = false;
        globeRef.current.controls().enablePan = false;
        globeRef.current.controls().enableDamping = true;
        globeRef.current.controls().dampingFactor = 0.1;
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const handlePinClick = async (pin: DestinationPin) => {
    setSelectedDestination(pin.name);
    setIsLoading(true);
    setIsModalOpen(true);

    try {
      const response = await fetch(`/api/offers?city=${encodeURIComponent(pin.name)}`);
      const data = await response.json();
      setOffers(data);
    } catch (error) {
      console.error('Error fetching offers:', error);
      setOffers([]);
    } finally {
      setIsLoading(false);
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedDestination(null);
    setOffers([]);
  };

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23f97316' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 font-serif">
            <span className="bg-gradient-to-r from-orange-600 via-amber-600 to-yellow-600 bg-clip-text text-transparent">
              Otkrijte svijet
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Kliknite na destinaciju na globusu da vidite naše ponude. 
            Svaki pin predstavlja jedinstveno putovanje koje vas čeka.
          </p>
        </motion.div>

        {/* Globe Container */}
        <motion.div 
          className="relative w-full h-[400px] sm:h-[500px] md:h-[600px] lg:h-[700px] bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl border border-white/20 overflow-hidden"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <Globe
            ref={globeRef}
            width={undefined}
            height={undefined}
            globeImageUrl="//unpkg.com/three-globe/example/img/earth-blue-marble.jpg"
            backgroundColor="rgba(255, 248, 220, 0.1)"
            pointsData={destinations}
            pointLat="lat"
            pointLng="lng"
            pointColor="color"
            pointRadius={0.5}
            pointResolution={8}
            pointAltitude={0.01}
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            onPointClick={(point: any) => handlePinClick(point)}
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            pointLabel={(point: any) => `
              <div style="
                background: rgba(255, 255, 255, 0.9);
                backdrop-filter: blur(10px);
                border-radius: 8px;
                padding: 8px 12px;
                font-size: 14px;
                font-weight: 600;
                color: #1f2937;
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
                border: 1px solid rgba(255, 255, 255, 0.2);
              ">
                ${point.name}
              </div>
            `}
            showAtmosphere={true}
            atmosphereColor="#fbbf24"
            atmosphereAltitude={0.15}
          />
        </motion.div>
      </div>

      {/* Modal for displaying offers */}
      <Dialog open={isModalOpen} onOpenChange={closeModal}>
        <DialogContent className="max-w-2xl max-h-[80vh]">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold font-serif flex items-center">
              <MapPinIcon className="w-6 h-6 mr-2 text-orange-600" />
              Ponude za {selectedDestination}
            </DialogTitle>
          </DialogHeader>

          <ScrollArea className="max-h-[60vh] pr-4">
            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div>
              </div>
            ) : offers.length > 0 ? (
              <div className="space-y-4">
                {offers.map((offer) => (
                  <Card key={offer.id} className="hover:shadow-lg transition-all duration-300">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg font-semibold text-gray-800">
                        {offer.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <Badge variant="secondary" className="flex items-center">
                            <CalendarIcon className="w-4 h-4 mr-1" />
                            {offer.nights} {offer.nights === 1 ? 'noćenje' : 'noćenja'}
                          </Badge>
                          <div className="flex items-center text-lg font-bold text-orange-600">
                            <CurrencyDollarIcon className="w-5 h-5 mr-1" />
                            {Number(offer.priceBam).toFixed(2)} BAM
                          </div>
                        </div>
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="hover:bg-orange-50 hover:border-orange-300"
                        >
                          Detalji
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🌍</div>
                <h3 className="text-xl font-semibold text-gray-600 mb-2">
                  Trenutno nema ponuda
                </h3>
                <p className="text-muted-foreground">
                  Za destinaciju <strong>{selectedDestination}</strong> trenutno nema dostupnih ponuda.
                </p>
              </div>
            )}
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </section>
  );
}
