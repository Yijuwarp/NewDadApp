import React from 'react';
import { Calendar, Clock, Sparkles, Navigation, ArrowRight } from 'lucide-react';

export default function BannerDashboard({
  currentDay,
  currentWeek,
  selectedDay,
  weekMeta,
  onJumpToToday,
  daysRemaining
}) {
  const isSelectedToday = selectedDay === currentDay;
  const progressPercent = Math.min(100, Math.max(1, Math.round((selectedDay / 280) * 100)));

  const trimesterClass = weekMeta.trimester === 1
    ? 't1-pill'
    : weekMeta.trimester === 2
    ? 't2-pill'
    : 't3-pill';

  return (
    <section className="hero-banner">
      <div className="banner-card">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
          <div className={`trimester-pill ${trimesterClass}`}>
            <Sparkles size={12} /> Trimester {weekMeta.trimester} • Week {weekMeta.week}
          </div>

          {!isSelectedToday && (
            <button
              onClick={onJumpToToday}
              className="tab-btn"
              style={{ background: 'rgba(251, 191, 36, 0.15)', borderColor: 'rgba(251, 191, 36, 0.4)', color: '#fbbf24', display: 'flex', alignItems: 'center', gap: '6px' }}
            >
              <Navigation size={12} /> Jump to Today (Day {currentDay})
            </button>
          )}
        </div>

        <h1 className="banner-title">
          Day {selectedDay} of 280
          <span style={{ fontSize: '1.1rem', color: 'var(--text-muted)', fontWeight: '400', marginLeft: '10px' }}>
            (Week {weekMeta.week}, Day {((selectedDay - 1) % 7) + 1})
          </span>
        </h1>

        <p className="banner-subtitle">
          {weekMeta.summary}
        </p>

        <div className="progress-container">
          <div className="progress-header">
            <span>Pregnancy Progress ({progressPercent}%)</span>
            <span>
              {daysRemaining > 0 ? `${daysRemaining} days until due date` : 'Baby is ready! 🎉'}
            </span>
          </div>
          <div className="progress-bar-bg">
            <div className="progress-bar-fill" style={{ width: `${progressPercent}%` }} />
          </div>
        </div>
      </div>

      <div className="size-card">
        <div className="size-emoji">{weekMeta.sizeEmoji}</div>
        <div className="size-title">Baby Size This Week</div>
        <div className="size-name">{weekMeta.size}</div>
        <div className="size-desc">{weekMeta.sizeComparisonText}</div>
      </div>
    </section>
  );
}
