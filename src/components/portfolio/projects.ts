export type Project = { name: string; language: string; when: string; description: string; href: string };

export const projects: Project[] = [
  {
    name: 'Stock Screener', language: 'Python', when: 'Sep 2026 – present', href: 'https://github.com/Coded-To-The-Max/StockScreener',
    description: 'A research tool for screening sub-$10 equities using financial statements, insider transactions, and liquidity metrics. Pulls Yahoo Finance and SEC EDGAR data with async processing, rate limiting, retries, and caching, and is validated by 87 automated tests.',
  },
  {
    name: 'Orbital', language: 'JavaScript · React, Three.js', when: 'Oct 2026 – present', href: 'https://earth-observatory-tau.vercel.app',
    description: 'An interactive 3D solar system explorer. Jump from the Sun to Pluto, or stay with Earth and scroll through four chapters on its oceans, atmosphere, interior, and Moon.',
  },
  {
    name: 'DesGen', language: 'JavaScript', when: 'Oct 2025 – present', href: 'https://github.com/Coded-To-The-Max/DesGen',
    description: 'A browser extension that turns uploaded images into graph-based artwork in Desmos. Edge detection finds the contours, which are translated into equations and entered into the calculator automatically.',
  },
  {
    name: 'HabitFlow', language: 'JavaScript', when: 'Fall 2025', href: 'https://github.com/Coded-To-The-Max/HabitFlow',
    description: 'A Chrome extension for habit tracking, streaks, progress visualization, and reminders, with AI-powered insights to help reflect on routines and adjust goals.',
  },
  {
    name: 'CollegeGuide', language: 'TypeScript', when: 'Sep 2025 – present', href: 'https://github.com/Coded-To-The-Max/CollegeGuide',
    description: 'A nonprofit AI-powered platform that makes college admissions more accessible to high school students, with personalized guidance, college tracking, and accounts. Refined with feedback from early beta testers.',
  },
];
