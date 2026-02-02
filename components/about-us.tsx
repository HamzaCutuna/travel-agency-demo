'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowRightIcon,
  SparklesIcon
} from '@heroicons/react/24/outline';
import Link from 'next/link';
import Image from 'next/image';

export function AboutUs() {
  return (
    <section className="pt-28 pb-24 bg-gradient-to-b from-[#f9fafb] via-[#fafafa] to-[#ffffff] relative overflow-hidden shadow-[0_-4px_24px_rgba(0,0,0,0.03)]">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23f97316' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative h-[300px] md:h-[400px] lg:h-[600px] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1200"
                alt="Putovanje - vaš putnički partner"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              
              {/* Badge on image */}
              <div className="absolute bottom-6 left-6">
                <Badge className="bg-white/90 backdrop-blur-sm text-orange-700 border-0 px-4 py-2">
                  <SparklesIcon className="w-4 h-4 mr-2" />
                  Putovanja • Nezaboravna iskustva
                </Badge>
              </div>
            </div>
          </motion.div>

          {/* Right Side - Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-8"
          >

            {/* Main Heading */}
            <h2 className="text-4xl md:text-5xl font-bold font-serif leading-tight">
              <span className="bg-gradient-to-r from-orange-600 via-amber-600 to-yellow-600 bg-clip-text text-transparent">
                Strast prema putovanju pretvaramo u nezaboravna iskustva
              </span>
            </h2>

            {/* Description */}
            <p className="text-lg text-gray-600 leading-relaxed">
              Spajamo iskustvo sa pažljivim planiranjem i personalizovanim pristupom. 
              Svako putovanje nastaje s posvećenošću koja osigurava nezaboravna iskustva 
              za naše putnike.
            </p>

          

            {/* CTA Button */}
            <div>
              <Button 
                asChild
                className="bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white font-semibold px-8 py-4 text-lg"
              >
                <Link href="/o-nama">
                  Saznajte više
                  <ArrowRightIcon className="w-5 h-5 ml-2" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
