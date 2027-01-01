import { useEffect, useRef, useState } from 'react';
import { Calendar } from 'lucide-react';
import { WEEK_INFO } from '../data/pregnancyData';

const ALL_WEEKS = Array.from({ length: 40 }, (_, i) => i + 1);
const FILTERS = [
  { label: 'All 40 Weeks', from: 1, to: 40 },
  { label: 'T1 (W1-12)', from: 1, to: 12 },
  { label: 'T2 (W13-27)', from: 13, to: 27 },
  { label: 'T3 (W28-40)', from: 28, to: 40 }
];

export default function TimelineNav({
  selectedWeek,
  selectedDay,
  currentWeek,
  currentDay,
  completedTasks,
  onSelectWeek,
  onSelectDay
}) {
  const [filterIndex, setFilterIndex] = useState(0);
  const weeksRef = useRef(null);

  // If a day outside the filter is opened elsewhere (search, today), show all weeks
  useEffect(() => {
    setFilterIndex((index) =>
      selectedWeek >= FILTERS[index].from && selectedWeek <= FILTERS[index].to ? index : 0
    );
  }, [selectedWeek]);

  // Keep the selected week in view. Scrolls only the strip, never the page.
  useEffect(() => {
    const strip = weeksRef.current;
    const active = strip.querySelector('.week-pill.active');
    strip.scrollLeft = active
      ? active.offsetLeft - strip.offsetLeft - (strip.clientWidth - active.offsetWidth) / 2
      : 0;
  }, [selectedWeek, filterIndex]);

  const { from, to } = FILTERS[filterIndex];
  const firstDay = (selectedWeek - 1) * 7 + 1;

  return (
    <section className="timeline-nav-wrapper" aria-label="Timeline">
      <div className="timeline-header">
        <h2 className="timeline-title">
          <Calendar size={18} color="var(--accent-indigo)" />
          <span>Timeline Explorer</span>
        </h2>

        <div className="trimester-tabs">
          {FILTERS.map((filter, index) => (
            <button
              key={filter.label}
              type="button"
              className={`tab-btn ${filterIndex === index ? 'active' : ''}`}
              aria-pressed={filterIndex === index}
              onClick={() => setFilterIndex(index)}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      <div className="weeks-scroll" ref={weeksRef}>
        {ALL_WEEKS.slice(from - 1, to).map((week) => {
          const isSelected = selectedWeek === week;
          return (
            <button
              key={week}
              type="button"
              className={`week-pill ${isSelected ? 'active' : ''} ${currentWeek === week ? 'today' : ''}`}
              aria-pressed={isSelected}
              onClick={() => onSelectWeek(week)}
            >
              <span>Wk {week}</span>
              <span className="week-pill-sub">{WEEK_INFO[week].sizeEmoji} {WEEK_INFO[week].size}</span>
            </button>
          );
        })}
      </div>

      <div className="days-in-week-row">
        <span className="days-in-week-label">Days in Week {selectedWeek}:</span>
        <div className="days-in-week-btns">
          {Array.from({ length: 7 }, (_, i) => firstDay + i).map((day) => {
            const isSelected = selectedDay === day;
            const isToday = currentDay === day;
            const isDone = !!completedTasks[day];
            return (
              <button
                key={day}
                type="button"
                onClick={() => onSelectDay(day)}
                className={`tab-btn day-btn ${isSelected ? 'active' : ''} ${isToday ? 'today' : ''}`}
                aria-pressed={isSelected}
                aria-label={`Day ${day}${isToday ? ', today' : ''}${isDone ? ', task done' : ''}`}
              >
                Day {day}{isToday && ' 📍'}{isDone && ' ✓'}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
