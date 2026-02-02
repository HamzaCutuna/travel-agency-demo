'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/lib/auth-context';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { MobileNav } from '@/components/nav/MobileNav';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { 
  PhoneIcon,
  UserIcon,
  ArrowRightOnRectangleIcon,
  Cog6ToothIcon,
  
} from '@heroicons/react/24/outline';

const navigation = [
  { name: 'Početna', href: '/'},
  { name: 'Putovanja', href: '/putovanja'},
  { name: 'O nama', href: '/o-nama'},
  { name: 'Blog', href: '/blog' },
  { name: 'Kontakt', href: '/kontakt'},
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { user, loading, signOut } = useAuth();
  const pathname = usePathname();
  
  // Check if we're on the homepage
  const isHomePage = pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    
    // Only add scroll listener on homepage
    if (isHomePage) {
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    } else {
      // On other pages, always show scrolled state
      setIsScrolled(true);
    }
  }, [isHomePage]);

  return (
    <motion.header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/80 backdrop-blur-md shadow-lg border-b border-gray-200/50' 
          : 'bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <motion.div 
            className="flex items-center space-x-3"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          >
            <Link href="/" className="flex items-center space-x-3">
              
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent font-serif">
                  Demo Travel
                </h1>
              </div>
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8 font-inter">
            {navigation.map((item, index) => (
              <motion.div 
                key={item.name} 
                className="relative group"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Link
                  href={item.href}
                  className={`flex items-center space-x-2 text-sm font-medium transition-colors duration-200 group-hover:scale-105 ${
                    isScrolled 
                      ? 'text-gray-700 hover:text-orange-600' 
                      : 'text-white hover:text-orange-300'
                  }`}
                >
                  <span>{item.name}</span>
                </Link>
              </motion.div>
            ))}
          </nav>

          {/* Right side - Contact & Auth & Mobile Menu */}
          <div className="flex items-center space-x-4">
            {/* Contact Icons - Hidden on mobile */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="hidden lg:flex items-center space-x-3"
            >
              <a 
                href="tel:+1234567890"
                className={`p-2 rounded-lg transition-all duration-200 hover:scale-110 ${
                  isScrolled 
                    ? 'bg-orange-50 text-orange-600 hover:bg-orange-100' 
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
                aria-label="Pozovi"
              >
                <PhoneIcon className="w-4 h-4" />
              </a>
            </motion.div>
            {/* Auth - Hidden on mobile */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="hidden md:block"
            >
              {loading ? (
                <div className="w-20 h-10 bg-gray-200 rounded-lg animate-pulse" />
              ) : user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className={`flex items-center space-x-2 transition-all duration-200 hover:px-3 hover:py-2 ${
                        isScrolled 
                          ? 'hover:bg-orange-50' 
                          : 'hover:bg-white/10'
                      }`}
                    >
                      <Avatar className="w-8 h-8">
                        <AvatarFallback className="bg-gradient-to-r from-orange-500 to-amber-500 text-white">
                          {user.user_metadata?.name?.charAt(0).toUpperCase() || user.email?.charAt(0).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <span className={`hidden sm:inline font-medium transition-colors duration-200 ${
                        isScrolled 
                          ? 'text-gray-700' 
                          : 'text-white'
                      }`}>
                        {user.user_metadata?.name || user.email}
                      </span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuItem asChild>
                      <Link href="/profil" className="flex items-center">
                        <UserIcon className="w-4 h-4 mr-2" />
                        Profil
                      </Link>
                    </DropdownMenuItem>
                    {user.user_metadata?.role === 'admin' && (
                      <DropdownMenuItem asChild>
                        <Link href="/admin" className="flex items-center">
                          <Cog6ToothIcon className="w-4 h-4 mr-2" />
                          Admin Panel
                        </Link>
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuItem onClick={() => signOut()} className="text-red-600">
                      <ArrowRightOnRectangleIcon className="w-4 h-4 mr-2" />
                      Odjavi se
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Button variant="outline" size="sm" asChild className="hover:bg-orange-50 hover:border-orange-200">
                  <Link href="/prijava">
                    <UserIcon className="w-4 h-4 mr-2" />
                    Prijava
                  </Link>
                </Button>
              )}
            </motion.div>

            {/* Mobile Navigation */}
            <MobileNav isScrolled={isScrolled} />
          </div>
        </div>
      </div>
    </motion.header>
  );
}