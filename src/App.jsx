import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Clock,
  FileCode2,
  Grid2x2,
  HelpCircle,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import { DEMO_STORIES, TOPICS, TOPIC_MAP } from './data/stories';
import { DEFAULT_STATE, formatSgDate, getGreetingByHour, loadState, saveState } from './utils/storage';
import { BrandLogo } from './components/BrandLogo';
import { BottomNav } from './components/BottomNav';
import { HeroStoryCard, StoryRowCard } from './components/StoryCard';
import { PreviouslyOn } from './components/PreviouslyOn';
import { StoryViewer } from './components/StoryViewer';
import { MiniCrossword } from './components/MiniCrossword';
import { DailyQuiz } from './components/DailyQuiz';
import { DailyRecap } from './components/DailyRecap';
import { PersonaliseView } from './components/PersonaliseView';
import { StoryStudioModal } from './components/StoryStudioModal';

function ProgressRing({ current, total }) {
  const pct = total > 0 ? Math.min(1, current / total) : 0;
  const radius = 21;
  const circ = 2 * Math.PI * radius;
  const offset = circ * (1 - pct);

  return (
    <div className="progress-ring-wrap" aria-hidden="true">
      <svg width="52" height="52" viewBox="0 0 52 52">
        <circle cx="26" cy="26" r={radius} fill="none" stroke="rgba(245,240,230,0.12)" strokeWidth="4.5" />
        <circle
          cx="26"
          cy="26"
          r={radius}
          fill="none"
          stroke="#C7F464"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          transform="rotate(-90 26 26)"
          style={{ transition: 'stroke-dashoffset 0.5s cubic-bezier(0.22, 1, 0.36, 1)' }}
        />
      </svg>
      <div className="progress-ring-center">
        {current}/{total}
      </div>
    </div>
  );
}

export default function App() {
  const [state, setState] = useState(() => loadState());
  const [activeTab, setActiveTab] = useState('home'); // 'home' | 'play' | 'recap' | 'you'
  const [selectedTopic, setSelectedTopic] = useState('All');
  const [playMode, setPlayMode] = useState('crossword'); // 'crossword' | 'quiz'
  const [activeStory, setActiveStory] = useState(null);
  const [studioOpen, setStudioOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const scrollRef = useRef(null);

  // Reset scroll position to the top whenever user switches bottom tabs
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [activeTab]);

  // Persist user progress and preferences locally
  useEffect(() => {
    saveState(state);
  }, [state]);

  const showToast = useCallback((message) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2400);
    return () => clearTimeout(t);
  }, [toast]);

  // Combine reusable demo stories with any stories added via the Journalist Studio
  const allStories = useMemo(() => {
    return [...(state.customStories || []), ...DEMO_STORIES];
  }, [state.customStories]);

  // Prioritise user interests while keeping all 5 topics reachable
  const prioritisedStories = useMemo(() => {
    const withScore = allStories.map((s, idx) => ({
      story: s,
      score: state.interests.includes(s.category) ? 1 : 0,
      idx,
    }));
    withScore.sort((a, b) => b.score - a.score || a.idx - b.idx);
    return withScore.map((item) => item.story);
  }, [allStories, state.interests]);

  const filteredStories = useMemo(() => {
    if (selectedTopic === 'All') return prioritisedStories;
    if (selectedTopic === 'For You') {
      const matched = prioritisedStories.filter((s) => state.interests.includes(s.category));
      return matched.length > 0 ? matched : prioritisedStories;
    }
    return prioritisedStories.filter((s) => s.category === selectedTopic);
  }, [prioritisedStories, selectedTopic, state.interests]);

  const exploredStories = useMemo(
    () => allStories.filter((s) => state.exploredIds.includes(s.id)),
    [allStories, state.exploredIds]
  );

  const totalReadTime = useMemo(
    () => filteredStories.reduce((sum, s) => sum + (s.readMinutes || 2), 0),
    [filteredStories]
  );

  const exploredCount = exploredStories.length;
  const totalStories = allStories.length;
  const progressPct = totalStories > 0 ? Math.round((exploredCount / totalStories) * 100) : 0;

  const markExplored = useCallback((storyId) => {
    setState((prev) => {
      if (prev.exploredIds.includes(storyId)) return prev;
      return { ...prev, exploredIds: [...prev.exploredIds, storyId] };
    });
  }, []);

  const toggleSave = useCallback(
    (storyId) => {
      setState((prev) => {
        const exists = prev.savedIds.includes(storyId);
        const savedIds = exists
          ? prev.savedIds.filter((id) => id !== storyId)
          : [...prev.savedIds, storyId];
        showToast(exists ? 'Removed from saved' : 'Saved for later');
        return { ...prev, savedIds };
      });
    },
    [showToast]
  );

  const toggleInterest = useCallback((topicId) => {
    setState((prev) => {
      const exists = prev.interests.includes(topicId);
      const next = exists
        ? prev.interests.filter((id) => id !== topicId)
        : [...prev.interests, topicId];
      return { ...prev, interests: next };
    });
  }, []);

  const handleAnswerQuiz = useCallback((storyId, optionIdx) => {
    setState((prev) => ({
      ...prev,
      quizAnswers: { ...prev.quizAnswers, [storyId]: optionIdx },
    }));
  }, []);

  const handleVotePoll = useCallback((storyId, optionIdx) => {
    setState((prev) => ({
      ...prev,
      pollVotes: { ...prev.pollVotes, [storyId]: optionIdx },
    }));
  }, []);

  const handleDailyQuizAnswer = useCallback((questionId, optionIdx) => {
    setState((prev) => ({
      ...prev,
      dailyQuizAnswers: { ...prev.dailyQuizAnswers, [questionId]: optionIdx },
    }));
  }, []);

  const handleMarkPrevRead = useCallback((storyId) => {
    setState((prev) => {
      if (prev.prevUpdatesRead.includes(storyId)) return prev;
      return { ...prev, prevUpdatesRead: [...prev.prevUpdatesRead, storyId] };
    });
  }, []);

  const handleAddCustomStory = useCallback(
    (story) => {
      setState((prev) => ({
        ...prev,
        customStories: [story, ...(prev.customStories || [])],
      }));
      setActiveTab('home');
      setSelectedTopic('All');
      showToast('Demo story published to feed!');
    },
    [showToast]
  );

  const handlePopulateDemoRecap = useCallback(() => {
    setState((prev) => ({
      ...prev,
      exploredIds: allStories.slice(0, 4).map((s) => s.id),
      quizAnswers: {
        'money-first-paycheque': 1,
        'education-micro-projects': 1,
      },
      pollVotes: {
        'tech-ai-study-buddies': 0,
      },
      crosswordSolved: true,
    }));
    setActiveTab('recap');
    showToast('Loaded populated demo recap');
  }, [allStories, showToast]);

  const handleResetDemo = useCallback(() => {
    setState({ ...DEFAULT_STATE });
    setSelectedTopic('All');
    setActiveTab('home');
    showToast('Demo progress reset');
  }, [showToast]);

  const nextStoryForViewer = useMemo(() => {
    if (!activeStory) return null;
    const list = prioritisedStories;
    const idx = list.findIndex((s) => s.id === activeStory.id);
    if (idx === -1 || idx >= list.length - 1) return null;
    return list[idx + 1];
  }, [activeStory, prioritisedStories]);

  const leadStory = filteredStories[0];
  const restStories = filteredStories.slice(1);
  const greeting = getGreetingByHour();

  return (
    <>
      <div className="grain-overlay" aria-hidden="true" />

      <div className="desktop-stage">
        {/* Desktop Presenter Rail (hidden cleanly on mobile viewports) */}
        <aside className="desktop-rail" aria-label="Prototype presentation controls">
          <div>
            <BrandLogo />
            <h2 className="rail-title">
              Daily news,
              <br />
              <span>remixed</span> for
              <br />
              young SG.
            </h2>
            <p className="rail-desc">
              A mobile-first SPH × Google prototype built around five bite-sized story cards,
              interactive checks, a Singapore mini crossword, and a shareable Wrapped-style recap.
            </p>

            <div className="rail-actions">
              <button
                type="button"
                className="rail-btn rail-btn--primary"
                onClick={() => {
                  if (prioritisedStories[0]) setActiveStory(prioritisedStories[0]);
                }}
              >
                <span>Launch Story Experience</span>
                <ArrowRight size={17} />
              </button>
              <button
                type="button"
                className="rail-btn"
                onClick={() => setStudioOpen(true)}
              >
                <span>Journalist Story Studio</span>
                <FileCode2 size={17} color="#C7F464" />
              </button>
              <button
                type="button"
                className="rail-btn"
                onClick={handlePopulateDemoRecap}
              >
                <span>Preview Full Daily Recap</span>
                <Sparkles size={17} color="#C7F464" />
              </button>
              <button
                type="button"
                className="rail-btn"
                onClick={handleResetDemo}
              >
                <span>Reset Demo State</span>
                <RotateCcw size={16} />
              </button>
            </div>
          </div>

          <div className="rail-footnote">
            <strong>Transparency Note</strong>
            All news briefs, poll distributions, and follow-up updates in this prototype are
            clearly labelled demonstration content with no fabricated real-world statistics.
            <div className="rail-keys" aria-label="Keyboard shortcuts">
              <span className="kbd">← → slides</span>
              <span className="kbd">Esc close</span>
              <span className="kbd">Type in Mini</span>
            </div>
          </div>
        </aside>

        {/* Primary Mobile-First App Shell */}
        <main className="app-shell">
          <div className="app-scroll" ref={scrollRef}>
            {/* Persistent Top Header */}
            <header className="top-header">
              <button
                type="button"
                onClick={() => setActiveTab('home')}
                aria-label="Go to SPH Daily Mix home"
                style={{ textAlign: 'left' }}
              >
                <BrandLogo compact={activeTab !== 'home'} />
              </button>

              <div className="header-actions">
                <span className="demo-chip demo-chip--lime">Demo</span>
                <button
                  type="button"
                  className="icon-circle-btn"
                  onClick={() => setStudioOpen(true)}
                  aria-label="Open Journalist Story Studio"
                  title="Journalist Story Studio"
                >
                  <FileCode2 size={17} />
                </button>
                <button
                  type="button"
                  className="icon-circle-btn"
                  onClick={() => setActiveTab('you')}
                  aria-label="Personalise topics"
                  title="Personalise topics"
                >
                  <SlidersHorizontal size={17} />
                </button>
              </div>
            </header>

            {/* ================= HOME TAB ================= */}
            {activeTab === 'home' && (
              <>
                <section className="greeting-block">
                  <div className="greeting-meta">
                    <span className="greeting-date">{formatSgDate()} · Singapore</span>
                    <span className="mono-label" style={{ color: 'var(--lime)' }}>
                      {allStories.length} picks
                    </span>
                  </div>
                  <h1 className="greeting-title">
                    {greeting}, <span className="accent">{state.userName || 'Friend'}</span>
                  </h1>
                  <p className="greeting-subtitle">
                    <span className="meta-inline" style={{ color: 'var(--text-muted)' }}>
                      <Clock size={14} color="#C7F464" /> ~{totalReadTime} min full briefing
                    </span>
                    <span style={{ opacity: 0.4 }}>·</span>
                    <span>Sample demo edition</span>
                  </p>
                </section>

                {/* Daily Progress Banner */}
                <section className="progress-banner" aria-label="Daily reading progress">
                  <ProgressRing current={exploredCount} total={totalStories} />
                  <div className="progress-info">
                    <div className="progress-top">
                      <span className="progress-label">
                        {exploredCount === totalStories
                          ? 'Daily mix complete!'
                          : exploredCount === 0
                            ? 'Your daily briefing'
                            : `${exploredCount} of ${totalStories} explored`}
                      </span>
                      <span className="mono-label" style={{ color: 'var(--lime)', fontSize: '0.66rem' }}>
                        {progressPct}%
                      </span>
                    </div>
                    <p className="progress-sub">
                      {exploredCount === 0
                        ? 'Tap any story to begin your 6-card brief.'
                        : exploredCount === totalStories
                          ? 'Your shareable recap card is ready.'
                          : 'Keep going to unlock your full Wrapped card.'}
                    </p>
                    <div className="progress-bar-track">
                      <div className="progress-bar-fill" style={{ width: `${progressPct}%` }} />
                    </div>
                  </div>
                  {exploredCount > 0 && (
                    <button
                      type="button"
                      className="recap-nudge-btn"
                      onClick={() => setActiveTab('recap')}
                    >
                      Recap
                    </button>
                  )}
                </section>

                {/* Topic Filter Pills */}
                <div className="filter-row" role="tablist" aria-label="Filter stories by topic">
                  {['All', 'For You', ...TOPICS.map((t) => t.id)].map((topicId) => {
                    const active = selectedTopic === topicId;
                    const meta = TOPIC_MAP[topicId];
                    return (
                      <button
                        key={topicId}
                        type="button"
                        role="tab"
                        id={`filter-${topicId.toLowerCase().replace(/\s+/g, '-')}`}
                        aria-selected={active}
                        className={`filter-chip ${active ? 'filter-chip--active' : ''}`}
                        onClick={() => setSelectedTopic(topicId)}
                      >
                        {meta && (
                          <span
                            className="filter-chip-dot"
                            style={{ background: active ? 'var(--bg-navy)' : meta.color }}
                          />
                        )}
                        <span>{topicId}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Featured Lead Story */}
                {leadStory && (
                  <section className="section" style={{ marginTop: 18 }}>
                    <div className="section-head">
                      <h2 className="section-title">
                        {selectedTopic === 'All' ? "Today's Mix" : `${selectedTopic} Picks`}
                      </h2>
                      <button
                        type="button"
                        className="section-link"
                        onClick={() => setActiveTab('you')}
                      >
                        Tune topics <SlidersHorizontal size={13} />
                      </button>
                    </div>

                    <HeroStoryCard
                      story={leadStory}
                      isExplored={state.exploredIds.includes(leadStory.id)}
                      isSaved={state.savedIds.includes(leadStory.id)}
                      isMatched={state.interests.includes(leadStory.category)}
                      onOpen={setActiveStory}
                      onToggleSave={toggleSave}
                    />
                  </section>
                )}

                {/* Remaining Recommended Stories */}
                {restStories.length > 0 && (
                  <section className="section">
                    <div className="section-head">
                      <h2 className="section-title">Up Next</h2>
                      <span className="mono-label" style={{ color: 'var(--text-muted)' }}>
                        {restStories.length} more
                      </span>
                    </div>
                    <div className="story-list">
                      {restStories.map((story, idx) => (
                        <StoryRowCard
                          key={story.id}
                          story={story}
                          indexLabel={`0${idx + 2}`}
                          isExplored={state.exploredIds.includes(story.id)}
                          isSaved={state.savedIds.includes(story.id)}
                          isMatched={state.interests.includes(story.category)}
                          onOpen={setActiveStory}
                          onToggleSave={toggleSave}
                        />
                      ))}
                    </div>
                  </section>
                )}

                {/* Previously On Updates Section */}
                <PreviouslyOn
                  exploredStories={exploredStories}
                  prevUpdatesRead={state.prevUpdatesRead}
                  onMarkRead={handleMarkPrevRead}
                  onOpenStory={setActiveStory}
                />

                {/* Daily Puzzles & Quick Play Teaser */}
                <section className="section">
                  <div className="section-head">
                    <h2 className="section-title">Take a 1-min break</h2>
                  </div>
                  <div className="play-promo-grid">
                    <button
                      type="button"
                      className="play-promo-card play-promo-card--lime"
                      onClick={() => {
                        setPlayMode('crossword');
                        setActiveTab('play');
                      }}
                    >
                      <div className="play-promo-icon">
                        <Grid2x2 size={20} />
                      </div>
                      <div>
                        <div className="play-promo-title">SG Daily Mini</div>
                        <div className="play-promo-sub">
                          {state.crosswordSolved ? 'Solved today ★' : '5×5 crossword'}
                        </div>
                      </div>
                    </button>

                    <button
                      type="button"
                      className="play-promo-card"
                      onClick={() => {
                        setPlayMode('quiz');
                        setActiveTab('play');
                      }}
                    >
                      <div className="play-promo-icon">
                        <HelpCircle size={20} />
                      </div>
                      <div>
                        <div className="play-promo-title">Rapid Quiz</div>
                        <div className="play-promo-sub">3 SG news checks</div>
                      </div>
                    </button>
                  </div>
                </section>
              </>
            )}

            {/* ================= PLAY TAB ================= */}
            {activeTab === 'play' && (
              <div style={{ padding: '0 20px', marginTop: 8 }}>
                <span className="mono-label" style={{ color: 'var(--lime)' }}>
                  Interactive Desk · Demo
                </span>
                <h1 className="greeting-title" style={{ fontSize: '1.75rem', marginTop: 4 }}>
                  Play today&apos;s mix
                </h1>

                <div className="segmented-tabs" role="tablist" aria-label="Choose interactive game">
                  <button
                    type="button"
                    role="tab"
                    id="play-tab-crossword"
                    aria-selected={playMode === 'crossword'}
                    className={`segmented-tab ${playMode === 'crossword' ? 'segmented-tab--active' : ''}`}
                    onClick={() => setPlayMode('crossword')}
                  >
                    SG Mini Crossword
                  </button>
                  <button
                    type="button"
                    role="tab"
                    id="play-tab-quiz"
                    aria-selected={playMode === 'quiz'}
                    className={`segmented-tab ${playMode === 'quiz' ? 'segmented-tab--active' : ''}`}
                    onClick={() => setPlayMode('quiz')}
                  >
                    Rapid Quiz (3)
                  </button>
                </div>

                {playMode === 'crossword' ? (
                  <MiniCrossword
                    savedGrid={state.crosswordGrid}
                    solved={state.crosswordSolved}
                    onSaveGrid={(grid) => setState((prev) => ({ ...prev, crosswordGrid: grid }))}
                    onMarkSolved={(val) => setState((prev) => ({ ...prev, crosswordSolved: val }))}
                    onNotify={showToast}
                  />
                ) : (
                  <DailyQuiz
                    answers={state.dailyQuizAnswers}
                    onAnswer={handleDailyQuizAnswer}
                    onReset={() => {
                      setState((prev) => ({ ...prev, dailyQuizAnswers: {} }));
                      showToast('Quiz cleared');
                    }}
                  />
                )}
              </div>
            )}

            {/* ================= RECAP TAB ================= */}
            {activeTab === 'recap' && (
              <DailyRecap
                userName={state.userName}
                stories={allStories}
                exploredIds={state.exploredIds}
                quizAnswers={state.quizAnswers}
                pollVotes={state.pollVotes}
                dailyQuizAnswers={state.dailyQuizAnswers}
                crosswordSolved={state.crosswordSolved}
                onStartExploring={() => setActiveTab('home')}
                onNotify={showToast}
              />
            )}

            {/* ================= YOU / PERSONALISE TAB ================= */}
            {activeTab === 'you' && (
              <PersonaliseView
                userName={state.userName}
                interests={state.interests}
                stories={allStories}
                exploredIds={state.exploredIds}
                savedIds={state.savedIds}
                onChangeName={(name) => setState((prev) => ({ ...prev, userName: name }))}
                onToggleInterest={toggleInterest}
                onOpenStory={setActiveStory}
                onToggleSave={toggleSave}
                onOpenStudio={() => setStudioOpen(true)}
                onPopulateDemoRecap={handlePopulateDemoRecap}
                onResetDemo={handleResetDemo}
              />
            )}
          </div>

          <BottomNav
            activeTab={activeTab}
            onChange={setActiveTab}
            showRecapDot={exploredCount > 0}
          />

          {/* Feedback Toast anchored cleanly inside the mobile app shell */}
          {toast && (
            <div className="toast" role="status" aria-live="polite">
              {toast}
            </div>
          )}
        </main>
      </div>

      {/* Full-Screen Vertical Story Viewer */}
      {activeStory && (
        <StoryViewer
          story={activeStory}
          nextStory={nextStoryForViewer}
          isSaved={state.savedIds.includes(activeStory.id)}
          quizAnswer={state.quizAnswers[activeStory.id]}
          pollVote={state.pollVotes[activeStory.id]}
          onClose={() => setActiveStory(null)}
          onComplete={markExplored}
          onToggleSave={toggleSave}
          onAnswerQuiz={handleAnswerQuiz}
          onVotePoll={handleVotePoll}
          onOpenNextStory={(next) => setActiveStory(next)}
          onOpenRecap={() => setActiveTab('recap')}
          onNotify={showToast}
        />
      )}

      {/* Journalist Story Template Studio Modal */}
      {studioOpen && (
        <StoryStudioModal
          onClose={() => setStudioOpen(false)}
          onAddStory={handleAddCustomStory}
        />
      )}
    </>
  );
}
