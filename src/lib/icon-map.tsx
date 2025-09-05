'use client';

import { Car, HeartPulse, Home, Lightbulb, Ticket, Utensils, type LucideProps } from 'lucide-react';
import type { ForwardRefExoticComponent, RefAttributes } from 'react';

export type Icon = ForwardRefExoticComponent<Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>>;

export const iconMap: Record<string, Icon> = {
  Utensils,
  Car,
  Ticket,
  Home,
  Lightbulb,
  HeartPulse,
};

export const getIcon = (name: string): Icon | null => {
  return iconMap[name] || null;
};
