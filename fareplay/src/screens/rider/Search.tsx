import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DemoNote, Icon, TopBar } from '../../components/ui';
import { DEMO_CURRENT_LOCATION, searchPlaces, type Place } from '../../lib/places';

type Field = 'from' | 'to';

export function Search() {
  const nav = useNavigate();
  const [from, setFrom] = useState<Place>(DEMO_CURRENT_LOCATION);
  const [to, setTo] = useState<Place | null>(null);
  const [focus, setFocus] = useState<Field>('to');
  const [query, setQuery] = useState('');
  const toRef = useRef<HTMLInputElement>(null);

  useEffect(() => toRef.current?.focus(), []);

  const results = searchPlaces(query).filter((p) => p.id !== (focus === 'to' ? from.id : to?.id));

  function pick(p: Place) {
    if (focus === 'from') {
      setFrom(p);
      setQuery('');
      setFocus('to');
      toRef.current?.focus();
      if (to && to.id !== p.id) nav(`/rider/confirm?from=${p.id}&to=${to.id}`);
    } else {
      setTo(p);
      nav(`/rider/confirm?from=${from.id}&to=${p.id}`);
    }
  }

  return (
    <div className="screen">
      <TopBar back="/rider" title="Plan your ride" />
      <div className="content">
        <div className="route-inputs">
          <div className="route-rail"><span className="rail-dot" /><span className="rail-line" /><span className="rail-square" /></div>
          <div className="grow stack-sm">
            <input
              aria-label="Pickup"
              className={`route-input${focus === 'from' ? ' focused' : ''}`}
              value={focus === 'from' ? query : from.name}
              placeholder="Pickup location"
              onFocus={() => { setFocus('from'); setQuery(''); }}
              onChange={(e) => setQuery(e.target.value)}
            />
            <input
              ref={toRef}
              aria-label="Where to?"
              className={`route-input${focus === 'to' ? ' focused' : ''}`}
              value={focus === 'to' ? query : to?.name ?? ''}
              placeholder="Where to?"
              onFocus={() => { setFocus('to'); setQuery(''); }}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>

        <ul className="results" aria-label="Search results">
          {results.map((p) => (
            <li key={p.id}>
              <button className="result" onClick={() => pick(p)}>
                <span className="suggestion-icon"><Icon name="pin" size={18} /></span>
                <span className="grow">
                  <strong>{p.name}</strong>
                  <small>{p.address}</small>
                </span>
              </button>
            </li>
          ))}
          {results.length === 0 && <li className="muted empty">No demo places match “{query}”.</li>}
        </ul>
        <DemoNote>Search covers a fixed list of Richmond, VA places. Full address search needs a map provider (Stage 5).</DemoNote>
      </div>
    </div>
  );
}
