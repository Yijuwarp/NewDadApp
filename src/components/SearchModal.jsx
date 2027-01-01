import { useEffect, useRef, useState } from 'react';
import { Search } from 'lucide-react';
import Modal from './Modal';
import { getDailyAdvice, WEEK_INFO } from '../data/pregnancyData';
import { PREGNANCY_DAYS } from '../utils/dates';

const PILLARS = [
  ['whatIsGoingOn', '✨ What is going on'],
  ['whatShouldYouDo', '🛠️ What should you do'],
  ['niceThingToDo', '💝 Nice thing to do']
];
const QUICK_TAGS = ['Nursery', 'Hospital', 'Car Seat', 'Ultrasound', 'Nausea', 'Massage', 'Labor'];

// Matches from the start of a word, so "labor" does not match "elaborate".
// The same advice appears on several days, so it is returned once with its days.
function searchAdvice(query) {
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp(`(^|[^a-z0-9])${escaped}`, 'i');
  const results = new Map();

  for (const [week, info] of Object.entries(WEEK_INFO)) {
    if (pattern.test(info.size)) {
      results.set(`size-${week}`, {
        label: '📏 Baby size',
        text: `Week ${week}: ${info.sizeEmoji} ${info.size}`,
        days: [(week - 1) * 7 + 1]
      });
    }
  }

  for (let day = 1; day <= PREGNANCY_DAYS; day++) {
    const advice = getDailyAdvice(day);
    for (const [field, label] of PILLARS) {
      const text = advice[field];
      if (!pattern.test(text)) continue;
      const key = `${field}-${text}`;
      if (!results.has(key)) results.set(key, { label, text, days: [] });
      results.get(key).days.push(day);
    }
  }
  return [...results.entries()];
}

export default function SearchModal({ onClose, onSelectDay }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => inputRef.current.focus(), []);

  const trimmed = query.trim();
  const results = trimmed.length >= 2 ? searchAdvice(trimmed) : [];

  return (
    <Modal
      title="Search Advice"
      icon={<Search size={20} color="var(--accent-indigo)" />}
      maxWidth="640px"
      onClose={onClose}
    >
      <div className="search-input-wrapper">
        <Search size={18} className="search-icon" />
        <input
          ref={inputRef}
          type="search"
          className="search-input"
          placeholder="Try hospital bag or massage"
          aria-label="Search advice"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '20px' }}>
        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', alignSelf: 'center' }}>Popular:</span>
        {QUICK_TAGS.map((tag) => (
          <button
            key={tag}
            type="button"
            className="tab-btn"
            onClick={() => setQuery(tag)}
            style={{ fontSize: '0.75rem', borderRadius: '20px' }}
          >
            {tag}
          </button>
        ))}
      </div>

      <p className="search-status" role="status">
        {trimmed.length < 2
          ? 'Type at least 2 characters to search all 280 days.'
          : results.length === 0
          ? `No matches for "${trimmed}". Try a word like crib, snack or doctor.`
          : `${results.length} ${results.length === 1 ? 'match' : 'matches'}. Pick a day to open it.`}
      </p>

      {results.map(([key, result]) => (
        <div key={key} className="search-result">
          <div className="search-result-label">{result.label}</div>
          <p className="search-result-text">{result.text}</p>
          <div className="days-in-week-btns">
            {result.days.map((day) => (
              <button
                key={day}
                type="button"
                className="tab-btn day-btn"
                onClick={() => {
                  onSelectDay(day);
                  onClose();
                }}
              >
                Day {day}
              </button>
            ))}
          </div>
        </div>
      ))}
    </Modal>
  );
}
