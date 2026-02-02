import Link from 'next/link';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';
import { Button } from '@/components/ui/button';

export default function PolitikaPrivatnostiPage() {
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
            Politika privatnosti
          </h1>
          <div className="prose prose-lg max-w-none text-gray-600">
            <p className="text-lg mb-6">
              Demo Travel poštuje vašu privatnost i obvezuje se da će zaštititi vaše lične podatke 
              u skladu sa ovom politikom privatnosti.
            </p>
            
            <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">1. Prikupljanje podataka</h2>
            <p className="mb-4">
              Prikupljamo lične podatke koje nam dobrovoljno pružate kada:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>Registrujete se na našoj web stranici</li>
              <li>Rezervišete putovanje</li>
              <li>Kontaktirate nas</li>
              <li>Pretplatite se na naše newsletter</li>
            </ul>

            <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">2. Korištenje podataka</h2>
            <p className="mb-4">
              Vaše lične podatke koristimo za:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>Pružanje naših usluga</li>
              <li>Komunikaciju s vama</li>
              <li>Poboljšanje naših usluga</li>
              <li>Slanje marketing materijala (s vašom saglasnošću)</li>
            </ul>

            <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">3. Zaštita podataka</h2>
            <p className="mb-4">
              Implementiramo odgovarajuće sigurnosne mjere za zaštitu vaših ličnih podataka 
              od neovlašćenog pristupa, izmjene, otkrivanja ili uništenja.
            </p>

            <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">4. Vaša prava</h2>
            <p className="mb-4">
              Imate pravo da:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>Pristupite svojim ličnim podacima</li>
              <li>Ispravite netačne podatke</li>
              <li>Zatražite brisanje podataka</li>
              <li>Ograničite obradu podataka</li>
            </ul>

            <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">5. Kontakt</h2>
            <p className="mb-4">
              Za pitanja vezana za privatnost, kontaktirajte nas na:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>Email: info@demo-travel.example</li>
              <li>Telefon: +1 234 567 890</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
