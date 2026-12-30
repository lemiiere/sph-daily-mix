/**
 * Daily Rapid-Fire Quiz (Demonstration Content)
 * Designed to reinforce media literacy, SG everyday awareness, and curiosity.
 */

export const DAILY_QUIZ = [
  {
    id: 'q-media-lit',
    category: 'Technology',
    prompt: 'You see a dramatic screenshot of a "new policy" forwarded in a family chat. What is the smartest first move?',
    options: [
      'Forward it quickly so friends stay alert',
      'Check official Singapore sources or trusted newsrooms before sharing',
      'Trust it if it already has lots of reactions',
    ],
    correctIndex: 1,
    sgConnection:
      'In Singapore, official updates appear on gov.sg and verified news outlets within minutes. A quick 10-second check stops misinformation.',
  },
  {
    id: 'q-money-habit',
    category: 'Money',
    prompt: 'Why do many young earners prefer setting up an automatic transfer on payday?',
    options: [
      'It removes the temptation to spend savings first',
      'It guarantees zero monthly bills',
      'It replaces having to track big goals completely',
    ],
    correctIndex: 0,
    sgConnection:
      'Whether it is an NS allowance, internship stipend, or grad pay, automating even a small amount builds consistency without daily willpower.',
  },
  {
    id: 'q-lifestyle-third-place',
    category: 'Lifestyle',
    prompt: 'In urban planning, what does a "third place" refer to?',
    options: [
      'A third job you take on weekends',
      'A welcoming public spot outside home and school/work',
      'The third carriage on an MRT train',
    ],
    correctIndex: 1,
    sgConnection:
      'Think neighbourhood libraries, park connectors, community decks, and void deck benches—places where young people unwind without spending S$20.',
  },
];
