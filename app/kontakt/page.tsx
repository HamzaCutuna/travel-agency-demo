'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  MapPinIcon, 
  PhoneIcon, 
  EnvelopeIcon, 
  ClockIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import Link from 'next/link';
import { Navigation } from '@/components/navigation';
import { Footer } from '@/components/footer';

const faqData = [
  {
    question: "Kako mogu rezervisati putovanje?",
    answer: "Možete rezervisati putovanje pozivom na +387 61 186 200, emailom na info@elletravel.ba ili posjetom našoj poslovnici u Tuzli. Naš tim će vam pomoći da odaberete najbolju opciju za vaše potrebe."
  },
  {
    question: "Mogu li platiti putovanje na rate?",
    answer: "Da, nudimo mogućnost plaćanja na rate. Možete platiti 30% prilikom rezervacije, a ostatak do 14 dana prije putovanja. Za detalje kontaktirajte naš tim."
  },
  {
    question: "Organizujete li grupna putovanja?",
    answer: "Apsolutno! Specijalizovani smo za organizaciju grupna putovanja za škole, firme, udruženja i porodice. Nudimo posebne cijene za grupe veće od 15 osoba."
  },
  {
    question: "Šta ako se moj let zakasni?",
    answer: "U slučaju kašnjenja leta, naš tim će vam pomoći da reorganizujete putovanje. Imamo partnerstvo sa avio kompanijama i možemo vam pomoći da se povežete sa sljedećim letom."
  },
  {
    question: "Nudite li putno osiguranje?",
    answer: "Da, nudimo putno osiguranje kroz naše partnere. Preporučujemo da uzmete osiguranje koje pokriva medicinske troškove, otkazivanje putovanja i gubitak prtljaga."
  },
  {
    question: "Koje dokumente trebam za putovanje?",
    answer: "Potrebni dokumenti zavise od destinacije. Za većinu evropskih zemalja trebate ličnu kartu ili pasoš. Za destinacije izvan EU možda će trebati viza. Naš tim će vas obavijestiti o svim potrebnim dokumentima."
  }
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Ime je obavezno';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email je obavezan';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email nije valjan';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Broj telefona je obavezan';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Poruka je obavezna';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Poruka mora imati najmanje 10 karaktera';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      // Simulate form submission
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({ name: '', email: '', phone: '', message: '' });
      }, 3000);
    }
  };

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
                Kontaktirajte nas
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-8">
              Tu smo za sva vaša pitanja o putovanjima, rezervacijama i ponudama. 
              Naš tim stručnjaka će vam pomoći da pronađete savršeno putovanje.
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-600 to-amber-600 mx-auto rounded-full"></div>
          </motion.div>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="pt-28 pb-24 bg-gradient-to-b from-[#f9fafb] via-[#fafafa] to-[#ffffff] relative overflow-hidden shadow-[0_-4px_24px_rgba(0,0,0,0.03)]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm flex flex-col h-full">
                <CardHeader className="pb-6 flex-shrink-0">
                  <CardTitle className="text-2xl font-bold text-gray-800 font-serif">
                    Pošaljite nam poruku
                  </CardTitle>
                  <p className="text-gray-600">
                    Popunite formu ispod i mi ćemo vam se javiti u najkraćem roku.
                  </p>
                </CardHeader>
                <CardContent className="flex-grow flex flex-col">
                  {isSubmitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-8"
                    >
                      <CheckCircleIcon className="w-16 h-16 text-green-500 mx-auto mb-4" />
                      <h3 className="text-xl font-semibold text-gray-800 mb-2">
                        Poruka je poslana!
                      </h3>
                      <p className="text-gray-600">
                        Hvala vam na poruci. Javićemo vam se uskoro.
                      </p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="flex-grow flex flex-col space-y-6">
                      <div className="flex-grow space-y-6">
                        <div>
                          <Label htmlFor="name" className="text-gray-700 font-medium">
                            Ime i prezime *
                          </Label>
                          <Input
                            id="name"
                            name="name"
                            type="text"
                            value={formData.name}
                            onChange={handleInputChange}
                            className={`mt-2 ${errors.name ? 'border-red-500' : 'border-gray-200'}`}
                            placeholder="Unesite vaše ime i prezime"
                          />
                          {errors.name && (
                            <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                          )}
                        </div>

                        <div>
                          <Label htmlFor="email" className="text-gray-700 font-medium">
                            Email adresa *
                          </Label>
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            className={`mt-2 ${errors.email ? 'border-red-500' : 'border-gray-200'}`}
                            placeholder="vas@email.com"
                          />
                          {errors.email && (
                            <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                          )}
                        </div>

                        <div>
                          <Label htmlFor="phone" className="text-gray-700 font-medium">
                            Broj telefona *
                          </Label>
                          <Input
                            id="phone"
                            name="phone"
                            type="tel"
                            value={formData.phone}
                            onChange={handleInputChange}
                            className={`mt-2 ${errors.phone ? 'border-red-500' : 'border-gray-200'}`}
                            placeholder="+387 61 123 456"
                          />
                          {errors.phone && (
                            <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
                          )}
                        </div>

                        <div>
                          <Label htmlFor="message" className="text-gray-700 font-medium">
                            Poruka *
                          </Label>
                          <Textarea
                            id="message"
                            name="message"
                            value={formData.message}
                            onChange={handleInputChange}
                            className={`mt-2 min-h-[120px] ${errors.message ? 'border-red-500' : 'border-gray-200'}`}
                            placeholder="Opišite vaše potrebe ili pitanja..."
                          />
                          {errors.message && (
                            <p className="text-red-500 text-sm mt-1">{errors.message}</p>
                          )}
                        </div>
                      </div>

                      <div className="mt-auto">
                        <Button
                          type="submit"
                          className="w-full bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white font-semibold py-3 text-lg"
                        >
                          Pošaljite poruku
                        </Button>
                      </div>
                    </form>
                  )}
                </CardContent>
              </Card>
            </motion.div>

            {/* Contact Details */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm h-full flex flex-col">
                <CardHeader className="pb-6 flex-shrink-0">
                  <CardTitle className="text-2xl font-bold text-gray-800 font-serif">
                    Kontakt informacije
                  </CardTitle>
                  <p className="text-gray-600">
                    Posjetite nas u našoj poslovnici ili nas kontaktirajte online.
                  </p>
                </CardHeader>
                <CardContent className="space-y-6 flex-grow flex flex-col">
                  <div className="flex-grow space-y-6">
                    <div className="flex items-start space-x-4">
                      <div className="p-3 bg-orange-100 rounded-xl">
                        <MapPinIcon className="w-6 h-6 text-orange-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800 mb-1">Adresa</h3>
                        <p className="text-gray-600">
                          Turalibegova 22, Tuzla Grad 75000,<br />
                          Bosna i Hercegovina<br />
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="p-3 bg-orange-100 rounded-xl">
                        <PhoneIcon className="w-6 h-6 text-orange-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800 mb-1">Telefon</h3>
                        <p className="text-gray-600">
                          <a href="tel:+38761186200" className="hover:text-orange-600 transition-colors">
                            +387 61 186 200
                          </a>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="p-3 bg-orange-100 rounded-xl">
                        <EnvelopeIcon className="w-6 h-6 text-orange-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800 mb-1">Email</h3>
                        <p className="text-gray-600">
                          <a href="mailto:info@elletravel.ba" className="hover:text-orange-600 transition-colors">
                            info@elletravel.ba
                          </a>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="p-3 bg-orange-100 rounded-xl">
                        <ClockIcon className="w-6 h-6 text-orange-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800 mb-1">Radno vrijeme</h3>
                        <p className="text-gray-600">
                          Ponedjeljak - Petak: 09:00 - 17:00<br />
                          Vikend: Zatvoreno
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-gray-200 mt-auto">
                    <Button
                      asChild
                      variant="outline"
                      className="w-full border-orange-200 text-orange-600 hover:bg-orange-50 hover:border-orange-300 py-3 text-lg font-semibold"
                    >
                      <Link href="/putovanja">
                        Pogledajte sve naše ponude
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="pt-28 pb-24 bg-gradient-to-b from-[#f9fafb] to-[#ffffff] relative overflow-hidden shadow-[0_-4px_24px_rgba(0,0,0,0.03)]">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-6xl mx-auto"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 font-serif">
                Pronađite nas
              </h2>
              <p className="text-xl text-gray-600">
                Naša poslovnica se nalazi u centru Tuzle
              </p>
            </div>
            
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1843.1752046568224!2d18.676616369753056!3d44.53737845412221!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x475ead2303bc2929%3A0x83e48139889fcbb!2sElle%20Travel!5e1!3m2!1sbs!2sba!4v1760648177084!5m2!1sbs!2sba"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="rounded-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent pointer-events-none rounded-2xl"></div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="pt-28 pb-24 bg-white relative overflow-hidden shadow-[0_-4px_24px_rgba(0,0,0,0.03)]">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 font-serif">
                Često postavljana pitanja
              </h2>
              <p className="text-xl text-gray-600">
                Pronađite brze odgovore prije nego što nas kontaktirate
              </p>
            </div>

            <Accordion type="single" collapsible className="space-y-4">
              {faqData.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <AccordionItem 
                    value={`item-${index}`}
                    className="bg-white/80 backdrop-blur-sm rounded-xl border border-gray-200 px-6 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <AccordionTrigger className="text-left font-semibold text-gray-800 hover:text-orange-600 py-6">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-600 pb-6 leading-relaxed">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                </motion.div>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}