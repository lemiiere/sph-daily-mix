import { Bookmark, Check, Clock, Play } from 'lucide-react';
import { TOPIC_MAP } from '../data/stories';

export function HeroStoryCard({ story, isExplored, isSaved, isMatched, onOpen, onToggleSave }) {
  const topic = TOPIC_MAP[story.category] || { color: '#C7F464', bg: '#132A1F' };

  return (
    <article
      className="hero-story-card"
      onClick={() => onOpen(story)}
      role="button"
      tabIndex={0}
      id={`hero-story-${story.id}`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen(story);
        }
      }}
    >
      <img
        className="hero-story-img"
        src={story.image}
        alt={`${story.category} editorial illustration`}
        onError={(e) => {
          e.currentTarget.style.opacity = '0';
        }}
      />
      <div className="hero-story-scrim" aria-hidden="true" />

      <div className="hero-story-top">
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
          <span className="story-cat-pill">
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: '50%',
                background: topic.color,
              }}
            />
            {story.category}
          </span>
          {story.isDemo && <span className="demo-chip">Demo</span>}
          {isMatched && <span className="demo-chip demo-chip--lime">For You</span>}
        </div>

        <button
          type="button"
          className={`story-ctrl-btn ${isSaved ? 'story-ctrl-btn--active' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleSave(story.id);
          }}
          aria-label={isSaved ? 'Remove bookmark' : 'Save story'}
        >
          <Bookmark size={16} fill={isSaved ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="hero-story-bottom">
        <div className="hero-story-kicker">
          {isExplored ? '✓ Explored • ' : 'Lead Pick • '}
          {story.kicker}
        </div>
        <h2 className="hero-story-title">{story.title}</h2>
        <p className="hero-story-summary">{story.summary}</p>

        <div className="hero-story-footer">
          <span className="meta-inline">
            <Clock size={14} /> {story.readMinutes} min story
          </span>
          <span className="tap-cta-pill">
            <Play size={13} fill="currentColor" /> {isExplored ? 'Replay' : 'Tap to explore'}
          </span>
        </div>
      </div>
    </article>
  );
}

export function StoryRowCard({ story, indexLabel, isExplored, isSaved, isMatched, onOpen, onToggleSave }) {
  const topic = TOPIC_MAP[story.category] || { color: '#C7F464', bg: '#132A1F' };

  return (
    <article
      className="story-row-card"
      id={`story-card-${story.id}`}
      onClick={() => onOpen(story)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen(story);
        }
      }}
    >
      <div className="story-row-thumb" style={{ background: topic.bg }}>
        <img
          src={story.image}
          alt={`${story.category} illustration`}
          loading="lazy"
          style={{ objectPosition: 'center 22%' }}
          onError={(e) => {
            e.currentTarget.style.opacity = '0';
          }}
        />
        {isExplored && (
          <span className="explored-badge" title="Explored" style={{ zIndex: 2 }}>
            <Check size={13} strokeWidth={3} />
          </span>
        )}
      </div>

      <div className="story-row-body">
        <div>
          <div className="story-row-meta">
            <span className="cat-text-tag" style={{ color: topic.color }}>
              {indexLabel ? `${indexLabel} · ` : ''}
              {story.category}
            </span>
            <div style={{ display: 'flex', gap: '5px', alignItems: 'center' }}>
              {isMatched && <span className="match-badge">Match</span>}
              <span className="demo-chip" style={{ padding: '2px 7px', fontSize: '0.56rem' }}>
                Demo
              </span>
            </div>
          </div>
          <h3 className="story-row-title">{story.title}</h3>
        </div>

        <div className="story-row-foot">
          <span className="meta-inline" style={{ color: 'var(--text-muted)', fontSize: '0.68rem' }}>
            <Clock size={12} /> {story.readMinutes} min · 6 slides
          </span>
          <button
            type="button"
            className={`bookmark-mini ${isSaved ? 'bookmark-mini--saved' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              onToggleSave(story.id);
            }}
            aria-label={isSaved ? 'Remove saved story' : 'Save story'}
          >
            <Bookmark size={14} fill={isSaved ? 'currentColor' : 'none'} />
          </button>
        </div>
      </div>
    </article>
  );
}
