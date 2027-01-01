import { Calendar, Search, ShieldCheck, Bookmark, HeartHandshake } from 'lucide-react';
import { formatDate } from '../utils/dates';

export default function Navbar({
  dueDate,
  stats,
  onOpenDueDateModal,
  onOpenSearchModal,
  onOpenToolkitModal,
  bookmarkedCount,
  onToggleFavorites,
  showOnlyFavorites
}) {
  return (
    <header className="app-header">
      <div className="header-main-content">
        <div className="brand-logo">
          <div className="brand-icon-wrapper">
            <HeartHandshake size={22} color="#ffffff" />
          </div>
          <div>
            <div className="brand-title">New Dad Hub</div>
            <div className="brand-subtitle">Daily Pregnancy Guide</div>
          </div>
        </div>

        <div className="header-actions">
          <button
            className="due-date-badge"
            onClick={onOpenDueDateModal}
            title="Edit due date"
          >
            <Calendar size={15} color="#fbbf24" />
            <span className="due-date-label">{dueDate ? `Due: ${formatDate(dueDate)}` : 'Set due date'}</span>
            {stats && (
              <span className="due-date-stats">
                (W{stats.currentWeek}·D{stats.currentDay})
              </span>
            )}
          </button>

          <div className="header-icon-buttons">
            <button
              className="btn-icon"
              onClick={onOpenSearchModal}
              title="Search daily advice"
              aria-label="Search daily advice"
            >
              <Search size={18} />
            </button>

            <button
              className="btn-icon"
              onClick={onOpenToolkitModal}
              title="Dad Toolkit & Hospital Bag"
              aria-label="Dad Toolkit and Hospital Bag"
            >
              <ShieldCheck size={18} color="#10b981" />
            </button>

            <button
              className={`btn-icon ${showOnlyFavorites ? 'active' : ''}`}
              onClick={onToggleFavorites}
              title="Bookmarked daily tips"
              aria-label={`Bookmarked daily tips (${bookmarkedCount})`}
              aria-pressed={showOnlyFavorites}
              style={{ position: 'relative', borderColor: showOnlyFavorites ? 'var(--accent-amber)' : 'var(--border-subtle)' }}
            >
              <Bookmark size={18} color={showOnlyFavorites ? 'var(--accent-amber)' : 'currentColor'} />
              {bookmarkedCount > 0 && (
                <span className="bookmark-badge-count">
                  {bookmarkedCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
