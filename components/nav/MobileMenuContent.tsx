'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Facebook, Instagram, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { mobileNavGroups } from '@/lib/nav';
import { useAuth } from '@/lib/auth-context';

interface MobileMenuContentProps {
  onClose: () => void;
}

export function MobileMenuContent({ onClose }: MobileMenuContentProps) {
  const { user } = useAuth();

  const staggerVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: i * 0.05,
        duration: 0.3,
        ease: [0.25, 0.46, 0.45, 0.94] as const,
      },
    }),
  };

  const handleLinkClick = () => {
    onClose();
  };

  return (
    <div className="flex flex-col h-full bg-white dark:bg-neutral-900">
      {/* Header */}
      <div className="flex items-center p-6 border-b border-gray-200 dark:border-neutral-700">
        <span className="text-xl font-bold font-serif bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
          ELLE Travel
        </span>
      </div>

      {/* Scrollable Content */}
      <ScrollArea className="flex-1">
        <div className="p-6 space-y-6">
          {mobileNavGroups.map((group, groupIndex) => (
            <motion.div
              key={group.title}
              initial="hidden"
              animate="visible"
              custom={groupIndex * 0.1}
              variants={staggerVariants}
              className="space-y-3"
            >
              {/* Group Title */}
              <h3 className="text-sm font-semibold text-gray-500 dark:text-neutral-400 uppercase tracking-wider font-serif">
                {group.title}
              </h3>

              {/* Group Items */}
              <div className="space-y-1">
                {group.items.map((item, itemIndex) => {
                  const Icon = item.icon;
                  
                  // Special handling for login button
                  if (item.href === '/prijava' && user) {
                    return null; // Don't show login if user is already logged in
                  }

                  return (
                    <motion.div
                      key={item.label}
                      initial="hidden"
                      animate="visible"
                      custom={groupIndex * 0.1 + itemIndex * 0.05}
                      variants={staggerVariants}
                    >
                      {item.variant === 'outline' ? (
                        <Button
                          asChild
                          variant="outline"
                          className="w-full justify-start h-12 px-3 text-left hover:bg-orange-50 hover:border-orange-200 active:scale-[0.99] transition-all duration-150"
                        >
                          <Link href={item.href} onClick={handleLinkClick}>
                            <Icon className="w-5 h-5 mr-3 text-orange-600" />
                            <span className="font-inter">{item.label}</span>
                          </Link>
                        </Button>
                      ) : (
                        <Button
                          asChild
                          variant="ghost"
                          className="w-full justify-start h-12 px-3 text-left hover:bg-gray-50 dark:hover:bg-neutral-800 active:scale-[0.99] transition-all duration-150"
                        >
                          <Link href={item.href} onClick={handleLinkClick}>
                            <Icon className="w-5 h-5 mr-3 text-gray-600 dark:text-neutral-400" />
                            <span className="font-inter text-gray-900 dark:text-neutral-100">
                              {item.label}
                            </span>
                          </Link>
                        </Button>
                      )}
                    </motion.div>
                  );
                })}
              </div>

              {/* Separator between groups */}
              {groupIndex < mobileNavGroups.length - 1 && (
                <Separator className="my-4" />
              )}
            </motion.div>
          ))}

          {/* Social Links */}
          <motion.div
            initial="hidden"
            animate="visible"
            custom={mobileNavGroups.length * 0.1}
            variants={staggerVariants}
            className="space-y-3"
          >
            <h3 className="text-sm font-semibold text-gray-500 dark:text-neutral-400 uppercase tracking-wider font-serif">
              Pratite nas
            </h3>
            <div className="flex space-x-4">
              <Button
                variant="ghost"
                size="sm"
                className="rounded-full w-12 h-12 p-0 hover:bg-blue-50 hover:text-blue-600"
                asChild
              >
                <Link href="https://www.facebook.com/ELLETravel" target="_blank" rel="noopener noreferrer">
                  <Facebook className="w-5 h-5" />
                </Link>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="rounded-full w-12 h-12 p-0 hover:bg-pink-50 hover:text-pink-600"
                asChild
              >
                <Link href="https://www.instagram.com/elle_travel_tuzla/" target="_blank" rel="noopener noreferrer">
                  <Instagram className="w-5 h-5" />
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </ScrollArea>

      {/* Profile Section - Bottom */}
      <div className="border-t border-gray-200 dark:border-neutral-700 p-6">
        <motion.div
          initial="hidden"
          animate="visible"
          custom={mobileNavGroups.length * 0.1 + 0.2}
          variants={staggerVariants}
        >
          {user ? (
            <Button
              asChild
              variant="ghost"
              className="w-full justify-start h-14 px-3 hover:bg-gray-50 dark:hover:bg-neutral-800"
            >
              <Link href="/profil" onClick={handleLinkClick}>
                <Avatar className="w-8 h-8 mr-3">
                  <AvatarFallback className="bg-gradient-to-r from-orange-500 to-amber-500 text-white">
                    {user.user_metadata?.name?.charAt(0).toUpperCase() || user.email?.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="flex flex-col items-start">
                  <span className="font-inter text-gray-900 dark:text-neutral-100 font-medium">
                    {user.user_metadata?.name || user.email}
                  </span>
                  <span className="text-sm text-gray-500 dark:text-neutral-400">
                    Moj profil
                  </span>
                </div>
              </Link>
            </Button>
          ) : (
            <Button
              asChild
              variant="outline"
              className="w-full h-14 justify-start px-3 hover:bg-orange-50 hover:border-orange-200"
            >
              <Link href="/prijava" onClick={handleLinkClick}>
                <User className="w-5 h-5 mr-3 text-orange-600" />
                <span className="font-inter">Prijavite se</span>
              </Link>
            </Button>
          )}
        </motion.div>
      </div>
    </div>
  );
}
