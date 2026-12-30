const STORAGE_KEY = 'sph_daily_mix_state_v1';

export const DEFAULT_STATE = {
  userName: 'Chloe',
  interests: ['Money', 'Technology', 'Lifestyle'],
  exploredIds: [],
  savedIds: [],
  quizAnswers: {}, // { [storyId]: optionIndex }
  pollVotes: {},   // { [storyId]: optionIndex }
  dailyQuizAnswers: {}, // { [questionId]: optionIndex }
  prevUpdatesRead: [],  // [storyId]
  crosswordGrid: null,  // 5x5 array of letters
  crosswordSolved: false,
  customStories: [],
  hasSeenIntro: true,
};

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STATE };
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_STATE,
      ...parsed,
      interests: Array.isArray(parsed.interests) ? parsed.interests : DEFAULT_STATE.interests,
      exploredIds: Array.isArray(parsed.exploredIds) ? parsed.exploredIds : [],
      savedIds: Array.isArray(parsed.savedIds) ? parsed.savedIds : [],
      prevUpdatesRead: Array.isArray(parsed.prevUpdatesRead) ? parsed.prevUpdatesRead : [],
      customStories: Array.isArray(parsed.customStories) ? parsed.customStories : [],
      quizAnswers: parsed.quizAnswers || {},
      pollVotes: parsed.pollVotes || {},
      dailyQuizAnswers: parsed.dailyQuizAnswers || {},
    };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors in restricted browsing contexts
  }
}

export function getGreetingByHour() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Morning';
  if (hour < 18) return 'Afternoon';
  return 'Evening';
}

export function formatSgDate() {
  try {
    return new Intl.DateTimeFormat('en-SG', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(new Date());
  } catch {
    return 'Today’s Edition';
  }
}
