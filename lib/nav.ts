import { LucideIcon, Plane, Info, BookOpenText, Mail, LogIn, HelpCircle, FileText, Shield, Home } from 'lucide-react';

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  variant?: 'default' | 'primary' | 'outline';
}

export interface NavGroup {
  title: string;
  items: NavItem[];
}

// Primary navigation items
export const primaryNav: NavItem[] = [
  {
    label: 'Početna',
    href: '/',
    icon: Home,
  },
  {
    label: 'Putovanja',
    href: '/putovanja',
    icon: Plane,
  },
  {
    label: 'O nama',
    href: '/o-nama',
    icon: Info,
  },
  {
    label: 'Blog',
    href: '/blog',
    icon: BookOpenText,
  },
  {
    label: 'Kontakt',
    href: '/kontakt',
    icon: Mail,
  },
];

// Quick actions - Empty for now, login moved to profile section
export const quickActions: NavItem[] = [];

// Organized navigation groups
export const mobileNavGroups: NavGroup[] = [
  {
    title: 'Navigacija',
    items: primaryNav,
  }
];
