export function InfographicBlock({ infographic }) {
  if (!infographic) return null;

  return (
    <div className="infographic-card" role="region" aria-label={infographic.title}>
      <div className="infographic-head">
        <h3 className="infographic-title">{infographic.title}</h3>
        <span className="demo-chip">Demo Visual</span>
      </div>

      {infographic.type === 'bars' && (
        <div>
          {(infographic.items || []).map((item, idx) => (
            <div key={idx} className="bar-row">
              <div className="bar-label-line">
                <span>{item.label}</span>
                <span className="bar-label-val">{item.display}</span>
              </div>
              <div className="bar-track">
                <div
                  className="bar-fill"
                  style={{
                    width: `${Math.max(6, Math.min(100, item.value))}%`,
                    background: item.color || '#C7F464',
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {infographic.type === 'flow' && (
        <div className="flow-steps">
          {(infographic.steps || []).map((step, idx) => (
            <div key={idx} className="flow-step">
              <div className="flow-step-num">{step.num || idx + 1}</div>
              <div className="flow-step-text">
                <strong>{step.title}</strong>
                <span>{step.desc}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {infographic.note && (
        <p
          style={{
            marginTop: '12px',
            fontSize: '0.73rem',
            color: 'var(--text-subtle)',
            fontFamily: 'var(--font-mono)',
          }}
        >
          {infographic.note}
        </p>
      )}
    </div>
  );
}
