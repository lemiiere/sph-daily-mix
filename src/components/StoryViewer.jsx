import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  CheckCircle2,
  ExternalLink,
  Pause,
  Play,
  Share2,
  Sparkles,
  X,
  XCircle,
} from 'lucide-react';
import { TOPIC_MAP } from '../data/stories';
import { InfographicBlock } from './InfographicBlock';

const TOTAL_SLIDES = 6;
const AUTO_ADVANCE_MS = 6500;

export function StoryViewer({
  story,
  nextStory,
  isSaved,
  quizAnswer,
  pollVote,
  onClose,
  onComplete,
  onToggleSave,
  onAnswerQuiz,
  onVotePoll,
  onOpenNextStory,
  onOpenRecap,
  onNotify,
}) {
  const [slide, setSlide] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);
  const [autoProgress, setAutoProgress] = useState(0);
  const touchStartRef = useRef({ x: 0, y: 0 });
  const stageRef = useRef(null);

  const topic = TOPIC_MAP[story.category] || { color: '#C7F464', bg: '#132A1F' };

  // Reset slide when switching to another story
  useEffect(() => {
    setSlide(0);
    setAutoProgress(0);
    setAutoPlay(false);
    if (stageRef.current) stageRef.current.scrollTop = 0;
  }, [story.id]);

  // Mark explored once user reaches slide 1 or later (or completes)
  useEffect(() => {
    if (slide >= 1) {
      onComplete(story.id);
    }
    if (stageRef.current) stageRef.current.scrollTop = 0;
    setAutoProgress(0);
  }, [slide, story.id, onComplete]);

  // Auto-advance timer (optional; off by default so presenters control pace)
  useEffect(() => {
    if (!autoPlay) return;
    const isInteractiveSlide = slide === 4;
    if (isInteractiveSlide || slide >= TOTAL_SLIDES - 1) {
      setAutoPlay(false);
      return;
    }

    const tick = 100;
    const timer = setInterval(() => {
      setAutoProgress((prev) => {
        const next = prev + (tick / AUTO_ADVANCE_MS) * 100;
        if (next >= 100) {
          setSlide((s) => Math.min(TOTAL_SLIDES - 1, s + 1));
          return 0;
        }
        return next;
      });
    }, tick);
    return () => clearInterval(timer);
  }, [autoPlay, slide]);

  // Keyboard navigation for laptop demos & accessibility
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setSlide((s) => Math.min(TOTAL_SLIDES - 1, s + 1));
      if (e.key === 'ArrowLeft') setSlide((s) => Math.max(0, s - 1));
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const goPrev = () => {
    if (slide > 0) setSlide(slide - 1);
  };

  const goNext = () => {
    if (slide < TOTAL_SLIDES - 1) {
      setSlide(slide + 1);
    } else if (nextStory) {
      onOpenNextStory(nextStory);
    } else {
      onClose();
      onOpenRecap();
    }
  };

  const handleTouchStart = (e) => {
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleTouchEnd = (e) => {
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  const handleShare = async () => {
    const text = `Check out "${story.title}" on SPH Daily Mix (prototype demo).`;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        onNotify('Story link text copied!');
      } else {
        onNotify('Ready to share!');
      }
    } catch {
      onNotify('Ready to share!');
    }
  };

  const interactive = story.interactive;
  const isQuiz = interactive?.type === 'quiz';
  const userChoice = isQuiz ? quizAnswer : pollVote;
  const hasAnswered = userChoice !== undefined && userChoice !== null;

  // Compute demo distribution with user's vote gently included
  const getPollDisplay = () => {
    const base = interactive?.sampleDistribution || [40, 30, 20, 10];
    return interactive.options.map((_, idx) => base[idx] ?? Math.round(100 / interactive.options.length));
  };

  return (
    <div className="story-viewer-backdrop" role="dialog" aria-modal="true" aria-label={story.title}>
      <button
        type="button"
        className="story-nav-arrow story-nav-arrow--left"
        onClick={goPrev}
        disabled={slide === 0}
        aria-label="Previous slide"
      >
        <ArrowLeft size={20} />
      </button>

      <div
        className="story-viewer-frame"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Background illustration (bright on cover, atmospheric backdrop on slides) */}
        <div className="story-slide-bg" aria-hidden="true">
          <img
            src={story.image}
            alt=""
            style={{
              filter: slide === 0 ? 'brightness(0.95)' : 'brightness(0.24) blur(10px)',
              transform: slide === 0 ? 'scale(1)' : 'scale(1.08)',
              transition: 'filter 0.35s ease, transform 0.5s ease',
            }}
          />
          <div
            className="story-slide-bg-scrim"
            style={{
              opacity: slide === 0 ? 1 : 0.85,
            }}
          />
        </div>

        {/* Top Chrome: segmented progress + controls */}
        <div className="story-top-chrome">
          <div className="story-progress-segments" role="tablist" aria-label="Story slides">
            {Array.from({ length: TOTAL_SLIDES }).map((_, idx) => {
              const done = idx < slide;
              const current = idx === slide;
              const width = done ? 100 : current ? (autoPlay ? autoProgress : 100) : 0;
              return (
                <div
                  key={idx}
                  className="story-segment"
                  onClick={() => setSlide(idx)}
                  role="tab"
                  aria-selected={current}
                  aria-label={`Slide ${idx + 1} of ${TOTAL_SLIDES}`}
                >
                  <div
                    className={`story-segment-fill ${done ? 'story-segment-fill--done' : ''}`}
                    style={{
                      width: `${width}%`,
                      opacity: current && !autoPlay ? 0.92 : 1,
                    }}
                  />
                </div>
              );
            })}
          </div>

          <div className="story-header-row">
            <div className="story-header-left">
              <span className="story-cat-pill" style={{ borderColor: `${topic.color}55` }}>
                <span style={{ width: 7, height: 7, borderRadius: '50%', background: topic.color }} />
                {story.category}
              </span>
              <span className="demo-chip" style={{ fontSize: '0.58rem' }}>
                Demo Brief
              </span>
            </div>

            <div className="story-header-right">
              <button
                type="button"
                className={`story-ctrl-btn ${autoPlay ? 'story-ctrl-btn--active' : ''}`}
                onClick={() => setAutoPlay((p) => !p)}
                aria-label={autoPlay ? 'Pause auto-advance' : 'Auto-advance slides'}
                title={autoPlay ? 'Pause auto-advance' : 'Auto-advance slides'}
              >
                {autoPlay ? <Pause size={14} /> : <Play size={14} />}
              </button>
              <button
                type="button"
                className={`story-ctrl-btn ${isSaved ? 'story-ctrl-btn--active' : ''}`}
                onClick={() => onToggleSave(story.id)}
                aria-label={isSaved ? 'Remove bookmark' : 'Bookmark story'}
              >
                <Bookmark size={15} fill={isSaved ? 'currentColor' : 'none'} />
              </button>
              <button
                type="button"
                className="story-ctrl-btn"
                onClick={handleShare}
                aria-label="Share story"
              >
                <Share2 size={15} />
              </button>
              <button
                type="button"
                id="story-close-btn"
                className="story-ctrl-btn"
                onClick={onClose}
                aria-label="Close story viewer"
              >
                <X size={17} />
              </button>
            </div>
          </div>
        </div>

        {/* Quick Left/Right tap zones (kept behind interactive buttons/content via z-index) */}
        <button
          type="button"
          className="story-tap-zone story-tap-zone--left"
          onClick={goPrev}
          aria-label="Tap previous slide"
          tabIndex={-1}
        />
        <button
          type="button"
          className="story-tap-zone story-tap-zone--right"
          onClick={goNext}
          aria-label="Tap next slide"
          tabIndex={-1}
        />

        {/* Slide Content */}
        <div className="story-slide-stage" ref={stageRef}>
          {slide === 0 && (
            <div className="story-slide-content" key="slide-0">
              <div className="story-cover-bottom">
                <div className="story-slide-eyebrow">
                  <span className="story-slide-num">01</span> {story.kicker} · {story.readMinutes} min
                </div>
                <h1 className="story-cover-title">{story.title}</h1>
                <p className="story-cover-lead">{story.summary}</p>
                <div className="story-swipe-hint">
                  <span>Tap or swipe for the 6-card brief</span>
                  <ArrowRight size={17} color="#C7F464" />
                </div>
              </div>
            </div>
          )}

          {slide === 1 && (
            <div className="story-slide-content" key="slide-1" style={{ justifyContent: 'center' }}>
              <div className="story-slide-eyebrow">
                <span className="story-slide-num">02</span> What&apos;s happening
              </div>
              <h2 className="story-headline-lg">{story.whatsHappening.headline}</h2>
              <p className="story-body-text">{story.whatsHappening.body}</p>

              <div className="story-bullet-list">
                {(story.whatsHappening.bullets || []).map((pt, idx) => (
                  <div key={idx} className="story-bullet-card">
                    <span className="story-bullet-index">{idx + 1}</span>
                    <span className="story-bullet-text">{pt}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {slide === 2 && (
            <div className="story-slide-content" key="slide-2" style={{ justifyContent: 'center' }}>
              <div className="story-slide-eyebrow">
                <span className="story-slide-num">03</span> Why it matters
              </div>
              <h2 className="story-headline-lg">{story.whyItMatters.headline}</h2>
              <p className="story-body-text">{story.whyItMatters.body}</p>

              <InfographicBlock infographic={story.whyItMatters.infographic} />
            </div>
          )}

          {slide === 3 && (
            <div className="story-slide-content" key="slide-3" style={{ justifyContent: 'center' }}>
              <div className="story-slide-eyebrow">
                <span className="story-slide-num">04</span> How it affects you
              </div>
              <h2 className="story-headline-lg">Everyday Singapore takeaway</h2>
              <p className="story-body-text" style={{ marginBottom: 4 }}>
                How this topic connects to daily life if you are studying, serving NS, interning, or starting out.
              </p>

              <div className="impact-grid">
                {(story.howItAffectsYou || []).map((item, idx) => (
                  <div key={idx} className="impact-card">
                    <div className="impact-card-head">
                      <Sparkles size={16} />
                      <span>{item.area}</span>
                    </div>
                    <p className="impact-card-body">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {slide === 4 && interactive && (
            <div className="story-slide-content" key="slide-4" style={{ justifyContent: 'center' }}>
              <div className="story-slide-eyebrow">
                <span className="story-slide-num">05</span> {isQuiz ? 'Quick Check Quiz' : 'Interactive Poll'}
              </div>
              <h2 className="story-headline-lg">{interactive.prompt}</h2>

              <div className="interactive-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="mono-label" style={{ color: 'var(--text-muted)' }}>
                    {isQuiz ? 'Tap one answer to reveal' : 'Tap to vote · illustrative preview'}
                  </span>
                  <span className="demo-chip">Demo</span>
                </div>

                <div className="interactive-options">
                  {interactive.options.map((opt, idx) => {
                    const selected = userChoice === idx;
                    const isCorrect = isQuiz && idx === interactive.correctIndex;
                    const isWrong = isQuiz && hasAnswered && selected && !isCorrect;
                    const pollPct = !isQuiz && hasAnswered ? getPollDisplay()[idx] : 0;

                    let stateClass = '';
                    if (hasAnswered) {
                      if (isQuiz) {
                        if (isCorrect) stateClass = 'option-btn--correct';
                        else if (isWrong) stateClass = 'option-btn--wrong';
                      } else if (selected) {
                        stateClass = 'option-btn--selected';
                      }
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        className={`option-btn ${stateClass}`}
                        onClick={() =>
                          isQuiz ? onAnswerQuiz(story.id, idx) : onVotePoll(story.id, idx)
                        }
                        id={`story-opt-${idx}`}
                      >
                        {!isQuiz && hasAnswered && (
                          <span
                            className="option-fill-bar"
                            style={{
                              width: `${pollPct}%`,
                              background: selected ? 'rgba(199, 244, 100, 0.25)' : 'rgba(245, 240, 230, 0.08)',
                            }}
                          />
                        )}
                        <span className="option-inner">
                          <span>{opt}</span>
                          {isQuiz && hasAnswered && isCorrect && (
                            <CheckCircle2 size={18} color="#7BF0A6" style={{ flexShrink: 0 }} />
                          )}
                          {isWrong && (
                            <XCircle size={18} color="#FF7A8A" style={{ flexShrink: 0 }} />
                          )}
                          {!isQuiz && hasAnswered && (
                            <span
                              style={{
                                fontFamily: 'var(--font-mono)',
                                fontSize: '0.78rem',
                                fontWeight: 700,
                                color: selected ? 'var(--lime)' : 'var(--cream-soft)',
                              }}
                            >
                              {pollPct}%
                            </span>
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {hasAnswered && (
                  <div className="explanation-box">
                    <strong>
                      {isQuiz
                        ? userChoice === interactive.correctIndex
                          ? 'Spot on!'
                          : 'Good guess — here is why'
                        : 'Thanks for weighing in!'}
                    </strong>
                    <span>{interactive.explanation}</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {slide === 5 && (
            <div className="story-slide-content" key="slide-5" style={{ justifyContent: 'center' }}>
              <div className="story-slide-eyebrow">
                <span className="story-slide-num">06</span> What&apos;s next
              </div>
              <h2 className="story-headline-lg">Keep this on your radar</h2>

              <div className="timeline-list">
                {(story.whatsNext?.timeline || []).map((item, idx) => (
                  <div key={idx} className="timeline-item">
                    <span className="timeline-dot" aria-hidden="true" />
                    <div>
                      <div className="timeline-when">{item.when}</div>
                      <p className="timeline-what">{item.what}</p>
                    </div>
                  </div>
                ))}
              </div>

              {story.whatsNext?.sourceUrl && (
                <a
                  href={story.whatsNext.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="source-link-card"
                >
                  <div>
                    <div className="mono-label" style={{ color: 'var(--lime)', marginBottom: 3 }}>
                      Original Publication Link (Demo)
                    </div>
                    <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--cream)' }}>
                      {story.whatsNext.sourceLabel}
                    </div>
                  </div>
                  <ExternalLink size={18} color="#C7F464" style={{ flexShrink: 0 }} />
                </a>
              )}

              <div
                style={{
                  marginTop: 18,
                  padding: '14px 16px',
                  borderRadius: '18px',
                  background: 'rgba(199, 244, 100, 0.1)',
                  border: '1px solid rgba(199, 244, 100, 0.28)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                }}
              >
                <div
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: '50%',
                    background: 'var(--lime)',
                    color: 'var(--bg-navy)',
                    display: 'grid',
                    placeItems: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Check size={16} strokeWidth={3} />
                </div>
                <span style={{ fontSize: '0.85rem', color: 'var(--cream)' }}>
                  Added to your <strong>Daily Recap</strong> &amp; <strong>Previously on</strong> updates.
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Navigation Bar */}
        <div className="story-bottom-bar">
          <button
            type="button"
            className="story-step-btn story-step-btn--ghost"
            onClick={goPrev}
            disabled={slide === 0}
            id="story-prev-btn"
          >
            <ArrowLeft size={16} /> Back
          </button>

          <span className="mono-label" style={{ color: 'var(--text-muted)', fontSize: '0.68rem' }}>
            {slide + 1} / {TOTAL_SLIDES}
          </span>

          <button
            type="button"
            className="story-step-btn story-step-btn--primary"
            onClick={goNext}
            id="story-next-btn"
          >
            {slide < TOTAL_SLIDES - 1 ? (
              <>
                Next <ArrowRight size={16} />
              </>
            ) : nextStory ? (
              <>
                Next story <ArrowRight size={16} />
              </>
            ) : (
              <>
                See Recap <Sparkles size={16} />
              </>
            )}
          </button>
        </div>
      </div>

      <button
        type="button"
        className="story-nav-arrow story-nav-arrow--right"
        onClick={goNext}
        aria-label="Next slide"
      >
        <ArrowRight size={20} />
      </button>
    </div>
  );
}
