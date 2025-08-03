import React from 'react';
import { ProfileIcon, SettingsIcon, HomeIcon, AboutIcon, ContactIcon } from '../components/icons';

export interface RouteLink {
  path: string;
  label: string;
  icon?: React.ReactNode;
}

export const navbarRoutes: RouteLink[] = [
  { 
    path: '/', 
    label: 'Home',
    icon: <HomeIcon />
  },
  { 
    path: '/about', 
    label: 'About',
    icon: <AboutIcon />
  },
  { 
    path: '/contact', 
    label: 'Contact',
    icon: <ContactIcon />
  },
];

export const sidebarRoutes: RouteLink[] = [
  { 
    path: '/profile', 
    label: 'Profile',
    icon: <ProfileIcon />
  },
  { 
    path: '/settings', 
    label: 'Settings',
    icon: <SettingsIcon />
  }
];

export const mobileRoutes: RouteLink[] = [
  ...navbarRoutes,
  ...sidebarRoutes
]; 