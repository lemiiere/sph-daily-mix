/**
 * 5x5 Singapore-Themed Daily Mini Crossword (Demonstration Puzzle)
 * Every word is verified and intersects cleanly:
 *   K A Y A .
 *   O . O . .
 *   P . U . M
 *   I . T . R
 *   . C H A T
 */

export const DAILY_CROSSWORD = {
  id: 'sg-daily-mini-01',
  title: 'SG Daily Mini',
  subtitle: '5×5 Singapore culture mini puzzle (demo)',
  size: 5,
  grid: [
    ['K', 'A', 'Y', 'A', '.'],
    ['O', '.', 'O', '.', '.'],
    ['P', '.', 'U', '.', 'M'],
    ['I', '.', 'T', '.', 'R'],
    ['.', 'C', 'H', 'A', 'T'],
  ],
  clues: {
    across: [
      {
        number: 1,
        answer: 'KAYA',
        clue: 'Sweet coconut jam spread on crisp breakfast toast',
        row: 0,
        col: 0,
      },
      {
        number: 4,
        answer: 'CHAT',
        clue: 'Casual catch-up on Telegram or over late-night supper',
        row: 4,
        col: 1,
      },
    ],
    down: [
      {
        number: 1,
        answer: 'KOPI',
        clue: 'Kopitiam coffee ordered "o", "c", or "kosong"',
        row: 0,
        col: 0,
      },
      {
        number: 2,
        answer: 'YOUTH',
        clue: 'Ages 18–24 — the readers SPH Daily Mix is built for',
        row: 0,
        col: 2,
      },
      {
        number: 3,
        answer: 'MRT',
        clue: 'Island-wide train network for weekday commutes',
        row: 2,
        col: 4,
      },
    ],
  },
};
