export type Post = { title: string; date: string; dateTime: string; paragraphs: string[] };

export const posts: Post[] = [
  {
    title: 'What I’m curious about',
    date: 'Dec 2026',
    dateTime: '2026-12',
    paragraphs: [
      'I’m always excited to explore unfamiliar ideas, especially with people who bring different perspectives.',
      'Tutoring taught me to ask why a solution works. Building with others taught me how much listening and feedback can improve an idea. I’m motivated by chances to challenge myself, support the people around me, and build tools that make someone’s day a little easier.',
      'Lately I’ve been fascinated by AI’s growing role in mathematical and scientific discovery. I’ve been following Levent Alpöge’s work with Claude on the Riemann hypothesis and his announced results on the abc conjecture. AlphaFold’s advances in predicting protein structures and molecular interactions, OpenAI’s reported Navier–Stokes result, and AI-assisted discoveries in algorithms and materials all make me excited about what researchers can explore with these tools.',
      'I want to understand how those discoveries happen, from the questions researchers ask to the evidence they use to check their results. That curiosity is pushing me to deepen my math foundations and engineering skills, so I can help build tools that let people learn, investigate, and discover more.',
    ],
  },
];
