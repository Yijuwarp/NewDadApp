import React, { useState } from 'react';
import { Search, X, Calendar, Sparkles } from 'lucide-react';
import { getDailyAdvice } from '../data/pregnancyData';

export default function SearchModal({ isOpen, onClose, onSelectDay }) {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  // Search across all 280 days
  const results = [];
  if (query.trim().length >= 2) {
    const q = query.toLowerCase();
    for (let day = 1; day <= 280; day++) {
      const advice = getDailyAdvice(day);
      if (
        advice.whatIsGoingOn.toLowerCase().includes(q) ||
        advice.whatShouldYouDo.toLowerCase().includes(q) ||
        advice.niceThingToDo.toLowerCase().includes(q) ||
        advice.weekInfo.size.toLowerCase().includes(q)
      ) {
        results.push(advice);
      }
      if (results.length >= 20) break; // Limit search results preview
    }
  }

  const quickTags = ['Nursery', 'Hospital', 'Car Seat', 'Ultrasound', 'Nausea', 'Massage', 'Labor'];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" style={{ maxWidth: '640px' }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Search size={20} color="var(--accent-indigo)" />
            <h3 className="modal-title">Search Dad Advice & Topics</h3>
          </div>
          <button className="btn-icon" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="search-input-wrapper">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            className="search-input"
            placeholder="Search keywords (e.g. Hospital bag, Ultrasound, Massage, Labor)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />
        </div>

        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '20px' }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)', alignSelf: 'center' }}>Popular:</span>
          {quickTags.map((tag) => (
            <button
              key={tag}
              className="tab-btn"
              onClick={() => setQuery(tag)}
              style={{ fontSize: '0.75rem', borderRadius: '20px' }}
            >
              {tag}
            </button>
          ))}
        </div>

        <div style={{ maxHeight: '360px', overflowY: 'auto' }}>
          {query.trim().length < 2 ? (
            <div style={{ textAlign: 'center', padding: '30px', color: 'var(--text-dim)', fontSize: '0.9rem' }}>
              Type at least 2 characters to search across all 280 days of dad advice.
            </div>
          ) : results.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '30px', color: 'var(--text-dim)', fontSize: '0.9rem' }}>
              No matches found for "{query}". Try another term like 'crib', 'food', or 'doctor'.
            </div>
          ) : (
            results.map((advice) => (
              <div
                key={advice.day}
                onClick={() => {
                  onSelectDay(advice.day);
                  onClose();
                }}
                style={{
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '12px',
                  padding: '14px',
                  marginBottom: '10px',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--accent-indigo)'}
                onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--border-subtle)'}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <span style={{ fontWeight: '700', color: 'var(--accent-indigo)' }}>
                    Day {advice.day} (Week {advice.week})
                  </span>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    {advice.weekInfo.sizeEmoji} {advice.weekInfo.size}
                  </span>
                </div>
                <div style={{ fontSize: '0.85rem', color: '#d1d5db', lineClamp: 2, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                  🛠️ <strong>Task:</strong> {advice.whatShouldYouDo}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
