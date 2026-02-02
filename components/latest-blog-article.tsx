'use client';

import { motion } from 'framer-motion';
import { Card, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ClockIcon,
  ArrowRightIcon,
  TagIcon,
} from '@heroicons/react/24/outline';
import Link from 'next/link';
import Image from 'next/image';


export function LatestBlogArticle() {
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
              Najnoviji članak
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Savjeti, trikovi i korisne informacije za vaša putovanja. 
            Učite od naših iskustava i putujte pametnije.
          </p>
        </motion.div>

        {/* Featured Article */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <Card className="max-w-4xl mx-auto bg-white/95 backdrop-blur-sm border-0 shadow-2xl hover:shadow-3xl transition-all duration-500 overflow-hidden p-0 group">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
               {/* Article Image */}
               <div className="relative h-64 lg:h-full min-h-[300px] overflow-hidden">
                 <Image
                   src="/images/blog/savjeti-za-pakiranje.jpg"
                   alt="Savjeti za pametno pakiranje stvari za putovanje"
                   fill
                   className="object-cover group-hover:scale-105 transition-transform duration-700"
                 />
                 <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 to-transparent group-hover:from-orange-500/30 transition-all duration-500" />
                 <Badge className="absolute top-4 left-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white border-0 shadow-lg">
                   <TagIcon className="w-3 h-3 mr-1" />
                   Savjeti za putovanje
                 </Badge>
               </div>

              {/* Article Content */}
              <div className="p-8 lg:p-12">
                 <div className="flex items-center space-x-4 mb-4 text-sm text-muted-foreground">
                   <div className="flex items-center">
                     <ClockIcon className="w-4 h-4 mr-1" />
                     5 min čitanja
                   </div>
                 </div>

                <CardTitle className="text-2xl lg:text-3xl font-bold mb-4 font-serif text-gray-800">
                  Savjeti za pametno pakiranje stvari za putovanje
                </CardTitle>

                <p className="text-gray-600 mb-6 leading-relaxed">
                  Pakiranje za putovanje može biti prava umjetnost! Bez obzira da li putujete na kratko ili dugo putovanje, 
                  ovaj vodič će vam pomoći da pakujete efikasno i ne zaboravite ništa važno. Otkrijte naše najbolje trikove 
                  za organizaciju kofera, odabir odjeće i pripremu za različite klimatske uvjete.
                </p>

                <div className="space-y-3 mb-8">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-gray-600"><strong>Lista za pakiranje:</strong> Napravite detaljnu listu stvari koje trebate</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-gray-600"><strong>Rolling tehnika:</strong> Savijte odjeću umjesto presavijanja</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-gray-600"><strong>Multi-purpose predmeti:</strong> Koristite stvari koje imaju više namjena</p>
                  </div>
                </div>

                <Button 
                  asChild
                  className="bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300 group"
                >
                  <Link href="/blog/savjeti-pakiranje-putovanje" className="flex items-center">
                    Pročitaj čitav članak
                    <ArrowRightIcon className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                  </Link>
                </Button>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* View All Articles Button */}
        <motion.div 
          className="text-center mt-12"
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
            <Link href="/blog">
              Pogledaj sve članke
              <ArrowRightIcon className="w-5 h-5 ml-2" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
