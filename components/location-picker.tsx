'use client';

import { useState, useRef, useEffect } from 'react';
import { MapPinIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { motion, AnimatePresence } from 'framer-motion';

interface LocationPickerProps {
  onLocationSelect: (location: string) => void;
  placeholder?: string;
  className?: string;
}

const destinations = [
  'Pariz', 'Istanbul', 'Dubai', 'London', 'Rim', 'Prag', 'Barcelona', 
  'Turska', 'Egipat', 'Grčka', 'Antalya', 'Budimpešta', 'Beč', 
  'Salzburg', 'Hallstatt', 'Neum', 'Dubrovnik', 'Split', 'Zagreb',
  'Ljubljana', 'Milano', 'Venecija', 'Firenca', 'Toskana', 'Rim',
  'Atina', 'Santorini', 'Mikonos', 'Kreta', 'Rod', 'Kos', 'Skiathos',
  'Barcelona', 'Madrid', 'Sevilla', 'Valencia', 'Malaga', 'Granada',
  'Amsterdam', 'Berlin', 'München', 'Frankfurt', 'Hamburg', 'Köln',
  'Prag', 'Brno', 'Karlovy Vary', 'Český Krumlov', 'Budimpešta',
  'Szentendre', 'Eger', 'Debrecen', 'Pécs', 'Sopron', 'Győr',
  'Krakow', 'Varšava', 'Gdansk', 'Wroclaw', 'Poznan', 'Lublin',
  'Bukurešt', 'Brasov', 'Sibiu', 'Cluj-Napoca', 'Timisoara', 'Constanta',
  'Sofija', 'Plovdiv', 'Varna', 'Burgas', 'Nesebar', 'Sozopol',
  'Zagreb', 'Split', 'Dubrovnik', 'Zadar', 'Pula', 'Rijeka', 'Osijek',
  'Ljubljana', 'Bled', 'Postojna', 'Piran', 'Portorož', 'Maribor',
  'Sarajevo', 'Mostar', 'Banja Luka', 'Tuzla', 'Zenica', 'Bihać',
  'Podgorica', 'Cetinje', 'Kotor', 'Budva', 'Herceg Novi', 'Tivat',
  'Beograd', 'Novi Sad', 'Niš', 'Kragujevac', 'Subotica', 'Zrenjanin',
  'Skopje', 'Ohrid', 'Bitola', 'Prilep', 'Tetovo', 'Gostivar',
  'Tirana', 'Durrës', 'Vlora', 'Shkodra', 'Korça', 'Elbasan'
];

export function LocationPicker({ 
  onLocationSelect, 
  placeholder = "Odaberite destinaciju",
  className = ""
}: LocationPickerProps) {
  const [inputValue, setInputValue] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [filteredDestinations, setFilteredDestinations] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Filter destinations based on input
  useEffect(() => {
    if (inputValue.trim() === '') {
      setFilteredDestinations([]);
      setIsOpen(false);
      return;
    }

    const filtered = destinations
      .filter(dest => 
        dest.toLowerCase().includes(inputValue.toLowerCase())
      )
      .slice(0, 8); // Limit to 8 results

    setFilteredDestinations(filtered);
    setIsOpen(filtered.length > 0);
  }, [inputValue]);

  // Handle click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current && 
        !dropdownRef.current.contains(event.target as Node) &&
        inputRef.current &&
        !inputRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const handleLocationSelect = (location: string) => {
    setInputValue(location);
    setIsOpen(false);
    onLocationSelect(location);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  return (
    <div className={`relative ${className}`}>
      {/* Input Field */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <MapPinIcon className="h-5 w-5 text-orange-600" />
        </div>
        <input
          ref={inputRef}
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          onFocus={() => {
            if (filteredDestinations.length > 0) {
              setIsOpen(true);
            }
          }}
          placeholder={placeholder}
          className="w-full h-14 pl-12 pr-4 text-gray-900 placeholder-gray-500 bg-white border border-gray-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200 text-lg"
        />
      </div>

      {/* Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={dropdownRef}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-lg z-50 max-h-80 overflow-y-auto"
          >
            {filteredDestinations.map((destination, index) => (
              <motion.div
                key={destination}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2, delay: index * 0.05 }}
                onClick={() => handleLocationSelect(destination)}
                className="px-4 py-3 hover:bg-orange-50 cursor-pointer transition-colors duration-150 flex items-center space-x-3 first:rounded-t-xl last:rounded-b-xl"
              >
                <MapPinIcon className="h-4 w-4 text-orange-500 flex-shrink-0" />
                <span className="text-gray-900 font-medium">{destination}</span>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
