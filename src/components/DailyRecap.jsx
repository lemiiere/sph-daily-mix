import { ArrowRight, Copy, Download, Flame, Sparkles, Trophy } from 'lucide-react';
import { PERSONA_BY_TOPIC, TOPIC_MAP } from '../data/stories';
import { formatSgDate } from '../utils/storage';

export function DailyRecap({
  userName,
  stories,
  exploredIds,
  quizAnswers,
  pollVotes,
  dailyQuizAnswers,
  crosswordSolved,
  onStartExploring,
  onNotify,
}) {
  const totalStories = stories.length;
  const exploredStories = stories.filter((s) => exploredIds.includes(s.id));
  const exploredCount = exploredStories.length;

  // Most-read category calculation
  const categoryCounts = {};
  exploredStories.forEach((s) => {
    categoryCounts[s.category] = (categoryCounts[s.category] || 0) + 1;
  });
  const sortedCategories = Object.entries(categoryCounts).sort((a, b) => b[1] - a[1]);
  const topCategory = sortedCategories[0]?.[0] || 'Money';
  const topTopic = TOPIC_MAP[topCategory] || { color: '#C7F464', label: topCategory };
  const persona = PERSONA_BY_TOPIC[topCategory] || PERSONA_BY_TOPIC.Money;

  const totalReadMinutes = exploredStories.reduce((sum, s) => sum + (s.readMinutes || 2), 0);
  const interactionsCount =
    Object.keys(quizAnswers).length +
    Object.keys(pollVotes).length +
    Object.keys(dailyQuizAnswers).length +
    (crosswordSolved ? 1 : 0);

  const shareText = `My SPH Daily Mix (${formatSgDate()}): ${exploredCount}/${totalStories} stories explored · Top category: ${topCategory} · Persona: ${persona.title}. (Demo prototype)`;

  const handleCopyShare = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareText);
        onNotify('Recap caption copied!');
      } else {
        onNotify('Caption ready to share!');
      }
    } catch {
      onNotify('Caption ready to share!');
    }
  };

  // Real client-side HTML5 Canvas PNG export for the shareable Wrapped-style recap card
  const handleDownloadCard = () => {
    const canvas = document.createElement('canvas');
    const w = 1080;
    const h = 1350;
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      onNotify('Could not generate image');
      return;
    }

    // Background gradient
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#132245');
    bg.addColorStop(0.55, '#080E1E');
    bg.addColorStop(1, '#16291D');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Subtle lime glow orb
    const orb = ctx.createRadialGradient(w - 140, 140, 40, w - 140, 140, 420);
    orb.addColorStop(0, 'rgba(199,244,100,0.34)');
    orb.addColorStop(1, 'rgba(199,244,100,0)');
    ctx.fillStyle = orb;
    ctx.fillRect(0, 0, w, h);

    // Outer frame
    ctx.strokeStyle = 'rgba(199,244,100,0.4)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(56, 56, w - 112, h - 112, 48);
    ctx.stroke();

    // Header
    ctx.fillStyle = '#C7F464';
    ctx.font = 'bold 28px monospace';
    ctx.fillText('SPH DAILY MIX  ·  RECAP CARD', 110, 145);

    ctx.fillStyle = '#A1B0CC';
    ctx.font = '24px monospace';
    ctx.fillText(`${formatSgDate().toUpperCase()}  ·  DEMO PROTOTYPE`, 110, 190);

    // Reader name
    ctx.fillStyle = '#F5F0E6';
    ctx.font = 'bold 46px sans-serif';
    ctx.fillText(`${userName || 'Reader'}’s mix says:`, 110, 315);

    // Persona
    ctx.fillStyle = '#C7F464';
    ctx.font = 'bold 88px sans-serif';
    const words = persona.title.split(' ');
    let line = '';
    let y = 420;
    words.forEach((word) => {
      const test = line ? `${line} ${word}` : word;
      if (ctx.measureText(test).width > w - 220) {
        ctx.fillText(line, 110, y);
        line = word;
        y += 96;
      } else {
        line = test;
      }
    });
    if (line) ctx.fillText(line, 110, y);

    // Subtitle
    ctx.fillStyle = '#E8E1D3';
    ctx.font = '32px sans-serif';
    ctx.fillText(`Top category: ${exploredCount > 0 ? topCategory : 'Explore to unlock'}`, 110, y + 72);

    // Stat boxes
    const drawStat = (x, boxY, val, lbl) => {
      ctx.fillStyle = 'rgba(8,14,30,0.65)';
      ctx.beginPath();
      ctx.roundRect(x, boxY, 410, 210, 28);
      ctx.fill();
      ctx.strokeStyle = 'rgba(245,240,230,0.18)';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = '#C7F464';
      ctx.font = 'bold 78px sans-serif';
      ctx.fillText(val, x + 36, boxY + 112);

      ctx.fillStyle = '#E8E1D3';
      ctx.font = 'bold 24px monospace';
      ctx.fillText(lbl, x + 36, boxY + 162);
    };

    const gridY = 760;
    drawStat(110, gridY, `${exploredCount}/${totalStories}`, 'STORIES EXPLORED');
    drawStat(560, gridY, `${totalReadMinutes}m`, 'READING TIME');
    drawStat(110, gridY + 240, `${interactionsCount}`, 'INTERACTIONS');
    drawStat(560, gridY + 240, crosswordSolved ? 'YES' : '—', 'MINI CROSSWORD');

    // Footer disclaimer
    ctx.fillStyle = '#A1B0CC';
    ctx.font = '24px monospace';
    ctx.fillText('SPH × GOOGLE CHALLENGE PROTOTYPE · SAMPLE DATA', 110, h - 106);

    const link = document.createElement('a');
    link.download = `sph-daily-mix-recap.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    onNotify('Recap card PNG downloaded!');
  };

  return (
    <div style={{ padding: '0 20px', marginTop: 10 }}>
      <div className="wrapped-card" id="wrapped-recap-card">
        <div className="wrapped-kicker">
          <span>Your Daily Mix Wrapped</span>
          <span className="demo-chip">Demo Card</span>
        </div>

        <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginBottom: 6 }}>
          {userName || 'Reader'} · {formatSgDate()}
        </p>

        {exploredCount === 0 ? (
          <>
            <h1 className="wrapped-persona">
              Ready to unlock <span>today&apos;s mix?</span>
            </h1>
            <p className="wrapped-desc">
              Explore even one story card to reveal your reader persona, most-read topic, and shareable summary card.
            </p>
          </>
        ) : (
          <>
            <h1 className="wrapped-persona">
              <span>{persona.title}</span>
            </h1>
            <p className="wrapped-desc">{persona.blurb}</p>
          </>
        )}

        <div className="wrapped-stats-grid">
          <div className="wrapped-stat">
            <div className="wrapped-stat-val">
              {exploredCount}/{totalStories}
            </div>
            <div className="wrapped-stat-label">Stories explored</div>
          </div>
          <div className="wrapped-stat">
            <div className="wrapped-stat-val">{totalReadMinutes}m</div>
            <div className="wrapped-stat-label">Est. time read</div>
          </div>
          <div className="wrapped-stat">
            <div className="wrapped-stat-val">{interactionsCount}</div>
            <div className="wrapped-stat-label">Quizzes &amp; polls</div>
          </div>
          <div className="wrapped-stat">
            <div className="wrapped-stat-val">{crosswordSolved ? '★' : '0/1'}</div>
            <div className="wrapped-stat-label">{crosswordSolved ? 'Mini solved' : 'Mini pending'}</div>
          </div>
        </div>

        <div className="wrapped-top-cat">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: 12,
                background: 'rgba(8,14,30,0.65)',
                display: 'grid',
                placeItems: 'center',
                color: topTopic.color,
              }}
            >
              <Trophy size={19} />
            </div>
            <div>
              <div className="mono-label" style={{ color: 'var(--text-muted)', fontSize: '0.6rem' }}>
                Most-Read Category
              </div>
              <div className="display-font" style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--cream)' }}>
                {exploredCount > 0 ? topCategory : 'None yet'}
              </div>
            </div>
          </div>
          <span
            className="demo-chip demo-chip--lime"
            style={{ background: 'var(--bg-navy)', color: topTopic.color, borderColor: `${topTopic.color}66` }}
          >
            {exploredCount > 0 ? `${categoryCounts[topCategory]} explored` : 'Start mix'}
          </span>
        </div>

        {/* Mini category breakdown bars */}
        {sortedCategories.length > 0 && (
          <div style={{ marginTop: 18 }}>
            <div className="mono-label" style={{ color: 'var(--text-muted)', marginBottom: 10 }}>
              Category Breakdown
            </div>
            {sortedCategories.map(([cat, count]) => {
              const t = TOPIC_MAP[cat] || { color: '#C7F464' };
              const pct = Math.round((count / exploredCount) * 100);
              return (
                <div key={cat} className="bar-row">
                  <div className="bar-label-line">
                    <span>{cat}</span>
                    <span className="bar-label-val" style={{ color: t.color }}>
                      {count} ({pct}%)
                    </span>
                  </div>
                  <div className="bar-track">
                    <div className="bar-fill" style={{ width: `${pct}%`, background: t.color }} />
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div className="wrapped-footer">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            <Flame size={13} color="#C7F464" /> SPH Daily Mix
          </span>
          <span>Demonstration Prototype</span>
        </div>
      </div>

      <div className="share-actions">
        <button type="button" className="pill-btn pill-btn--lime" onClick={handleDownloadCard} id="recap-download-btn">
          <Download size={15} /> Save Card PNG
        </button>
        <button type="button" className="pill-btn" onClick={handleCopyShare} id="recap-copy-btn">
          <Copy size={15} /> Copy Caption
        </button>
      </div>

      {exploredCount < totalStories && (
        <button
          type="button"
          className="panel-card"
          onClick={onStartExploring}
          style={{
            marginTop: 14,
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            textAlign: 'left',
          }}
        >
          <div>
            <div className="display-font" style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--cream)' }}>
              {totalStories - exploredCount} more {totalStories - exploredCount === 1 ? 'story' : 'stories'} in today&apos;s mix
            </div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: 2 }}>
              Finish all 5 to complete your daily briefing.
            </div>
          </div>
          <Sparkles size={20} color="#C7F464" />
        </button>
      )}
    </div>
  );
}
