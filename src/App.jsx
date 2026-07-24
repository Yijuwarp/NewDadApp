import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import BannerDashboard from './components/BannerDashboard';
import TimelineNav from './components/TimelineNav';
import DailyCard from './components/DailyCard';
import DueDateModal from './components/DueDateModal';
import ToolkitModal from './components/ToolkitModal';
import SearchModal from './components/SearchModal';
import { getDailyAdvice, WEEK_INFO } from './data/pregnancyData';
import { Bookmark, Sparkles, HeartHandshake } from 'lucide-react';

export default function App() {
  // 1. Due Date State (Defaults to 6 months in future)
  const [dueDate, setDueDate] = useState(() => {
    const saved = localStorage.getItem('dadapp_due_date');
    if (saved) return saved;
    const defaultTarget = new Date();
    defaultTarget.setDate(defaultTarget.getDate() + 180);
    return defaultTarget.toISOString().split('T')[0];
  });

  // Calculate current gestational day & week based on due date
  const calculateGestationalStats = (targetDateStr) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const due = new Date(targetDateStr);
    due.setHours(0, 0, 0, 0);

    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    // Pregnancy is 280 days total
    const gestDay = Math.max(1, Math.min(280, 280 - diffDays));
    const gestWeek = Math.min(40, Math.ceil(gestDay / 7));

    return {
      currentDay: gestDay,
      currentWeek: gestWeek,
      daysRemaining: Math.max(0, diffDays)
    };
  };

  const stats = calculateGestationalStats(dueDate);

  // Selected Day & Week state (user can browse any of the 280 days)
  const [selectedDay, setSelectedDay] = useState(stats.currentDay);
  const [selectedWeek, setSelectedWeek] = useState(stats.currentWeek);
  const [trimesterFilter, setTrimesterFilter] = useState(0);

  // Persistence States
  const [completedTasks, setCompletedTasks] = useState(() => {
    const saved = localStorage.getItem('dadapp_tasks');
    return saved ? JSON.parse(saved) : {};
  });

  const [bookmarks, setBookmarks] = useState(() => {
    const saved = localStorage.getItem('dadapp_bookmarks');
    return saved ? JSON.parse(saved) : [];
  });

  const [toolkitChecked, setToolkitChecked] = useState(() => {
    const saved = localStorage.getItem('dadapp_toolkit');
    return saved ? JSON.parse(saved) : {};
  });

  const [showOnlyFavorites, setShowOnlyFavorites] = useState(false);

  // Modals state
  const [isDueDateModalOpen, setIsDueDateModalOpen] = useState(false);
  const [isToolkitOpen, setIsToolkitOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('dadapp_due_date', dueDate);
  }, [dueDate]);

  useEffect(() => {
    localStorage.setItem('dadapp_tasks', JSON.stringify(completedTasks));
  }, [completedTasks]);

  useEffect(() => {
    localStorage.setItem('dadapp_bookmarks', JSON.stringify(bookmarks));
  }, [bookmarks]);

  useEffect(() => {
    localStorage.setItem('dadapp_toolkit', JSON.stringify(toolkitChecked));
  }, [toolkitChecked]);

  // Handler for toast
  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Due Date save handler
  const handleSaveDueDate = (newDate) => {
    setDueDate(newDate);
    const newStats = calculateGestationalStats(newDate);
    setSelectedDay(newStats.currentDay);
    setSelectedWeek(newStats.currentWeek);
    showToast('📅 Due date updated successfully!');
  };

  // Day selection handlers
  const handleSelectDay = (dayNum) => {
    const day = Math.max(1, Math.min(280, dayNum));
    setSelectedDay(day);
    setSelectedWeek(Math.min(40, Math.ceil(day / 7)));
  };

  const handleSelectWeek = (weekNum) => {
    setSelectedWeek(weekNum);
  };

  const handleToggleTask = (dayNum, isCompleted) => {
    setCompletedTasks((prev) => ({
      ...prev,
      [dayNum]: isCompleted
    }));
  };

  const handleToggleBookmark = (dayNum) => {
    setBookmarks((prev) => {
      if (prev.includes(dayNum)) {
        showToast('Bookmark removed');
        return prev.filter((d) => d !== dayNum);
      } else {
        showToast('⭐ Day bookmarked!');
        return [...prev, dayNum];
      }
    });
  };

  const handleToggleToolkitItem = (itemId) => {
    setToolkitChecked((prev) => ({
      ...prev,
      [itemId]: !prev[itemId]
    }));
  };

  // Current advice data object
  const currentAdvice = getDailyAdvice(selectedDay);

  return (
    <div className="app-container">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="toast-notice">
          {toastMessage}
        </div>
      )}

      {/* Top Navbar */}
      <Navbar
        dueDate={dueDate}
        currentWeek={stats.currentWeek}
        currentDay={stats.currentDay}
        onOpenDueDateModal={() => setIsDueDateModalOpen(true)}
        onOpenSearchModal={() => setIsSearchOpen(true)}
        onOpenToolkitModal={() => setIsToolkitOpen(true)}
        bookmarkedCount={bookmarks.length}
        onToggleFavorites={() => setShowOnlyFavorites((prev) => !prev)}
        showOnlyFavorites={showOnlyFavorites}
      />

      {/* Main Dashboard Hero */}
      <BannerDashboard
        currentDay={stats.currentDay}
        currentWeek={stats.currentWeek}
        selectedDay={selectedDay}
        weekMeta={currentAdvice.weekInfo}
        onJumpToToday={() => handleSelectDay(stats.currentDay)}
        daysRemaining={stats.daysRemaining}
      />

      {/* Timeline Explorer */}
      <TimelineNav
        selectedWeek={selectedWeek}
        selectedDay={selectedDay}
        currentWeek={stats.currentWeek}
        currentDay={stats.currentDay}
        onSelectWeek={handleSelectWeek}
        onSelectDay={handleSelectDay}
        trimesterFilter={trimesterFilter}
        onSetTrimesterFilter={setTrimesterFilter}
      />

      {/* Favorites Filter View or Standard View */}
      {showOnlyFavorites ? (
        <div style={{ background: 'var(--bg-card)', padding: '24px', borderRadius: '20px', border: '1px solid var(--border-subtle)', marginBottom: '30px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', color: 'var(--accent-amber)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Bookmark size={18} /> Bookmarked Dad Advice ({bookmarks.length})
            </h3>
            <button className="tab-btn" onClick={() => setShowOnlyFavorites(false)}>
              Close Favorites View
            </button>
          </div>

          {bookmarks.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              No days bookmarked yet. Click the bookmark icon on any daily card to save it here for fast reference!
            </p>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '12px' }}>
              {bookmarks.map((dayNum) => {
                const adv = getDailyAdvice(dayNum);
                return (
                  <div
                    key={dayNum}
                    onClick={() => {
                      handleSelectDay(dayNum);
                      setShowOnlyFavorites(false);
                    }}
                    style={{
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: '14px',
                      padding: '14px',
                      cursor: 'pointer'
                    }}
                  >
                    <div style={{ fontWeight: '700', color: 'var(--accent-indigo)', marginBottom: '4px' }}>
                      Day {dayNum} (Week {adv.week})
                    </div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '8px' }}>
                      {adv.weekInfo.sizeEmoji} {adv.weekInfo.size}
                    </div>
                    <div style={{ fontSize: '0.85rem', color: '#d1d5db', lineClamp: 2, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      🛠️ {adv.whatShouldYouDo}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        /* Daily Advice 3-Paragraph Card View */
        <DailyCard
          advice={currentAdvice}
          isTaskCompleted={!!completedTasks[selectedDay]}
          onToggleTask={handleToggleTask}
          isBookmarked={bookmarks.includes(selectedDay)}
          onToggleBookmark={handleToggleBookmark}
          onNextDay={() => handleSelectDay(selectedDay + 1)}
          onPrevDay={() => handleSelectDay(selectedDay - 1)}
          onShowToast={showToast}
        />
      )}

      {/* Modals */}
      <DueDateModal
        isOpen={isDueDateModalOpen}
        onClose={() => setIsDueDateModalOpen(false)}
        onSave={handleSaveDueDate}
        currentDueDate={dueDate}
      />

      <ToolkitModal
        isOpen={isToolkitOpen}
        onClose={() => setIsToolkitOpen(false)}
        checkedItems={toolkitChecked}
        onToggleCheckedItem={handleToggleToolkitItem}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectDay={handleSelectDay}
      />

      {/* Footer */}
      <footer style={{ textAlign: 'center', color: 'var(--text-dim)', fontSize: '0.82rem', marginTop: '40px', borderTop: '1px solid var(--border-subtle)', paddingTop: '20px' }}>
        New Dad Daily Guide • Built with care for expecting fathers • All data stored locally in your browser.
      </footer>
    </div>
  );
}
