'use client';

import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { StarIcon, ChatBubbleLeftRightIcon } from '@heroicons/react/24/solid';
import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const testimonials = [
  {
    id: 1,
    name: 'Ana K.',
    rating: 5,
    text: 'Odlično organizovano putovanje. Sve je bilo na vrijeme, smještaj prekrasan, a destinacija je ispunila sva očekivanja. Preporučujem svima koji žele bezbrižan odmor.',
    destination: 'Istanbul',
    source: 'Google',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
    date: '15.01.2025'
  },
  {
    id: 2,
    name: 'Marko P.',
    rating: 5,
    text: 'Profesionalna agencija, brza komunikacija i savršeno planirano putovanje. Već planiram sljedeću turu sa njima.',
    destination: 'Pariz',
    source: 'Facebook',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
    date: '08.01.2025'
  },
  {
    id: 3,
    name: 'Jelena S.',
    rating: 5,
    text: 'Prekrasno iskustvo od početka do kraja. Smještaj, transport i program — sve na najvišem nivou. Hvala na nezaboravnim uspomenama.',
    destination: 'Dubrovnik',
    source: 'Google',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop',
    date: '22.12.2024'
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
            Evo šta kažu o svojim iskustvima.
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
              <Card className="h-full bg-white/90 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 group flex flex-col">
                <CardContent className="p-6 flex flex-col flex-grow">
                  {/* User Info Header */}
                  <div className="flex items-center space-x-4 mb-4 flex-shrink-0">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                      <AvatarFallback className="bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold">
                        {testimonial.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="font-semibold text-gray-800">{testimonial.name}</div>
                      <div className="text-sm text-gray-500">{testimonial.source} • {testimonial.date}</div>
                    </div>
                  </div>

                  {/* Rating */}
                  <div className="flex items-center mb-4 flex-shrink-0">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <StarIcon key={i} className="w-5 h-5 text-orange-400 fill-current" />
                    ))}
                  </div>

                  {/* Testimonial Text */}
                  <p className="text-gray-600 mb-6 leading-relaxed italic flex-grow">
                    &ldquo;{testimonial.text}&rdquo;
                  </p>

                  {/* Bottom Section - Fixed Height */}
                  <div className="mt-auto space-y-3">
                    {/* Destination Badge */}
                    <div className="text-center">
                      <span className="inline-block px-3 py-1 bg-gradient-to-r from-orange-100 to-amber-100 text-orange-700 rounded-full text-sm font-medium">
                        {testimonial.destination}
                      </span>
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
