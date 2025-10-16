'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Navigation } from '@/components/navigation';
import { Footer } from '@/components/footer';
import { 
  ExclamationTriangleIcon, 
  HomeIcon, 
  WrenchScrewdriverIcon
} from '@heroicons/react/24/outline';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-b from-[#ffffff] to-[#fdfdfd]">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-8">
              <ExclamationTriangleIcon className="w-24 h-24 text-orange-500 mx-auto mb-6" />
              <h1 className="text-6xl md:text-8xl font-bold mb-4 font-serif">
                <span className="bg-gradient-to-r from-orange-600 via-amber-600 to-yellow-600 bg-clip-text text-transparent">
                  404
                </span>
              </h1>
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6 font-serif">
              Ova stranica ne postoji
            </h2>
            
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed mb-8">
              Izvinjavamo se, ali stranica koju tražite nije pronađena ili je trenutno u izgradnji.
            </p>
            
            <div className="w-24 h-1 bg-gradient-to-r from-orange-600 to-amber-600 mx-auto mb-12 rounded-full" />
          </motion.div>
        </div>
      </section>

      {/* Under Construction Notice */}
      <section className="py-20 bg-gradient-to-b from-[#f9fafb] via-[#fafafa] to-[#ffffff] relative overflow-hidden shadow-[0_-4px_24px_rgba(0,0,0,0.03)]">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
              <CardContent className="p-12 text-center">
                <div className="mb-8">
                  <WrenchScrewdriverIcon className="w-16 h-16 text-orange-600 mx-auto mb-6" />
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4 font-serif">
                    U izgradnji
                  </h3>
                  <p className="text-lg text-gray-600 leading-relaxed">
                    Ova stranica je trenutno u razvoju. Naš tim radi na tome da vam pruži najbolje iskustvo. 
                    Hvala vam na strpljenju!
                  </p>
                </div>
                
                <div className="max-w-2xl mx-auto">
                  <Button
                    asChild
                    className="w-full bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white font-semibold py-3 text-lg"
                  >
                    <Link href="/">
                      <HomeIcon className="w-5 h-5 mr-2" />
                      Vrati se na početnu
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Help Section */}
      <section className="py-20 bg-white relative overflow-hidden shadow-[0_-4px_24px_rgba(0,0,0,0.03)]">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 font-serif">
              Trebate pomoć?
            </h3>
            <p className="text-lg text-gray-600 mb-8">
              Ako imate pitanja ili trebate pomoć, slobodno nas kontaktirajte.
            </p>
            
            <Button
              asChild
              variant="outline"
              className="border-orange-200 text-orange-600 hover:bg-orange-50 hover:border-orange-300 px-8 py-3 text-lg font-semibold"
            >
              <Link href="/kontakt">
                Kontaktiraj nas
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
