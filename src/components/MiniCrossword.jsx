import { useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, Eye, RotateCcw, Sparkles } from 'lucide-react';
import { DAILY_CROSSWORD } from '../data/crossword';

const { size, grid: solution, clues } = DAILY_CROSSWORD;

function buildEmptyGrid() {
  return Array.from({ length: size }, (_, r) =>
    Array.from({ length: size }, (_, c) => (solution[r][c] === '.' ? '.' : ''))
  );
}

function getClueNumbers() {
  const map = {};
  [...clues.across, ...clues.down].forEach((c) => {
    map[`${c.row}-${c.col}`] = c.number;
  });
  return map;
}

function getCellsForClue(clue, direction) {
  const cells = [];
  for (let i = 0; i < clue.answer.length; i += 1) {
    const r = direction === 'across' ? clue.row : clue.row + i;
    const c = direction === 'across' ? clue.col + i : clue.col;
    cells.push({ r, c });
  }
  return cells;
}

function findClueForCell(r, c, preferredDir) {
  const list = clues[preferredDir];
  const match = list.find((cl) =>
    getCellsForClue(cl, preferredDir).some((pos) => pos.r === r && pos.c === c)
  );
  if (match) return { clue: match, dir: preferredDir };
  const altDir = preferredDir === 'across' ? 'down' : 'across';
  const altMatch = clues[altDir].find((cl) =>
    getCellsForClue(cl, altDir).some((pos) => pos.r === r && pos.c === c)
  );
  return altMatch ? { clue: altMatch, dir: altDir } : { clue: clues.across[0], dir: 'across' };
}

export function MiniCrossword({ savedGrid, solved, onSaveGrid, onMarkSolved, onNotify }) {
  const [userGrid, setUserGrid] = useState(() => savedGrid || buildEmptyGrid());
  const [activeCell, setActiveCell] = useState({ r: 0, c: 0 });
  const [direction, setDirection] = useState('across');
  const [checked, setChecked] = useState(false);

  // Synchronous refs eliminate stale-closure duplication on rapid keyboard typing
  const gridRef = useRef(userGrid);
  const cellRef = useRef(activeCell);
  const dirRef = useRef(direction);
  const solvedRef = useRef(solved);
  const inputRef = useRef(null);

  useEffect(() => {
    gridRef.current = userGrid;
  }, [userGrid]);

  useEffect(() => {
    cellRef.current = activeCell;
  }, [activeCell]);

  useEffect(() => {
    dirRef.current = direction;
  }, [direction]);

  useEffect(() => {
    solvedRef.current = solved;
  }, [solved]);

  const clueNumbers = useMemo(() => getClueNumbers(), []);

  useEffect(() => {
    if (!savedGrid) {
      const empty = buildEmptyGrid();
      gridRef.current = empty;
      setUserGrid(empty);
      setChecked(false);
    }
  }, [savedGrid]);

  const activeClue = useMemo(
    () => findClueForCell(activeCell.r, activeCell.c, direction),
    [activeCell, direction]
  );

  const activeWordKeys = useMemo(() => {
    const set = new Set();
    getCellsForClue(activeClue.clue, activeClue.dir).forEach(({ r, c }) => set.add(`${r}-${c}`));
    return set;
  }, [activeClue]);

  const checkSolved = (gridToCheck) => {
    for (let r = 0; r < size; r += 1) {
      for (let c = 0; c < size; c += 1) {
        if (solution[r][c] === '.') continue;
        if ((gridToCheck[r][c] || '').toUpperCase() !== solution[r][c]) return false;
      }
    }
    return true;
  };

  const commitGrid = (next) => {
    gridRef.current = next;
    setUserGrid(next);
    onSaveGrid(next);
    if (checkSolved(next) && !solvedRef.current) {
      solvedRef.current = true;
      onMarkSolved(true);
      onNotify('Mini Crossword solved! Shiok!');
    }
  };

  const moveCell = (nextCell) => {
    cellRef.current = nextCell;
    setActiveCell(nextCell);
  };

  const moveDir = (nextDir) => {
    dirRef.current = nextDir;
    setDirection(nextDir);
  };

  const moveInWord = (step) => {
    const curCell = cellRef.current;
    const { clue, dir } = findClueForCell(curCell.r, curCell.c, dirRef.current);
    const cells = getCellsForClue(clue, dir);
    const idx = cells.findIndex((pos) => pos.r === curCell.r && pos.c === curCell.c);
    const nextIdx = idx + step;
    if (nextIdx >= 0 && nextIdx < cells.length) {
      moveCell(cells[nextIdx]);
    }
  };

  const writeLetter = (rawChar) => {
    const ch = rawChar.toUpperCase();
    const { r, c } = cellRef.current;
    setChecked(false);
    const next = gridRef.current.map((row) => [...row]);
    next[r][c] = ch;
    commitGrid(next);
    moveInWord(1);
  };

  const selectCell = (r, c) => {
    if (solution[r][c] === '.') return;
    if (cellRef.current.r === r && cellRef.current.c === c) {
      const alt = dirRef.current === 'across' ? 'down' : 'across';
      const hasAlt = clues[alt].some((cl) =>
        getCellsForClue(cl, alt).some((pos) => pos.r === r && pos.c === c)
      );
      if (hasAlt) moveDir(alt);
    } else {
      moveCell({ r, c });
      const hasCurrent = clues[dirRef.current].some((cl) =>
        getCellsForClue(cl, dirRef.current).some((pos) => pos.r === r && pos.c === c)
      );
      if (!hasCurrent) {
        moveDir(dirRef.current === 'across' ? 'down' : 'across');
      }
    }
    inputRef.current?.focus({ preventScroll: true });
  };

  const selectClue = (clue, dir) => {
    moveDir(dir);
    moveCell({ r: clue.row, c: clue.col });
    inputRef.current?.focus({ preventScroll: true });
  };

  // Handle navigation & backspace only; all printable letters flow through onChange once
  const handleKeyDown = (e) => {
    const key = e.key;
    if (key === 'Backspace') {
      e.preventDefault();
      setChecked(false);
      const { r, c } = cellRef.current;
      const next = gridRef.current.map((row) => [...row]);
      if (next[r][c]) {
        next[r][c] = '';
        commitGrid(next);
      } else {
        moveInWord(-1);
        const prev = cellRef.current;
        const cleared = gridRef.current.map((row) => [...row]);
        cleared[prev.r][prev.c] = '';
        commitGrid(cleared);
      }
      return;
    }

    if (key === 'ArrowRight' || key === 'ArrowLeft' || key === 'ArrowDown' || key === 'ArrowUp') {
      e.preventDefault();
      const dr = key === 'ArrowDown' ? 1 : key === 'ArrowUp' ? -1 : 0;
      const dc = key === 'ArrowRight' ? 1 : key === 'ArrowLeft' ? -1 : 0;
      let nr = cellRef.current.r + dr;
      let nc = cellRef.current.c + dc;
      while (nr >= 0 && nr < size && nc >= 0 && nc < size) {
        if (solution[nr][nc] !== '.') {
          moveCell({ r: nr, c: nc });
          break;
        }
        nr += dr;
        nc += dc;
      }
    }
  };

  // Single unified handler for desktop & mobile letter input
  const handleLetterInput = (e) => {
    const val = e.target.value.replace(/[^a-zA-Z]/g, '');
    e.target.value = '';
    if (!val) return;
    for (const ch of val) {
      writeLetter(ch);
    }
  };

  const handleRevealHint = () => {
    const { r, c } = cellRef.current;
    const next = gridRef.current.map((row) => [...row]);
    next[r][c] = solution[r][c];
    commitGrid(next);
    moveInWord(1);
    onNotify('Hint letter revealed');
  };

  const handleCheck = () => {
    setChecked(true);
    if (checkSolved(gridRef.current)) {
      solvedRef.current = true;
      onMarkSolved(true);
      onNotify('Every square is spot on!');
    } else {
      onNotify('Highlighted squares checked');
    }
  };

  const handleClear = () => {
    const empty = buildEmptyGrid();
    gridRef.current = empty;
    solvedRef.current = false;
    setUserGrid(empty);
    setChecked(false);
    onSaveGrid(empty);
    onMarkSolved(false);
    moveCell({ r: 0, c: 0 });
    moveDir('across');
  };

  return (
    <div className="crossword-panel">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <div>
          <h2 className="section-title" style={{ fontSize: '1.15rem' }}>
            {DAILY_CROSSWORD.title}
          </h2>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{DAILY_CROSSWORD.subtitle}</p>
        </div>
        {solved ? (
          <span className="demo-chip demo-chip--lime">
            <CheckCircle2 size={12} /> Solved
          </span>
        ) : (
          <span className="demo-chip">5×5</span>
        )}
      </div>

      <div className="crossword-active-clue">
        <span className="crossword-dir-tag">
          {activeClue.clue.number} {activeClue.dir}
        </span>
        <span>{activeClue.clue.clue}</span>
      </div>

      <div style={{ position: 'relative' }}>
        <input
          ref={inputRef}
          className="cw-hidden-input"
          type="text"
          inputMode="text"
          autoCapitalize="characters"
          autoComplete="off"
          aria-label="Crossword letter input"
          onKeyDown={handleKeyDown}
          onChange={handleLetterInput}
          style={{ pointerEvents: 'none', width: 1, height: 1, opacity: 0, position: 'absolute' }}
        />

        <div className="crossword-grid" role="grid" aria-label="Singapore daily mini crossword grid">
          {solution.map((row, r) =>
            row.map((target, c) => {
              if (target === '.') {
                return <div key={`${r}-${c}`} className="cw-cell cw-cell--block" aria-hidden="true" />;
              }
              const val = userGrid[r]?.[c] || '';
              const isActive = activeCell.r === r && activeCell.c === c;
              const inWord = activeWordKeys.has(`${r}-${c}`);
              const isCorrect = checked && val && val === target;
              const isWrong = checked && val && val !== target;
              const num = clueNumbers[`${r}-${c}`];

              return (
                <button
                  key={`${r}-${c}`}
                  type="button"
                  role="gridcell"
                  id={`cw-cell-${r}-${c}`}
                  className={[
                    'cw-cell',
                    inWord ? 'cw-cell--inword' : '',
                    isActive ? 'cw-cell--active' : '',
                    isCorrect ? 'cw-cell--correct' : '',
                    isWrong ? 'cw-cell--wrong' : '',
                  ].join(' ')}
                  onClick={() => selectCell(r, c)}
                  aria-label={`Row ${r + 1} Column ${c + 1} ${val || 'empty'}`}
                >
                  {num && <span className="cw-num">{num}</span>}
                  <span>{val}</span>
                </button>
              );
            })
          )}
        </div>
      </div>

      {solved && (
        <div className="explanation-box" style={{ textAlign: 'center' }}>
          <strong style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Sparkles size={16} /> Nice one! You solved today&apos;s SG Mini!
          </strong>
          <p style={{ marginTop: 4, fontSize: '0.84rem' }}>
            Come back tomorrow for a fresh Singapore puzzle (prototype edition).
          </p>
        </div>
      )}

      <div className="cw-controls">
        <button type="button" className="pill-btn pill-btn--lime" onClick={handleCheck} id="cw-check-btn">
          <CheckCircle2 size={14} /> Check
        </button>
        <button type="button" className="pill-btn" onClick={handleRevealHint} id="cw-hint-btn">
          <Eye size={14} /> Hint letter
        </button>
        <button type="button" className="pill-btn" onClick={handleClear} id="cw-clear-btn">
          <RotateCcw size={14} /> Clear
        </button>
      </div>

      <div className="clue-columns">
        <div>
          <div className="clue-group-title">Across</div>
          {clues.across.map((cl) => {
            const active = activeClue.dir === 'across' && activeClue.clue.number === cl.number;
            return (
              <button
                key={`a-${cl.number}`}
                type="button"
                className={`clue-item ${active ? 'clue-item--active' : ''}`}
                onClick={() => selectClue(cl, 'across')}
              >
                <strong style={{ color: 'var(--lime)', minWidth: 16 }}>{cl.number}</strong>
                <span>{cl.clue}</span>
              </button>
            );
          })}
        </div>

        <div>
          <div className="clue-group-title">Down</div>
          {clues.down.map((cl) => {
            const active = activeClue.dir === 'down' && activeClue.clue.number === cl.number;
            return (
              <button
                key={`d-${cl.number}`}
                type="button"
                className={`clue-item ${active ? 'clue-item--active' : ''}`}
                onClick={() => selectClue(cl, 'down')}
              >
                <strong style={{ color: 'var(--lime)', minWidth: 16 }}>{cl.number}</strong>
                <span>{cl.clue}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
