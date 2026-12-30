import { ArrowUpRight, CheckCircle2, Sparkles } from 'lucide-react';
import { TOPIC_MAP } from '../data/stories';

export function PreviouslyOn({ exploredStories, prevUpdatesRead, onMarkRead, onOpenStory }) {
  if (!exploredStories || exploredStories.length === 0) {
    return (
      <section className="section" aria-label="Previously on updates">
        <div className="section-head">
          <h2 className="section-title">Previously on</h2>
          <span className="demo-chip">Follow-ups</span>
        </div>
        <div className="empty-state">
          <Sparkles size={20} color="#C7F464" style={{ marginBottom: 6 }} />
          <p style={{ color: 'var(--cream)', fontWeight: 600 }}>Your story threads appear here</p>
          <p style={{ fontSize: '0.82rem', marginTop: 4 }}>
            Explore any story above to unlock follow-up updates and reader notes.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="section" aria-label="Previously on updates">
      <div className="section-head">
        <h2 className="section-title">Previously on</h2>
        <span className="demo-chip demo-chip--lime">{exploredStories.length} tracked</span>
      </div>

      <div className="prev-scroll">
        {exploredStories.map((story) => {
          const isRead = prevUpdatesRead.includes(story.id);
          const topic = TOPIC_MAP[story.category] || { color: '#C7F464' };
          return (
            <div key={story.id} className={`prev-card ${!isRead ? 'prev-card--unread' : ''}`}>
              <div>
                <div className="prev-card-top">
                  <span className="cat-text-tag" style={{ color: topic.color }}>
                    {story.category} · {story.previouslyOn?.tag || 'Update'}
                  </span>
                  {isRead ? (
                    <CheckCircle2 size={15} color="#7BF0A6" />
                  ) : (
                    <span className="demo-chip demo-chip--lime" style={{ fontSize: '0.56rem', padding: '2px 7px' }}>
                      New
                    </span>
                  )}
                </div>
                <h3 className="prev-card-title" style={{ marginTop: 8 }}>
                  {story.kicker}: {story.title.split(':')[0]}
                </h3>
                <p className="prev-card-update" style={{ marginTop: 6 }}>
                  {story.previouslyOn?.update || 'New context note added to this story brief.'}
                </p>
              </div>

              <div className="prev-card-footer">
                <button
                  type="button"
                  onClick={() => {
                    onMarkRead(story.id);
                    onOpenStory(story);
                  }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                    color: 'var(--lime)',
                    fontWeight: 700,
                    fontSize: '0.69rem',
                  }}
                >
                  Open thread <ArrowUpRight size={13} />
                </button>
                {!isRead && (
                  <button
                    type="button"
                    onClick={() => onMarkRead(story.id)}
                    style={{ color: 'var(--text-muted)', fontSize: '0.67rem' }}
                  >
                    Mark seen
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
