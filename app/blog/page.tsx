'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { 
  ClockIcon,
  ArrowRightIcon,
  TagIcon,
  MagnifyingGlassIcon,
  CalendarIcon
} from '@heroicons/react/24/outline';
import Link from 'next/link';
import Image from 'next/image';
import { Navigation } from '@/components/navigation';
import { Footer } from '@/components/footer';
import { LatestBlogArticle } from '@/components/latest-blog-article';

// Mock blog articles data
const blogArticles = [
  {
    id: '1',
    title: 'Savjeti za pametno pakiranje stvari za putovanje',
    excerpt: 'Pakiranje za putovanje može biti prava umjetnost! Bez obzira da li putujete na kratko ili dugo putovanje, ovaj vodič će vam pomoći da pakujete efikasno i ne zaboravite ništa važno.',
    image: '/images/blog/savjeti-za-pakiranje.jpg',
    category: 'Savjeti za putovanje',
    readTime: '5 min čitanja',
    date: '15. Oktobar 2025',
    featured: true,
    href: '/blog/savjeti-pakiranje-putovanje'
  },
  {
    id: '2',
    title: 'Top 10 destinacija za zimsko putovanje u Evropi',
    excerpt: 'Otkrijte najlepše evropske destinacije koje su posebno čarobne tokom zime. Od skijaških centara do božićnih sajmova, evo naših preporuka za nezaboravno zimsko putovanje.',
    image: '/images/blog/zimske-destinacije.jpg',
    category: 'Destinacije',
    readTime: '8 min čitanja',
    date: '12. Oktobar 2025',
    featured: false,
    href: '/blog/zimske-destinacije-evropa'
  },
  {
    id: '3',
    title: 'Kako organizovati grupno putovanje za porodicu',
    excerpt: 'Planiranje grupnog putovanja može biti izazovno, ali sa našim savjetima ćete uspješno organizovati nezaboravno putovanje za celu porodicu ili grupu prijatelja.',
    image: '/images/blog/grupno-putovanje.jpg',
    category: 'Organizacija',
    readTime: '6 min čitanja',
    date: '10. Oktobar 2025',
    featured: false,
    href: '/blog/grupno-putovanje-porodica'
  }
];

export default function BlogPage() {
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
            <h1 className="text-4xl md:text-6xl font-bold mb-6 font-serif">
              <span className="bg-gradient-to-r from-orange-600 via-amber-600 to-yellow-600 bg-clip-text text-transparent">
                Blog
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-8">
              Savjeti, trikovi i korisne informacije za vaša putovanja. 
              Učite od naših iskustava i putujte pametnije.
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-600 to-amber-600 mx-auto rounded-full" />
          </motion.div>
        </div>
      </section>

      

    
              
           
      {/* Articles Grid */}
      <section className="py-20 bg-gradient-to-b from-[#f9fafb] via-[#fafafa] to-[#ffffff] relative overflow-hidden shadow-[0_-4px_24px_rgba(0,0,0,0.03)]">
        <div className="container mx-auto px-4 relative z-10">
          

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogArticles.map((article, index) => (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                 <Card className="group hover:shadow-2xl transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm overflow-hidden h-full flex flex-col p-0 gap-3">
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    
                    {/* Category Badge */}
                    <Badge className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-gray-700 border-0">
                      <TagIcon className="w-3 h-3 mr-1" />
                      {article.category}
                    </Badge>
                    
                    {/* Featured Badge */}
                    {article.featured && (
                      <Badge className="absolute top-4 right-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white border-0">
                        Najnoviji
                      </Badge>
                    )}
                  </div>
                  
                   <CardHeader className="pb-0 flex-shrink-0 px-4 pt-0">
                     <CardTitle className="text-lg font-semibold text-gray-800 line-clamp-2 group-hover:text-orange-600 transition-colors">
                       {article.title}
                     </CardTitle>
                   </CardHeader>
                  
                   <CardContent className="pt-1 flex-grow flex flex-col px-6 pb-6">
                    <p className="text-gray-600 mb-4 leading-relaxed line-clamp-3">
                      {article.excerpt}
                    </p>
                    
                     {/* Article Meta */}
                     <div className="flex items-center justify-between mb-4 text-sm text-gray-500">
                       <div className="flex items-center">
                         <CalendarIcon className="w-4 h-4 mr-1" />
                         {article.date}
                       </div>
                       <div className="flex items-center">
                         <ClockIcon className="w-4 h-4 mr-1" />
                         {article.readTime}
                       </div>
                     </div>
                    
                    <div className="mt-auto">
                      <Button 
                        asChild
                        className="w-full bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white font-semibold"
                      >
                        <Link href={article.href}>
                          Pročitaj članak
                          <ArrowRightIcon className="w-4 h-4 ml-2" />
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-white relative overflow-hidden shadow-[0_-4px_24px_rgba(0,0,0,0.03)]">
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 font-serif">
              Budite u toku sa najnovijim savjetima
            </h3>
            <p className="text-lg text-gray-600 mb-8">
              Pretplatite se na naš newsletter i dobijajte najnovije članke direktno u vaš inbox.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Vaš email..."
                className="flex-1 border-gray-200 focus:border-orange-500 focus:ring-orange-500"
              />
              <Button className="bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white font-semibold px-6">
                Pretplati se
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
