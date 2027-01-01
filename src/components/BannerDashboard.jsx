import { Calendar, Sparkles, Navigation } from 'lucide-react';
import { PREGNANCY_DAYS } from '../utils/dates';

function countdownText(daysRemaining) {
  const days = Math.abs(daysRemaining);
  const unit = days === 1 ? 'day' : 'days';
  if (daysRemaining > 0) return `${days} ${unit} to go`;
  if (daysRemaining === 0) return 'Due today! 🎉';
  return `${days} ${unit} past the due date`;
}

// stats is null until a due date has been set
export default function BannerDashboard({ stats, selectedDay, weekMeta, onJumpToToday, onOpenDueDateModal }) {
  const progressPercent = stats ? Math.round((stats.currentDay / PREGNANCY_DAYS) * 100) : 0;

  return (
    <section className="hero-banner">
      <div className="banner-card">
        <div className="banner-card-top-row">
          <div className={`trimester-pill t${weekMeta.trimester}-pill`}>
            <Sparkles size={12} /> Trimester {weekMeta.trimester} • Week {weekMeta.week}
          </div>

          {stats && selectedDay !== stats.currentDay && (
            <button type="button" onClick={onJumpToToday} className="tab-btn jump-today-btn">
              <Navigation size={12} /> Jump to Today (Day {stats.currentDay})
            </button>
          )}
        </div>

        <h1 className="banner-title">
          <span>Day {selectedDay} of {PREGNANCY_DAYS}</span>
          <span className="banner-week-sub">
            (Week {weekMeta.week}, Day {((selectedDay - 1) % 7) + 1})
          </span>
        </h1>

        <p className="banner-subtitle">{weekMeta.summary}</p>

        {stats ? (
          <div className="progress-container">
            <div className="progress-header">
              <span>{progressPercent}% of the way</span>
              <span>{countdownText(stats.daysRemaining)}</span>
            </div>
            <div className="progress-bar-bg">
              <div className="progress-bar-fill" style={{ width: `${progressPercent}%` }} />
            </div>
          </div>
        ) : (
          <button type="button" className="btn-primary" onClick={onOpenDueDateModal}>
            <Calendar size={16} /> Set the due date to see today's advice
          </button>
        )}
      </div>

      <div className="size-card">
        <div className="size-emoji">{weekMeta.sizeEmoji}</div>
        <div>
          <div className="size-title">Baby Size in Week {weekMeta.week}</div>
          <div className="size-name">{weekMeta.size}</div>
          <div className="size-desc">{weekMeta.sizeComparisonText}</div>
        </div>
      </div>
    </section>
  );
}
