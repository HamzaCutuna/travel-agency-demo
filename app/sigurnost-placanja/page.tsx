import Link from 'next/link';
import { ArrowLeftIcon } from '@heroicons/react/24/outline';
import { Button } from '@/components/ui/button';

export default function SigurnostPlacanjaPage() {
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
            Sigurnost plaćanja
          </h1>
          <div className="prose prose-lg max-w-none text-gray-600">
            <p className="text-lg mb-6">
              Sigurnost vaših finansijskih podataka je naš prioritet. 
              Koristimo najnovije sigurnosne protokole za zaštitu vaših plaćanja.
            </p>
            
            <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">1. Sigurnosni protokoli</h2>
            <p className="mb-4">
              Naša web stranica koristi:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>SSL enkripciju za sve transakcije</li>
              <li>PCI DSS compliance standarde</li>
              <li>Dvofaktorsku autentifikaciju</li>
              <li>Redovne sigurnosne revizije</li>
            </ul>

            <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">2. Načini plaćanja</h2>
            <p className="mb-4">
              Prihvatamo sljedeće načine plaćanja:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>Kreditne kartice (Visa, Mastercard)</li>
              <li>Debitne kartice</li>
              <li>Bankovni transfer</li>
              <li>Gotovina (u našoj poslovnici)</li>
            </ul>

            <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">3. Zaštita podataka</h2>
            <p className="mb-4">
              Vaši finansijski podaci su:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>Enkriptovani tijekom prijenosa</li>
              <li>Sigurno pohranjeni</li>
              <li>Nisu dijeljeni s trećim stranama</li>
              <li>Automatski brisani nakon obrade</li>
            </ul>

            <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">4. Monitoring i detekcija</h2>
            <p className="mb-4">
              Kontinuirano pratimo sve transakcije za:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>Detekciju sumnjivih aktivnosti</li>
              <li>Sprječavanje prijevara</li>
              <li>Zaštitu od neovlašćenih pristupa</li>
              <li>Redovne sigurnosne provjere</li>
            </ul>

            <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">5. Vaša odgovornost</h2>
            <p className="mb-4">
              Molimo vas da:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>Koristite sigurnu internet konekciju</li>
              <li>Ne dijelite svoje podatke s drugima</li>
              <li>Redovno provjeravajte svoje izvještaje</li>
              <li>Odmah nas kontaktirajte ako primijetite sumnjive aktivnosti</li>
            </ul>

            <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">6. Kontakt</h2>
            <p className="mb-4">
              Za pitanja o sigurnosti plaćanja:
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
