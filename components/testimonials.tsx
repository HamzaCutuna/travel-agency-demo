'use client';

import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { StarIcon, ChatBubbleLeftRightIcon } from '@heroicons/react/24/solid';

const testimonials = [
  {
    id: 1,
    name: 'Nataša Stanković',
    rating: 5,
    text: 'Moje putovanje u Istanbul bilo je jedno od najljepših iskustava do sada zahvaljujući besprijekorno ispaniranom i organizovanom putovanju agencije Elle Travel.',
    destination: 'Istanbul',
  },
  {
    id: 2,
    name: 'Selvera Milinkic',
    rating: 5,
    text: 'Tople preporuke za agenciju čija mi je reklama " iskočila" i koju nisam prije poznavala. Ispunili su sva moja očekivanja. Putovati ćemo još zajedno.',
    destination: 'Ayvalik',
  },
  {
    id: 3,
    name: 'Alma Murselović',
    rating: 5,
    text: 'Prije svega sve pohvale za agenciju koja nam je obezbijedila predivan smještaj i sve obilaske. Poslije svakog putovanja vratimo se bogatiji za nove uspomene, poznanstva i jos mnogo lijepoga što nam napuni baterije za dalje.',
    destination: 'Toskana',
  }
];

export function Testimonials() {
  return (
    <section className="pt-28 pb-24 bg-gradient-to-b from-[#f9fafb] to-[#ffffff] relative overflow-hidden shadow-[0_-4px_24px_rgba(0,0,0,0.03)]">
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
              Šta kažu naši putnici
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Uvijek nas veseli kada čujemo pozitivne povratne informacije od naših putnika. 
            Evo šta kažu o svojim iskustvima sa Elle Travel.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 group flex flex-col">
                <CardContent className="p-6 flex flex-col flex-grow">
                  {/* Quote Icon */}
                  <div className="flex justify-center mb-4 flex-shrink-0">
                    <div className="p-2 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full">
                      <ChatBubbleLeftRightIcon className="w-6 h-6 text-white" />
                    </div>
                  </div>

                  {/* Rating */}
                  <div className="flex justify-center mb-4 flex-shrink-0">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <StarIcon key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>

                  {/* Testimonial Text */}
                  <p className="text-gray-600 text-center mb-6 leading-relaxed italic flex-grow">
                    &ldquo;{testimonial.text}&rdquo;
                  </p>

                  {/* Bottom Section - Fixed Height */}
                  <div className="mt-auto space-y-4">
                    {/* Destination Badge */}
                    <div className="text-center">
                      <span className="inline-block px-3 py-1 bg-gradient-to-r from-orange-100 to-amber-100 text-orange-700 rounded-full text-sm font-medium">
                        {testimonial.destination}
                      </span>
                    </div>

                    {/* Customer Info */}
                    <div className="text-center">
                      <div className="font-semibold text-gray-800">
                        {testimonial.name}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        
      </div>
    </section>
  );
}
