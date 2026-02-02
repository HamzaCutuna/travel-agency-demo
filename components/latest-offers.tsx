'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowRightIcon,
  CalendarIcon
} from '@heroicons/react/24/outline';
import Link from 'next/link';
import Image from 'next/image';

// Mock data for latest offers
const latestOffers = [
  {
    id: '1',
    destination: 'Istanbul, Turska',
    title: 'Istanbul Dan Državnosti 21.11.2025. - 27.11.2025.',
    price: 329.00,
    days: 7,
    nights: 4,
    image: '/images/offers/istanbul.jpg',
    href: '/putovanja/istanbul',
    featured: true,
    badge: 'Preporučeno',
  },
  {
    id: '2',
    destination: 'Budimpešta, Mađarska',
    title: 'Budimpešta Dan Državnosti 22.11.2025. - 24.11.2025.',
    price: 199.00,
    days: 3,
    nights: 1,
    image: '/images/offers/budimpesta.jpg',
    href: '/putovanja/budimpesta',
    featured: false,
    badge: 'Last Minute',
  },
  {
    id: '3',
    destination: 'Brașov, Romania',
    title: 'Magična Transilvanija 21.11.2025. - 25.11.2025.',
    price: 372.00,
    days: 5,
    nights: 3,
    image: '/images/offers/transilvanija.jpg',
    href: '/putovanja/transilvanija',
    featured: false,
    badge: 'Novo',
  },
  {
    id: '4',
    destination: 'Graz, Austrija',
    title: 'Advent u Graz-u 19.12.2025. - 20.12.2025.',
    price: 80.00,
    days: 1,
    nights: 0,
    image: '/images/offers/graz.jpg',
    href: '/putovanja/graz',
    featured: false,
    badge: null,
  }
];

export function LatestOffers() {
  return (
    <section className="pt-28 pb-24 bg-white relative overflow-hidden shadow-[0_-4px_24px_rgba(0,0,0,0.03)]">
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
              Najnovije ponude
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Otkrijte naše najbolje ponude za nezaboravna putovanja. 
            Svaka destinacija je pažljivo odabrana za vaše maksimalno zadovoljstvo.
          </p>
        </motion.div>

        {/* Offers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {latestOffers.map((offer, index) => (
            <motion.div
              key={offer.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={offer.featured ? 'md:col-span-2 lg:col-span-1' : ''}
            >
              <Card className={`group hover:shadow-2xl transition-all duration-300 border-0 backdrop-blur-sm overflow-hidden h-full flex flex-col p-0 ${
                offer.featured 
                  ? 'bg-gradient-to-br from-orange-50/50 to-amber-50/50 shadow-lg' 
                  : 'bg-white/80'
              }`}>
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={offer.image}
                    alt={offer.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  
                  {/* Duration Label - Top Left */}
                  <Badge className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-gray-700 border-0 px-3 py-1">
                    <CalendarIcon className="w-4 h-4 mr-1" />
                    {offer.days === 1 && offer.nights === 0 ? (
                      <span>Jednodnevni izlet</span>
                    ) : offer.days && offer.nights ? (
                      <span>
                        {offer.days} {offer.days === 1 ? 'dan' : 'dana'} / {offer.nights} {offer.nights === 1 ? 'noćenje' : 'noćenja'}
                      </span>
                    ) : offer.nights ? (
                      <span>
                        {offer.nights} {offer.nights === 1 ? 'noćenje' : 'noćenja'}
                      </span>
                    ) : null}
                  </Badge>
                  
                  {/* Badge - Top Right */}
                  {offer.badge && (
                    <Badge className={`absolute top-4 right-4 text-white border-0 ${
                      offer.badge === 'Preporučeno' 
                        ? 'bg-gradient-to-r from-orange-500 to-amber-500' 
                        : offer.badge === 'Last Minute'
                        ? 'bg-gradient-to-r from-red-500 to-pink-500'
                        : 'bg-gradient-to-r from-green-500 to-emerald-500'
                    }`}>
                      {offer.badge}
                    </Badge>
                  )}
                  
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="font-bold text-lg">{offer.destination}</h3>
                  </div>
                </div>
                
                <CardHeader className="pb-2 flex-shrink-0 px-6 pt-4">
                  <CardTitle className="text-lg font-semibold text-gray-800 line-clamp-2">
                    {offer.title}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="pt-0 flex-grow flex flex-col px-6 pb-6">
                  <div className="mb-4 flex-shrink-0">
                    <div className="text-2xl font-bold text-orange-600 mb-2">
                      {offer.price.toFixed(0)} KM
                    </div>
                  </div>
                  
                  <div className="mt-auto">
                    <Button 
                      asChild
                      className="w-full bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white font-semibold"
                    >
                      <Link href={offer.href}>
                        Pogledaj detalje
                        <ArrowRightIcon className="w-4 h-4 ml-2" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <Button 
            asChild
            variant="outline" 
            size="lg"
            className="border-orange-200 text-orange-600 hover:bg-orange-50 hover:border-orange-300"
          >
            <Link href="/putovanja">
              Pogledaj sve ponude
              <ArrowRightIcon className="w-5 h-5 ml-2" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
