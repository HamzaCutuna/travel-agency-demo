'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Bars3Icon } from '@heroicons/react/24/outline';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet';
import { VisuallyHidden } from '@radix-ui/react-visually-hidden';
import { MobileMenuContent } from './MobileMenuContent';

interface MobileNavProps {
  isScrolled: boolean;
}

export function MobileNav({ isScrolled }: MobileNavProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleClose = () => {
    setIsOpen(false);
  };

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className={`lg:hidden rounded-lg transition-colors duration-200 ${
            isScrolled 
              ? 'text-gray-700 hover:bg-gray-100' 
              : 'text-white hover:bg-white/10'
          }`}
          aria-label="Otvori navigaciju"
        >
          <Bars3Icon className="w-6 h-6" />
        </Button>
      </SheetTrigger>
      <SheetContent
        side="left"
        className="w-[88vw] max-w-[420px] p-0 border-0 bg-transparent backdrop-blur-md"
        style={{
          paddingTop: 'env(safe-area-inset-top)',
          paddingBottom: 'env(safe-area-inset-bottom)',
          paddingLeft: 'env(safe-area-inset-left)',
          paddingRight: 'env(safe-area-inset-right)',
        }}
      >
        <SheetTitle asChild>
          <VisuallyHidden>Mobilna navigacija</VisuallyHidden>
        </SheetTitle>
        <motion.div
          initial={{ x: '-100%' }}
          animate={{ x: 0 }}
          exit={{ x: '-100%' }}
          transition={{
            type: 'spring',
            stiffness: 300,
            damping: 30,
            duration: 0.22,
          }}
          className="h-full bg-white dark:bg-neutral-900 rounded-r-2xl shadow-xl border-r border-gray-200 dark:border-neutral-700"
        >
          <MobileMenuContent onClose={handleClose} />
        </motion.div>
      </SheetContent>
    </Sheet>
  );
}
