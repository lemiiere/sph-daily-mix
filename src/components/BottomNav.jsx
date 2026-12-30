import { Flame, Gamepad2, Sparkles, User } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Mix', Icon: Flame },
  { id: 'play', label: 'Play', Icon: Gamepad2 },
  { id: 'recap', label: 'Recap', Icon: Sparkles },
  { id: 'you', label: 'You', Icon: User },
];

export function BottomNav({ activeTab, onChange, showRecapDot }) {
  return (
    <div className="bottom-nav-wrap">
      <nav className="bottom-nav" aria-label="Main navigation">
        {NAV_ITEMS.map(({ id, label, Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              id={`nav-tab-${id}`}
              type="button"
              className={`nav-item ${active ? 'nav-item--active' : ''}`}
              onClick={() => onChange(id)}
              aria-current={active ? 'page' : undefined}
            >
              {id === 'recap' && showRecapDot && !active && <span className="nav-dot" aria-hidden="true" />}
              <Icon size={19} strokeWidth={active ? 2.4 : 2} />
              <span>{label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
