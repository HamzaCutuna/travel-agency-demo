export default function PolitikaPovrataNovcaPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg">
          <h1 className="text-3xl font-bold text-gray-800 mb-8 font-serif">
            Politika povrata novca
          </h1>
          <div className="prose prose-lg max-w-none text-gray-600">
            <p className="text-lg mb-6">
              Elle Travel razumije da ponekad možete otkazati svoje putovanje. 
              Evo naših pravila za povrat novca.
            </p>
            
            <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">1. Uvjeti za povrat</h2>
            <p className="mb-4">
              Povrat novca je moguć u sljedećim slučajevima:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>Otkazivanje više od 30 dana prije putovanja - 100% povrat</li>
              <li>Otkazivanje 15-30 dana prije putovanja - 75% povrat</li>
              <li>Otkazivanje 7-14 dana prije putovanja - 50% povrat</li>
              <li>Otkazivanje manje od 7 dana - bez povrata</li>
            </ul>

            <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">2. Postupak povrata</h2>
            <p className="mb-4">
              Za zahtjev za povrat novca:
            </p>
            <ol className="list-decimal pl-6 mb-4">
              <li>Kontaktirajte nas telefonom ili emailom</li>
              <li>Navedite razlog otkazivanja</li>
              <li>Pružite potrebnu dokumentaciju</li>
              <li>Čekajte obradu zahtjeva (5-10 radnih dana)</li>
            </ol>

            <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">3. Izuzetni slučajevi</h2>
            <p className="mb-4">
              U slučaju vanjskih okolnosti (prirodne katastrofe, pandemije, itd.), 
              povrat novca se obrađuje individualno.
            </p>

            <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">4. Način povrata</h2>
            <p className="mb-4">
              Povrat novca se vrši na isti način kako je plaćanje izvršeno:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>Gotovina - povrat u gotovini</li>
              <li>Kartica - povrat na karticu</li>
              <li>Bankovni transfer - povrat na račun</li>
            </ul>

            <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">5. Kontakt</h2>
            <p className="mb-4">
              Za pitanja o povratu novca:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>Email: info@elletravel.ba</li>
              <li>Telefon: +387 61 186 200</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
