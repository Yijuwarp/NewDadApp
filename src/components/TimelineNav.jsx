import React from 'react';
import { Calendar, ChevronLeft, ChevronRight, Filter } from 'lucide-react';
import { WEEK_INFO } from '../data/pregnancyData';

export default function TimelineNav({
  selectedWeek,
  selectedDay,
  currentWeek,
  currentDay,
  onSelectWeek,
  onSelectDay,
  trimesterFilter,
  onSetTrimesterFilter
}) {
  // Filter weeks based on trimester tab
  const allWeeks = Array.from({ length: 40 }, (_, i) => i + 1);
  const filteredWeeks = allWeeks.filter((w) => {
    if (trimesterFilter === 1) return w >= 1 && w <= 12;
    if (trimesterFilter === 2) return w >= 13 && w <= 27;
    if (trimesterFilter === 3) return w >= 28 && w <= 40;
    return true;
  });

  // Calculate day range for selected week
  const startDayOfWeek = (selectedWeek - 1) * 7 + 1;
  const daysInSelectedWeek = Array.from({ length: 7 }, (_, i) => Math.min(280, startDayOfWeek + i));

  return (
    <div className="timeline-nav-wrapper">
      <div className="timeline-header">
        <div className="timeline-title">
          <Calendar size={18} color="var(--accent-indigo)" />
          <span>Timeline Explorer</span>
        </div>

        <div className="trimester-tabs">
          <button
            className={`tab-btn ${trimesterFilter === 0 ? 'active' : ''}`}
            onClick={() => onSetTrimesterFilter(0)}
          >
            All 40 Weeks
          </button>
          <button
            className={`tab-btn ${trimesterFilter === 1 ? 'active' : ''}`}
            onClick={() => onSetTrimesterFilter(1)}
          >
            T1 (W1-12)
          </button>
          <button
            className={`tab-btn ${trimesterFilter === 2 ? 'active' : ''}`}
            onClick={() => onSetTrimesterFilter(2)}
          >
            T2 (W13-27)
          </button>
          <button
            className={`tab-btn ${trimesterFilter === 3 ? 'active' : ''}`}
            onClick={() => onSetTrimesterFilter(3)}
          >
            T3 (W28-40)
          </button>
        </div>
      </div>

      {/* Week Selector Pills */}
      <div style={{ marginBottom: '14px' }}>
        <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '8px', fontWeight: '600' }}>
          Select Week:
        </div>
        <div className="weeks-scroll">
          {filteredWeeks.map((weekNum) => {
            const isSelected = selectedWeek === weekNum;
            const isTodayWeek = currentWeek === weekNum;
            const meta = WEEK_INFO[weekNum];

            return (
              <button
                key={weekNum}
                className={`week-pill ${isSelected ? 'active' : ''} ${isTodayWeek ? 'today' : ''}`}
                onClick={() => {
                  onSelectWeek(weekNum);
                  // Default to first day of that week or today if current week
                  const defaultDay = (weekNum - 1) * 7 + 1;
                  onSelectDay(defaultDay);
                }}
              >
                <span>Wk {weekNum}</span>
                <span className="week-pill-sub">{meta?.sizeEmoji} {meta?.size}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Day Selector within Week */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', paddingTop: '10px', borderTop: '1px dashed var(--border-subtle)' }}>
        <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: '600', marginRight: '6px' }}>
          Select Day in Week {selectedWeek}:
        </span>
        {daysInSelectedWeek.map((dayNum) => {
          const isSelected = selectedDay === dayNum;
          const isToday = currentDay === dayNum;
          const dayIndexInWeek = ((dayNum - 1) % 7) + 1;

          return (
            <button
              key={dayNum}
              onClick={() => onSelectDay(dayNum)}
              className={`tab-btn ${isSelected ? 'active' : ''}`}
              style={{
                borderRadius: '20px',
                padding: '6px 14px',
                borderColor: isToday ? 'var(--accent-gold)' : isSelected ? 'var(--accent-indigo)' : 'var(--border-subtle)',
                fontWeight: isToday || isSelected ? '700' : '500'
              }}
            >
              Day {dayNum} {isToday && '📍 (Today)'}
            </button>
          );
        })}
      </div>
    </div>
  );
}
