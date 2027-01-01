import {
  Sparkles,
  Wrench,
  HeartHandshake,
  Check,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Copy
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function DailyCard({
  advice,
  isToday,
  isTaskCompleted,
  onToggleTask,
  isBookmarked,
  onToggleBookmark,
  onNextDay,
  onPrevDay,
  onShowToast
}) {
  const handleTaskClick = () => {
    const newState = !isTaskCompleted;
    onToggleTask(advice.day, newState);
    if (newState) {
      // Trigger subtle confetti burst
      confetti({
        disableForReducedMotion: true,
        particleCount: 40,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#6366f1', '#fbbf24', '#10b981']
      });
      onShowToast('🎉 Task completed! Awesome job dad.');
    }
  };

  const handleCopyNiceThing = async () => {
    const textToCopy = `Nice thing for today: "${advice.niceThingToDo}" (Expecting Dad Daily Guide)`;
    try {
      await navigator.clipboard.writeText(textToCopy);
      onShowToast('📋 Copied nice gesture to clipboard!');
    } catch {
      onShowToast('Could not copy. Your browser blocked clipboard access.');
    }
  };

  return (
    <div style={{ marginBottom: '32px' }}>
      <div className="daily-card-header">
        <div className="daily-card-title-group">
          <h2 className="daily-card-title">
            {isToday ? "Today's Advice" : `Day ${advice.day} Advice`}
          </h2>
          <span className="daily-card-subinfo">
            {isToday && `Day ${advice.day} · `}Week {advice.week} · {advice.weekInfo?.sizeEmoji} {advice.weekInfo?.size}
          </span>
        </div>

        <div className="daily-card-actions">
          <button
            className="btn-icon"
            onClick={() => onToggleBookmark(advice.day)}
            title={isBookmarked ? 'Remove bookmark' : 'Bookmark this day'}
            aria-label="Bookmark this day"
            aria-pressed={isBookmarked}
            style={{ borderColor: isBookmarked ? 'var(--accent-amber)' : 'var(--border-subtle)' }}
          >
            <Bookmark size={18} color={isBookmarked ? 'var(--accent-amber)' : 'currentColor'} fill={isBookmarked ? 'var(--accent-amber)' : 'none'} />
          </button>

          <button
            className="btn-icon"
            onClick={onPrevDay}
            disabled={advice.day <= 1}
            title="Previous Day"
            aria-label="Previous Day"
            style={{ opacity: advice.day <= 1 ? 0.4 : 1 }}
          >
            <ChevronLeft size={18} />
          </button>

          <button
            className="btn-icon"
            onClick={onNextDay}
            disabled={advice.day >= 280}
            title="Next Day"
            aria-label="Next Day"
            style={{ opacity: advice.day >= 280 ? 0.4 : 1 }}
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* The 3 Concise Paragraph Cards */}
      <div className="daily-section-grid">
        {/* Paragraph 1: What is going on */}
        <div className="advice-card">
          <div className="advice-card-header">
            <div className="advice-icon-badge icon-going-on">
              <Sparkles size={20} />
            </div>
            <div>
              <div className="advice-card-subtitle">Pillar 1</div>
              <h3 className="advice-card-title">What is going on</h3>
            </div>
          </div>
          <p className="advice-card-body">
            {advice.whatIsGoingOn}
          </p>
        </div>

        {/* Paragraph 2: What should you do */}
        <div className="advice-card" style={{ borderColor: isTaskCompleted ? 'rgba(16, 185, 129, 0.4)' : 'var(--border-subtle)' }}>
          <div className="advice-card-header">
            <div className="advice-icon-badge icon-should-do">
              <Wrench size={20} />
            </div>
            <div>
              <div className="advice-card-subtitle">Pillar 2</div>
              <h3 className="advice-card-title">What should you do</h3>
            </div>
          </div>
          <p className="advice-card-body">
            {advice.whatShouldYouDo}
          </p>

          <button type="button" role="checkbox" aria-checked={isTaskCompleted} className="check-row task-checkbox-wrapper" onClick={handleTaskClick}>
            <span className={`task-checkbox ${isTaskCompleted ? 'checked' : ''}`}>
              {isTaskCompleted && <Check size={14} />}
            </span>
            <span className={`task-checkbox-label ${isTaskCompleted ? 'checked' : ''}`}>
              {isTaskCompleted ? 'Action item done!' : 'Mark action item as done'}
            </span>
          </button>
        </div>

        {/* Paragraph 3: Nice thing to do */}
        <div className="advice-card">
          <div className="advice-card-header">
            <div className="advice-icon-badge icon-nice-thing">
              <HeartHandshake size={20} />
            </div>
            <div>
              <div className="advice-card-subtitle">Pillar 3</div>
              <h3 className="advice-card-title">Nice thing to do</h3>
            </div>
          </div>
          <p className="advice-card-body">
            {advice.niceThingToDo}
          </p>

          <div style={{ marginTop: '16px', paddingTop: '14px', borderTop: '1px dashed var(--border-subtle)', display: 'flex', justifyContent: 'flex-end' }}>
            <button
              className="tab-btn"
              onClick={handleCopyNiceThing}
              style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.78rem' }}
            >
              <Copy size={13} /> Copy Gesture
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
