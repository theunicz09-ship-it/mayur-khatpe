
import React from 'react';
import { Service, PricingPlan, Testimonial } from './types';

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'Weight Lifting',
    description: 'Master the art of strength with our elite equipment and pro-tier coaching.',
    icon: '🏋️'
  },
  {
    id: '2',
    title: 'Cardio Training',
    description: 'Boost your endurance with high-intensity interval training and cardio machines.',
    icon: '🏃'
  },
  {
    id: '3',
    title: 'Yoga & Flexibility',
    description: 'Find your balance and improve your mobility with our guided yoga sessions.',
    icon: '🧘'
  },
  {
    id: '4',
    title: 'Boxing',
    description: 'Release stress and build explosive power with our professional boxing ring.',
    icon: '🥊'
  }
];

export const PRICING: PricingPlan[] = [
  {
    id: 'basic',
    name: 'Starter',
    price: '₹1499',
    features: ['Gym Access', 'Locker Room', 'Standard Equipment', 'Open 6 Days']
  },
  {
    id: 'pro',
    name: 'Professional',
    price: '₹2499',
    features: ['24/7 Access', 'Personal Trainer', 'Diet Plan', 'Sauna Access'],
    isPopular: true
  },
  {
    id: 'elite',
    name: 'Elite',
    price: '₹3999',
    features: ['All Pro Features', 'Physiotherapy', 'Supplement Discount', 'VIP Lounge']
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Rahul Sharma',
    role: 'Member since 2023',
    comment: 'KD Fitness transformed my lifestyle. The atmosphere is energetic and the parrot green theme is so refreshing!',
    rating: 5
  },
  {
    id: '2',
    name: 'Priya Patel',
    role: 'Athlete',
    comment: 'Best equipment in the city. The trainers actually know what they are doing. Highly recommended!',
    rating: 5
  }
];
