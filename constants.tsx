
import React from 'react';
import { Project, Experience, Skill } from './types';

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Endless Domains',
    description: 'High-performance Web3 identity platform. Optimized performance, integrated identity tools, affiliate program, and Marketplace utilities.',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Web3'],
    link: 'https://endlessdomains.io',
    image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=2070&auto=format&fit=crop',
    missionRank: 'S'
  },
  {
    id: '2',
    title: 'Nextus & Masterverses TMA',
    description: 'Developed Tap-to-Earn mini apps integrated with Telegram bots. Used Ngrok for secure local development and seamless bot integration.',
    tech: ['React', 'Telegram API', 'JavaScript', 'Ngrok'],
    link: '#',
    image: 'https://images.unsplash.com/photo-1614680376593-902f74cc0d41?q=80&w=2074&auto=format&fit=crop',
    missionRank: 'A'
  },
  {
    id: '3',
    title: 'RWA Tokenization Platform',
    description: 'Real World Asset platform for property listing, buying, and selling. Built for Blockon IT Services with complex responsive UI.',
    tech: ['React.js', 'Redux', 'Tailwind', 'REST API'],
    link: '#',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=2073&auto=format&fit=crop',
    missionRank: 'A'
  },
  {
    id: '4',
    title: 'Nextus Admin Panel',
    description: 'Full-featured CRUD administration dashboard built with React and Redux for managing high-traffic Web3 ecosystems.',
    tech: ['React.js', 'Redux Toolkit', 'Bootstrap'],
    link: '#',
    image: 'https://images.unsplash.com/photo-1551288049-bbbda546697a?q=80&w=2070&auto=format&fit=crop',
    missionRank: 'B'
  }
];

export const EXPERIENCES: Experience[] = [
  {
    id: 'exp1',
    role: 'Frontend Developer',
    company: 'Endless Domains',
    period: 'Aug 2025 – Present | Gurgaon',
    description: [
      'Architecting front-end modules using Next.js & TypeScript for Web3 ecosystems.',
      'Developing Affiliate Program UI and complex marketplace components.',
      'Focusing on high performance, accessibility, and clean scalable code.'
    ]
  },
  {
    id: 'exp2',
    role: 'Frontend Developer',
    company: 'Blockon IT Services Pvt. Ltd.',
    period: 'Jun 2024 – Jun 2025 | Gurgaon',
    description: [
      'Built UI for Web3preneur and RWA property tokenization platforms.',
      'Developed multiple Telegram Mini Apps (TMA) using React.',
      'Created cross-platform UI for Nufi Wallet using React Native.'
    ]
  },
  {
    id: 'exp3',
    role: 'Frontend Developer',
    company: 'Programmics Technology',
    period: 'Sep 2023 – May 2024 | Raipur',
    description: [
      'Enhanced UI/UX for diverse client applications using React and Bootstrap.',
      'Ensured strict cross-device responsiveness and accessibility standards.',
      'Optimized performance for legacy web applications.'
    ]
  },
  {
    id: 'exp4',
    role: 'Web Developer',
    company: 'Shonav Creations Pvt. Ltd.',
    period: 'Aug 2021 – Sep 2023 | Raipur',
    description: [
      'Built SEO-optimized landing pages and handled Adsense/Analytics integration.',
      'Managed Search Console and site performance metrics.',
      'Utilized PHP for dynamic content updates and UX improvements.'
    ]
  }
];

export const SKILLS: Skill[] = [
  { name: 'React.js / Next.js', level: 95, category: 'Nature Transformation' },
  { name: 'TypeScript / JS', level: 90, category: 'Nature Transformation' },
  { name: 'Tailwind / Bootstrap', level: 95, category: 'Nature Transformation' },
  { name: 'Redux Toolkit', level: 88, category: 'Hidden Jutsu' },
  { name: 'SEO / Accessibility', level: 85, category: 'Hidden Jutsu' },
  { name: 'Performance Opt.', level: 82, category: 'Hidden Jutsu' },
  { name: 'Git / ClickUp / Jira', level: 90, category: 'Tactical' },
  { name: 'Xcode / Android Studio', level: 75, category: 'Tactical' },
  { name: 'Postman / Ngrok', level: 85, category: 'Tactical' }
];

export const PARTICIPATIONS = [
  {
    title: 'ICP Crewhouz HackerHouse 2025',
    description: 'Participated in ICP Crewhouz HackerHouse March 2025 3.0 at Chandigarh University.',
    date: 'March 2025'
  }
];
