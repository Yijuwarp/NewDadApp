import React from 'react';
import { Calendar, Search, ShieldCheck, Bookmark, HeartHandshake } from 'lucide-react';

export default function Navbar({
  dueDate,
  currentWeek,
  currentDay,
  onOpenDueDateModal,
  onOpenSearchModal,
  onOpenToolkitModal,
  bookmarkedCount,
  onToggleFavorites,
  showOnlyFavorites
}) {
  const formattedDate = dueDate
    ? new Date(dueDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
    : 'Set Due Date';

  return (
    <header className="app-header">
      <div className="brand-logo">
        <div className="brand-icon-wrapper">
          <HeartHandshake size={24} color="#ffffff" />
        </div>
        <div>
          <div className="brand-title">New Dad Hub</div>
          <div className="brand-subtitle">Daily Pregnancy Guide for Fathers</div>
        </div>
      </div>

      <div className="header-actions">
        <button
          className="due-date-badge"
          onClick={onOpenDueDateModal}
          title="Click to edit due date"
        >
          <Calendar size={16} color="#fbbf24" />
          <span>Due: {formattedDate}</span>
          <span style={{ fontSize: '0.75rem', opacity: 0.8, marginLeft: '4px' }}>
            (W{currentWeek}·D{currentDay})
          </span>
        </button>

        <button
          className="btn-icon"
          onClick={onOpenSearchModal}
          title="Search daily advice"
        >
          <Search size={18} />
        </button>

        <button
          className="btn-icon"
          onClick={onOpenToolkitModal}
          title="Dad Toolkit & Hospital Bag"
        >
          <ShieldCheck size={18} color="#10b981" />
        </button>

        <button
          className={`btn-icon ${showOnlyFavorites ? 'active' : ''}`}
          onClick={onToggleFavorites}
          title="Bookmarked daily tips"
          style={{ position: 'relative', borderColor: showOnlyFavorites ? 'var(--accent-amber)' : 'var(--border-subtle)' }}
        >
          <Bookmark size={18} color={showOnlyFavorites ? 'var(--accent-amber)' : 'currentColor'} />
          {bookmarkedCount > 0 && (
            <span style={{
              position: 'absolute',
              top: '-4px',
              right: '-4px',
              background: 'var(--accent-amber)',
              color: '#000',
              borderRadius: '50%',
              width: '18px',
              height: '18px',
              fontSize: '0.7rem',
              fontWeight: '800',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              {bookmarkedCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
