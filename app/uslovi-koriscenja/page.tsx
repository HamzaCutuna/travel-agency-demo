import Link from 'next/link';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';
import { Button } from '@/components/ui/button';

export default function UsloviKoriscenjaPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/" className="flex items-center">
                <ArrowLeftIcon className="w-4 h-4 mr-2" />
                Nazad na početnu
              </Link>
            </Button>
            <h1 className="text-2xl font-bold font-serif bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
              Demo Travel
            </h1>
          </div>
        </div>
      </div>
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg">
          <h1 className="text-3xl font-bold text-gray-800 mb-8 font-serif">
            Uslovi korištenja
          </h1>
          <div className="prose prose-lg max-w-none text-gray-600">
            <p className="text-lg mb-6">
              Dobrodošli na web stranicu Demo Travel. Molimo vas da pažljivo pročitate ove uslove korištenja prije korištenja naših usluga.
            </p>
            
            <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">1. Prihvatanje uslova</h2>
            <p className="mb-4">
              Korištenjem naše web stranice i naših usluga, vi se slažete sa ovim uslovima korištenja. 
              Ako se ne slažete sa bilo kojim dijelom ovih uslova, molimo vas da ne koristite našu web stranicu.
            </p>

            <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">2. Opis usluga</h2>
            <p className="mb-4">
              Demo Travel pruža usluge organizacije putovanja, turističkih paketa i povezanih usluga. 
              Sve informacije na našoj web stranici su informativne i mogu se mijenjati bez prethodne najave.
            </p>

            <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">3. Rezervacije i plaćanja</h2>
            <p className="mb-4">
              Rezervacije su važeće tek nakon potvrde od strane Demo Travel. 
              Plaćanja se vrše prema uslovima navedenim u specifičnim ponudama.
            </p>

            <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">4. Odgovornost</h2>
            <p className="mb-4">
              Demo Travel nastoji pružiti najbolje moguće usluge, ali ne može garantovati 
              da će sve usluge biti dostupne u svakom trenutku ili da će biti bez grešaka.
            </p>

            <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">5. Kontakt</h2>
            <p className="mb-4">
              Za pitanja vezana za ove uslove korištenja, možete nas kontaktirati na:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>Email: info@demo-travel.example</li>
              <li>Telefon: +1 234 567 890</li>
              <li>Adresa: Tuzla, Bosna i Hercegovina</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
