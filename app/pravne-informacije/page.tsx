'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeftIcon, DocumentTextIcon, ShieldCheckIcon, CreditCardIcon, ScaleIcon } from '@heroicons/react/24/outline';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const legalDocuments = [
  {
    id: 'terms',
    title: 'Uslovi korištenja',
    description: 'Opšti uslovi korištenja web stranice i usluga Elle Travel',
    href: '/uslovi-koriscenja',
    icon: DocumentTextIcon,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
  },
  {
    id: 'privacy',
    title: 'Politika privatnosti',
    description: 'Kako prikupljamo, koristimo i štitimo vaše lične podatke',
    href: '/politika-privatnosti',
    icon: ShieldCheckIcon,
    color: 'text-green-600',
    bgColor: 'bg-green-50',
  },
  {
    id: 'refund',
    title: 'Politika povrata novca',
    description: 'Uslovi i postupak za povrat novca u slučaju otkazivanja',
    href: '/politika-povrata-novca',
    icon: CreditCardIcon,
    color: 'text-orange-600',
    bgColor: 'bg-orange-50',
  },
  {
    id: 'security',
    title: 'Sigurnost plaćanja',
    description: 'Sigurnosni protokoli i zaštita vaših finansijskih podataka',
    href: '/sigurnost-placanja',
    icon: ScaleIcon,
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
  },
];

export default function PravneInformacijePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" asChild>
                <Link href="/" className="flex items-center">
                  <ArrowLeftIcon className="w-4 h-4 mr-2" />
                  Nazad na početnu
                </Link>
              </Button>
            </div>
            <h1 className="text-2xl font-bold font-serif bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
              ELLE Travel
            </h1>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-16">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-6 font-serif">
            <span className="bg-gradient-to-r from-orange-600 via-amber-600 to-yellow-600 bg-clip-text text-transparent">
              Pravne informacije
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Svi važni dokumenti i informacije o našim uslugama, 
            politici privatnosti i uslovima korištenja na jednom mjestu.
          </p>
        </motion.div>

        {/* Legal Documents Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {legalDocuments.map((doc, index) => {
            const Icon = doc.icon;
            return (
              <motion.div
                key={doc.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="group hover:shadow-xl transition-all duration-300 border-0 bg-white/80 backdrop-blur-sm h-full">
                  <CardHeader className="pb-4">
                    <div className="flex items-center space-x-4">
                      <div className={`p-3 rounded-xl ${doc.bgColor}`}>
                        <Icon className={`w-6 h-6 ${doc.color}`} />
                      </div>
                      <CardTitle className="text-xl font-semibold text-gray-800">
                        {doc.title}
                      </CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {doc.description}
                    </p>
                    <Button 
                      asChild
                      variant="outline"
                      className="w-full border-orange-200 text-orange-600 hover:bg-orange-50 hover:border-orange-300"
                    >
                      <Link href={doc.href}>
                        Pročitaj više
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Contact Information */}
        <motion.div
          className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center font-serif">
            Imate pitanja?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="text-center">
              <h3 className="text-lg font-semibold text-gray-700 mb-4">
                Kontaktirajte nas
              </h3>
              <div className="space-y-3 text-gray-600">
                <p><strong>Telefon:</strong> +387 61 186 200</p>
                <p><strong>Email:</strong> info@elletravel.ba</p>
                <p><strong>Adresa:</strong> Tuzla, Bosna i Hercegovina</p>
              </div>
            </div>
            <div className="text-center">
              <h3 className="text-lg font-semibold text-gray-700 mb-4">
                Radno vrijeme
              </h3>
              <div className="space-y-2 text-gray-600">
                <p>Ponedjeljak - Petak: 08:00 - 17:00</p>
                <p>Subota: 09:00 - 15:00</p>
                <p>Nedjelja: Zatvoreno</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
