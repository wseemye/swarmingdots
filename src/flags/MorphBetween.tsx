import { useState } from 'react';
import CountryPicker from './CountryPicker';
import type { FlagEntry } from './list';
import { ISO3 } from './iso3';

// "morph between": two slots, <flag> IND ↔ <flag> USA. Each starts empty; click one to pick its
// country. Once both are filled the page morphs between the two flags on a loop.

type Pair = [string | null, string | null];
type Props = { flags: FlagEntry[]; pair: Pair; onChange: (pair: Pair) => void };

export default function MorphBetween({ flags, pair, onChange }: Props) {
  const [editing, setEditing] = useState<0 | 1 | null>(null);
  const set = (i: 0 | 1, code: string) => {
    const next: Pair = [...pair];
    next[i] = code;
    onChange(next);
    setEditing(null);
  };
  return (
    <div className="morph-between" role="group" aria-label="Morph between">
      <p className="morph-between-title">morph between</p>
      <div className="morph-between-row">
        {([0, 1] as const).map((i) => (
          <span key={i} className="morph-slot-wrap">
            {i === 1 && (
              <span className="morph-arrow" aria-hidden="true">
                ↔
              </span>
            )}
            {editing === i ? (
              <CountryPicker compact autoFocus flags={flags} current={pair[i] ?? undefined} onPick={(c) => set(i, c)} onClose={() => setEditing(null)} />
            ) : (
              <button type="button" className="morph-slot" onClick={() => setEditing(i)} aria-label={pair[i] ? `Change ${pair[i]}` : `Choose country ${i + 1}`}>
                {pair[i] ? (
                  <>
                    <img src={`/flags/dots/${pair[i]}.png`} alt="" />
                    {ISO3[pair[i]!] ?? pair[i]!.toUpperCase()}
                  </>
                ) : (
                  <span className="morph-slot-empty">country</span>
                )}
              </button>
            )}
          </span>
        ))}
      </div>
    </div>
  );
}
