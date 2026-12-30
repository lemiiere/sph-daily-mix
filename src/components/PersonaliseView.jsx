import { Bookmark, Check, Clock, FileCode2, RotateCcw, Sparkles } from 'lucide-react';
import { TOPICS } from '../data/stories';
import { StoryRowCard } from './StoryCard';

export function PersonaliseView({
  userName,
  interests,
  stories,
  exploredIds,
  savedIds,
  onChangeName,
  onToggleInterest,
  onOpenStory,
  onToggleSave,
  onOpenStudio,
  onPopulateDemoRecap,
  onResetDemo,
}) {
  const savedStories = stories.filter((s) => savedIds.includes(s.id));
  const exploredStories = stories.filter((s) => exploredIds.includes(s.id));
  const matchedStories = stories.filter((s) => interests.includes(s.category));

  return (
    <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 18, marginTop: 8 }}>
      <div>
        <span className="mono-label" style={{ color: 'var(--lime)' }}>
          Personalise your mix
        </span>
        <h1 className="greeting-title" style={{ fontSize: '1.75rem', marginTop: 4 }}>
          Tune what shows up
        </h1>
      </div>

      {/* Name input */}
      <div className="panel-card">
        <label className="field-label" htmlFor="reader-name-input" style={{ marginTop: 0 }}>
          Display name for greeting &amp; recap
        </label>
        <input
          id="reader-name-input"
          className="input-field"
          type="text"
          maxLength={24}
          value={userName}
          onChange={(e) => onChangeName(e.target.value)}
          placeholder="Your first name"
        />

        <span className="field-label" style={{ marginTop: 18 }}>
          Your topics ({interests.length} selected)
        </span>
        <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
          Your home feed prioritises stories matching these interests.
        </p>

        <div className="interest-grid">
          {TOPICS.map((topic) => {
            const selected = interests.includes(topic.id);
            return (
              <button
                key={topic.id}
                type="button"
                id={`interest-pill-${topic.id.toLowerCase()}`}
                className={`interest-pill ${selected ? 'interest-pill--selected' : ''}`}
                onClick={() => onToggleInterest(topic.id)}
                aria-pressed={selected}
              >
                {selected ? (
                  <Check size={15} strokeWidth={3} />
                ) : (
                  <span style={{ width: 8, height: 8, borderRadius: '50%', background: topic.color }} />
                )}
                <span>{topic.label}</span>
              </button>
            );
          })}
        </div>

        <p style={{ marginTop: 12, fontSize: '0.78rem', color: 'var(--lime)', fontFamily: 'var(--font-mono)' }}>
          {matchedStories.length} {matchedStories.length === 1 ? 'story matches' : 'stories match'} your current picks
        </p>
      </div>

      {/* Saved Stories */}
      <section>
        <div className="section-head">
          <h2 className="section-title" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <Bookmark size={18} color="#C7F464" /> Saved Stories
          </h2>
          <span className="demo-chip">{savedStories.length}</span>
        </div>

        {savedStories.length === 0 ? (
          <div className="empty-state">
            Tap the bookmark icon on any story card to keep it handy here.
          </div>
        ) : (
          <div className="story-list">
            {savedStories.map((story) => (
              <StoryRowCard
                key={story.id}
                story={story}
                isExplored={exploredIds.includes(story.id)}
                isSaved
                isMatched={interests.includes(story.category)}
                onOpen={onOpenStory}
                onToggleSave={onToggleSave}
              />
            ))}
          </div>
        )}
      </section>

      {/* Recently Explored */}
      <section>
        <div className="section-head">
          <h2 className="section-title" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <Clock size={18} color="#6CE5E8" /> Recently Explored
          </h2>
          <span className="demo-chip">{exploredStories.length}</span>
        </div>

        {exploredStories.length === 0 ? (
          <div className="empty-state">
            Stories you open and read will appear here automatically.
          </div>
        ) : (
          <div className="story-list">
            {exploredStories.map((story) => (
              <StoryRowCard
                key={story.id}
                story={story}
                isExplored
                isSaved={savedIds.includes(story.id)}
                isMatched={interests.includes(story.category)}
                onOpen={onOpenStory}
                onToggleSave={onToggleSave}
              />
            ))}
          </div>
        )}
      </section>

      {/* Presenter & Journalist Template Toolkit */}
      <div className="panel-card" style={{ borderColor: 'rgba(199, 244, 100, 0.28)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
          <span className="mono-label" style={{ color: 'var(--lime)' }}>
            Presenter &amp; Newsroom Tools
          </span>
          <span className="demo-chip">Proto</span>
        </div>
        <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginBottom: 14 }}>
          Demonstrate how SPH journalists plug stories into reusable templates, or reset/preview states cleanly during your pitch.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
          <button type="button" className="pill-btn pill-btn--lime" onClick={onOpenStudio} id="open-studio-btn">
            <FileCode2 size={15} /> Open Journalist Story Studio
          </button>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            <button type="button" className="pill-btn" onClick={onPopulateDemoRecap} id="demo-fill-recap-btn">
              <Sparkles size={14} /> Preview Full Recap
            </button>
            <button type="button" className="pill-btn" onClick={onResetDemo} id="demo-reset-btn">
              <RotateCcw size={14} /> Reset Demo Data
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
