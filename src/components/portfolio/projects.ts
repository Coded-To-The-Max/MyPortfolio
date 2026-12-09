export type Project = { name: string; language: string; when: string; description: string; href: string };

export const projects: Project[] = [
  {
    name: 'Repro', language: 'wip', when: 'Dec 2026 – present', href: 'https://repro-beta.vercel.app',
    description: 'Repro is an early-stage developer tool that helps teams reproduce failures in AI agents. It records a production agent run, including model responses, tool calls, time and randomness, and replays it deterministically up to the step that failed. From there it generates a regression test that fails on the buggy version and passes once the issue is fixed.',
  },
  {
    name: 'Stock Screener', language: 'Python · pandas, NumPy', when: 'Sep 2026 – present', href: 'https://github.com/Coded-To-The-Max/StockScreener',
    description: 'A research tool for screening sub-$10 equities using financial statements, insider transactions, and liquidity metrics. Pulls Yahoo Finance and SEC EDGAR data with async processing, rate limiting, retries, and caching, and is validated by 87 automated tests.',
  },
  {
    name: 'Orbital', language: 'JavaScript · React, Three.js, Anime.js, Vite', when: 'Oct 2026 – present', href: 'https://earth-observatory-tau.vercel.app',
    description: 'An interactive 3D solar system explorer. Jump from the Sun to Pluto, or stay with Earth and scroll through four chapters on its oceans, atmosphere, interior, and Moon.',
  },
  {
    name: 'CollegeGuide', language: 'TypeScript · Supabase, LLM APIs', when: 'Sep 2025 – present', href: 'https://github.com/Coded-To-The-Max/CollegeGuide',
    description: 'A nonprofit AI-powered platform that makes college admissions more accessible to high school students, with personalized guidance, college tracking, and accounts. Refined with feedback from early beta testers. Built with Vercel for the frontend, Heroku for the backend, and Supabase for the database.',
  },
];
