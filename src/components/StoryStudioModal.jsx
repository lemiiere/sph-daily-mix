import { useState } from 'react';
import { FileCode2, Plus, X } from 'lucide-react';
import { IMAGE_BY_CATEGORY, STORY_TEMPLATE_SCHEMA, TOPICS } from '../data/stories';

export function StoryStudioModal({ onClose, onAddStory }) {
  const [tab, setTab] = useState('compose');
  const [category, setCategory] = useState('Lifestyle');
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [happening, setHappening] = useState('');
  const [sgTakeaway, setSgTakeaway] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !summary.trim()) {
      setError('Add both a headline and short teaser to publish your demo card.');
      return;
    }

    const newStory = {
      id: `custom-${Date.now()}`,
      category,
      readMinutes: 2,
      isDemo: true,
      kicker: 'Studio Draft',
      title: title.trim(),
      summary: summary.trim(),
      image: IMAGE_BY_CATEGORY[category] || IMAGE_BY_CATEGORY.Lifestyle,
      whatsHappening: {
        headline: title.trim(),
        body: happening.trim() || summary.trim(),
        bullets: [
          'Created live inside the SPH Daily Mix template studio.',
          'Automatically inherits the 6-card vertical swipe format.',
          'Labelled clearly as demonstration content.',
        ],
      },
      whyItMatters: {
        headline: 'Consistent template, faster publishing',
        body: 'Journalists fill structured fields once and Daily Mix handles visual rhythm, progress indicators, and mobile ergonomics.',
        infographic: {
          type: 'flow',
          title: 'Reusable Story Pipeline (Demo)',
          steps: [
            { num: '1', title: 'Draft structured copy', desc: 'Headline, teaser, what happened, SG lens.' },
            { num: '2', title: 'Attach visual block', desc: 'Pick an editorial art asset or explainer chart.' },
            { num: '3', title: 'Publish to Daily Mix', desc: 'Instantly playable across mobile story cards.' },
          ],
        },
      },
      howItAffectsYou: [
        {
          area: 'Everyday Singapore Angle',
          detail: sgTakeaway.trim() || 'Connects directly to young Singaporeans aged 18–24 with scannable cards.',
        },
      ],
      interactive: {
        type: 'poll',
        prompt: 'Would you share a quick explainer like this with friends?',
        options: ['Definitely', 'Maybe if relevant', 'Prefer deep-dive articles'],
        sampleDistribution: [52, 33, 15],
        explanation: 'Demo poll attached automatically by the reusable story template.',
      },
      whatsNext: {
        timeline: [{ when: 'Next edition', what: 'Update this story card to surface inside "Previously on".' }],
        sourceLabel: 'The Straits Times — Homepage (sample placeholder)',
        sourceUrl: 'https://www.straitstimes.com',
      },
      previouslyOn: {
        tag: 'Studio update',
        update: 'Draft added live during your interactive presentation.',
      },
    };

    onAddStory(newStory);
    onClose();
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="SPH Journalist Story Studio">
      <div className="modal-sheet">
        <div className="modal-head">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div className="brand-mark" style={{ width: 32, height: 32, fontSize: '0.85rem' }}>
              <FileCode2 size={16} />
            </div>
            <div>
              <h2 className="display-font" style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--cream)' }}>
                Journalist Story Studio
              </h2>
              <span className="mono-label" style={{ color: 'var(--text-muted)', fontSize: '0.62rem' }}>
                Reusable Template Preview (Demo)
              </span>
            </div>
          </div>
          <button type="button" className="icon-circle-btn" onClick={onClose} aria-label="Close studio">
            <X size={17} />
          </button>
        </div>

        <div className="segmented-tabs" role="tablist" aria-label="Story studio mode" style={{ marginTop: 6, marginBottom: 12 }}>
          <button
            type="button"
            role="tab"
            id="studio-tab-compose"
            aria-selected={tab === 'compose'}
            className={`segmented-tab ${tab === 'compose' ? 'segmented-tab--active' : ''}`}
            onClick={() => setTab('compose')}
          >
            Compose Story
          </button>
          <button
            type="button"
            role="tab"
            id="studio-tab-schema"
            aria-selected={tab === 'schema'}
            className={`segmented-tab ${tab === 'schema' ? 'segmented-tab--active' : ''}`}
            onClick={() => setTab('schema')}
          >
            JSON Template
          </button>
        </div>

        {tab === 'compose' ? (
          <form onSubmit={handleSubmit}>
            <p style={{ fontSize: '0.83rem', color: 'var(--text-muted)' }}>
              Test how quickly an SPH editor can spin up a swipeable 6-slide Daily Mix story card live in your feed.
            </p>

            <label className="field-label" htmlFor="studio-cat">
              Category
            </label>
            <select
              id="studio-cat"
              className="input-field"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {TOPICS.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.label}
                </option>
              ))}
            </select>

            <label className="field-label" htmlFor="studio-title">
              Story Headline *
            </label>
            <input
              id="studio-title"
              className="input-field"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                setError('');
              }}
              placeholder="e.g. Late-Night Study Spots Open Past 10pm"
            />

            <label className="field-label" htmlFor="studio-summary">
              One-Line Teaser *
            </label>
            <input
              id="studio-summary"
              className="input-field"
              value={summary}
              onChange={(e) => {
                setSummary(e.target.value);
                setError('');
              }}
              placeholder="Short hook shown on the home feed card"
            />

            <label className="field-label" htmlFor="studio-happening">
              What&apos;s Happening (optional)
            </label>
            <textarea
              id="studio-happening"
              className="input-field"
              rows={2}
              value={happening}
              onChange={(e) => setHappening(e.target.value)}
              placeholder="2 concise sentences explaining the story..."
            />

            <label className="field-label" htmlFor="studio-sg">
              How It Affects Young Singaporeans (optional)
            </label>
            <input
              id="studio-sg"
              className="input-field"
              value={sgTakeaway}
              onChange={(e) => setSgTakeaway(e.target.value)}
              placeholder="Everyday takeaway for ages 18–24..."
            />

            {error && (
              <p style={{ color: 'var(--danger)', fontSize: '0.82rem', marginTop: 10 }}>{error}</p>
            )}

            <button
              type="submit"
              className="pill-btn pill-btn--lime"
              style={{ width: '100%', marginTop: 16, padding: '13px' }}
              id="studio-publish-btn"
            >
              <Plus size={16} /> Add Live Demo Story to Feed
            </button>
          </form>
        ) : (
          <div>
            <p style={{ fontSize: '0.83rem', color: 'var(--text-muted)', marginBottom: 10 }}>
              Every story in <code style={{ color: 'var(--lime)' }}>src/data/stories.js</code> follows this clean CMS-ready structure—ready to connect to SPH&apos;s newsroom workflow later with zero UI rewrite.
            </p>
            <pre className="code-preview">{STORY_TEMPLATE_SCHEMA}</pre>
          </div>
        )}
      </div>
    </div>
  );
}
