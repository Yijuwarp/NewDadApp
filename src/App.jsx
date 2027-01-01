import { useState, useEffect, useRef } from 'react';
import { Bookmark } from 'lucide-react';
import Navbar from './components/Navbar';
import BannerDashboard from './components/BannerDashboard';
import TimelineNav from './components/TimelineNav';
import DailyCard from './components/DailyCard';
import CustomTasksSection from './components/CustomTasksSection';
import DueDateModal from './components/DueDateModal';
import ToolkitModal from './components/ToolkitModal';
import SearchModal from './components/SearchModal';
import { getDailyAdvice } from './data/pregnancyData';
import { setCookie, getCookie, eraseCookie } from './utils/cookieUtils';
import { loadStored, saveStored } from './utils/storage';
import { getPregnancyStats, isDateString, PREGNANCY_DAYS, toDateString, weekOfDay } from './utils/dates';

const DEFAULT_TASKS = [
  { id: 'def_1', title: 'Take morning vitamins / medication', timeOfDay: 'Morning' },
  { id: 'def_2', title: 'Take evening medication', timeOfDay: 'Night' }
];

// The due date is stored as plain text, not JSON
function loadDueDate() {
  const fromCookie = getCookie('dadapp_due_date');
  if (isDateString(fromCookie)) return fromCookie;
  try {
    const saved = localStorage.getItem('dadapp_due_date');
    return isDateString(saved) ? saved : null;
  } catch {
    return null;
  }
}

// Today's date, kept up to date when the app is left open overnight
function useToday() {
  const [today, setToday] = useState(() => toDateString(new Date()));
  useEffect(() => {
    const refresh = () => setToday(toDateString(new Date()));
    const timer = setInterval(refresh, 60000);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, []);
  return today;
}

export default function App() {
  const today = useToday();
  const [dueDate, setDueDate] = useState(loadDueDate); // null until the user sets one
  const stats = dueDate ? getPregnancyStats(dueDate, today) : null;

  // null means "follow today"
  const [pickedDay, setPickedDay] = useState(null);
  const selectedDay = pickedDay ?? stats?.currentDay ?? 1;

  // localStorage is read first: browsers reject cookies over ~4KB, which leaves
  // an older cookie in place. The cookie is only a fallback.
  const [customTasks, setCustomTasks] = useState(
    () => loadStored('dadapp_custom_tasks') || getCookie('dadapp_custom_tasks') || DEFAULT_TASKS
  );
  const [completedCustomTasks, setCompletedCustomTasks] = useState(
    () => loadStored('dadapp_custom_completed') || getCookie('dadapp_custom_completed') || {}
  );
  const [completedTasks, setCompletedTasks] = useState(() => loadStored('dadapp_tasks') || {});
  const [bookmarks, setBookmarks] = useState(() => loadStored('dadapp_bookmarks') || []);
  const [toolkitChecked, setToolkitChecked] = useState(() => loadStored('dadapp_toolkit') || {});
  const [contactNumbers, setContactNumbers] = useState(() => loadStored('dadapp_contacts') || {});

  const [showOnlyFavorites, setShowOnlyFavorites] = useState(false);
  const [openModal, setOpenModal] = useState(dueDate ? null : 'dueDate'); // 'dueDate' | 'toolkit' | 'search'
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);
  const adviceRef = useRef(null);

  useEffect(() => {
    if (!dueDate) return;
    setCookie('dadapp_due_date', dueDate, 365);
    try {
      localStorage.setItem('dadapp_due_date', dueDate);
    } catch (err) {
      console.error('Could not save due date:', err);
    }
  }, [dueDate]);

  useEffect(() => {
    setCookie('dadapp_custom_tasks', customTasks, 365);
    saveStored('dadapp_custom_tasks', customTasks);
  }, [customTasks]);

  // Completions grow daily and would outgrow a cookie, so they live in
  // localStorage only. Older versions also wrote a cookie; remove it.
  useEffect(() => {
    saveStored('dadapp_custom_completed', completedCustomTasks);
    eraseCookie('dadapp_custom_completed');
  }, [completedCustomTasks]);

  useEffect(() => saveStored('dadapp_tasks', completedTasks), [completedTasks]);
  useEffect(() => saveStored('dadapp_bookmarks', bookmarks), [bookmarks]);
  useEffect(() => saveStored('dadapp_toolkit', toolkitChecked), [toolkitChecked]);
  useEffect(() => saveStored('dadapp_contacts', contactNumbers), [contactNumbers]);

  const closeModal = () => setOpenModal(null);

  const closeToast = () => {
    clearTimeout(toastTimer.current);
    setToast(null);
  };

  const showToast = (message, undo) => {
    clearTimeout(toastTimer.current);
    setToast({ message, undo });
    toastTimer.current = setTimeout(() => setToast(null), undo ? 6000 : 3000);
  };

  const handleSaveDueDate = (newDate) => {
    setDueDate(newDate);
    setPickedDay(null);
    showToast('📅 Due date saved!');
  };

  const handleSelectDay = (day) => {
    const clamped = Math.max(1, Math.min(PREGNANCY_DAYS, day));
    setPickedDay(clamped === stats?.currentDay ? null : clamped);
    setShowOnlyFavorites(false);
  };

  // Opens today when picking the current week, otherwise the week's first day
  const handleSelectWeek = (week) => {
    handleSelectDay(week === stats?.currentWeek ? stats.currentDay : (week - 1) * 7 + 1);
  };

  const scrollToAdvice = () => adviceRef.current.scrollIntoView({ block: 'start' });

  const handleToggleTask = (day, isCompleted) => {
    setCompletedTasks((prev) => ({ ...prev, [day]: isCompleted }));
  };

  const handleToggleBookmark = (day) => {
    const isBookmarked = bookmarks.includes(day);
    setBookmarks(isBookmarked ? bookmarks.filter((d) => d !== day) : [...bookmarks, day].sort((a, b) => a - b));
    showToast(isBookmarked ? 'Bookmark removed' : '⭐ Day bookmarked!');
  };

  const handleToggleToolkitItem = (itemId) => {
    setToolkitChecked((prev) => ({ ...prev, [itemId]: !prev[itemId] }));
  };

  const handleRemoveCustomTask = (taskId) => {
    const removed = customTasks.find((t) => t.id === taskId);
    setCustomTasks((prev) => prev.filter((t) => t.id !== taskId));
    showToast('Task removed', () => setCustomTasks((prev) => [...prev, removed]));
  };

  const handleToggleCustomTask = (taskId, isCompleted) => {
    setCompletedCustomTasks((prev) => ({ ...prev, [`${selectedDay}_${taskId}`]: isCompleted }));
  };

  const currentAdvice = getDailyAdvice(selectedDay);

  return (
    <div className="app-container">
      <div role="status">
        {toast && (
          <div className="toast-notice">
            {toast.message}
            {toast.undo && (
              <button
                type="button"
                className="toast-action"
                onClick={() => {
                  toast.undo();
                  closeToast();
                }}
              >
                Undo
              </button>
            )}
          </div>
        )}
      </div>

      <Navbar
        dueDate={dueDate}
        stats={stats}
        onOpenDueDateModal={() => setOpenModal('dueDate')}
        onOpenSearchModal={() => setOpenModal('search')}
        onOpenToolkitModal={() => setOpenModal('toolkit')}
        bookmarkedCount={bookmarks.length}
        onToggleFavorites={() => setShowOnlyFavorites((prev) => !prev)}
        showOnlyFavorites={showOnlyFavorites}
      />

      <main>
        {showOnlyFavorites ? (
          <section style={{ background: 'var(--bg-card)', padding: '24px', borderRadius: '20px', border: '1px solid var(--border-subtle)', marginBottom: '30px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', marginBottom: '16px' }}>
              <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', color: 'var(--accent-amber)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Bookmark size={18} /> Bookmarked Days ({bookmarks.length})
              </h2>
              <button type="button" className="tab-btn" onClick={() => setShowOnlyFavorites(false)}>
                Close
              </button>
            </div>

            {bookmarks.length === 0 ? (
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                No days bookmarked yet. Tap the bookmark icon next to a day's advice to save it here.
              </p>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(280px, 100%), 1fr))', gap: '12px' }}>
                {bookmarks.map((day) => {
                  const advice = getDailyAdvice(day);
                  return (
                    <button key={day} type="button" className="check-row bookmark-card" onClick={() => handleSelectDay(day)}>
                      <span style={{ display: 'block', fontWeight: '700', color: '#a5b4fc', marginBottom: '4px' }}>
                        Day {day} (Week {advice.week})
                      </span>
                      <span style={{ display: 'block', fontSize: '0.85rem', color: '#d1d5db', marginBottom: '6px' }}>
                        🛠️ {advice.whatShouldYouDo}
                      </span>
                      <span style={{ display: 'block', fontSize: '0.85rem', color: '#d1d5db' }}>
                        💝 {advice.niceThingToDo}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </section>
        ) : (
          <>
            <BannerDashboard
              stats={stats}
              selectedDay={selectedDay}
              weekMeta={currentAdvice.weekInfo}
              onJumpToToday={() => setPickedDay(null)}
              onOpenDueDateModal={() => setOpenModal('dueDate')}
            />

            <div ref={adviceRef} className="advice-anchor">
              <DailyCard
                advice={currentAdvice}
                isToday={selectedDay === stats?.currentDay}
                isTaskCompleted={!!completedTasks[selectedDay]}
                onToggleTask={handleToggleTask}
                isBookmarked={bookmarks.includes(selectedDay)}
                onToggleBookmark={handleToggleBookmark}
                onNextDay={() => handleSelectDay(selectedDay + 1)}
                onPrevDay={() => handleSelectDay(selectedDay - 1)}
                onShowToast={showToast}
              />
            </div>

            <CustomTasksSection
              selectedDay={selectedDay}
              customTasks={customTasks}
              onAddCustomTask={(task) => setCustomTasks((prev) => [...prev, task])}
              onRemoveCustomTask={handleRemoveCustomTask}
              completedCustomTasks={completedCustomTasks}
              onToggleCustomTask={handleToggleCustomTask}
              onShowToast={showToast}
            />

            <TimelineNav
              selectedWeek={weekOfDay(selectedDay)}
              selectedDay={selectedDay}
              currentWeek={stats?.currentWeek}
              currentDay={stats?.currentDay}
              completedTasks={completedTasks}
              onSelectWeek={handleSelectWeek}
              onSelectDay={(day) => {
                handleSelectDay(day);
                scrollToAdvice();
              }}
            />
          </>
        )}
      </main>

      {openModal === 'dueDate' && (
        <DueDateModal onClose={closeModal} onSave={handleSaveDueDate} currentDueDate={dueDate} today={today} />
      )}
      {openModal === 'toolkit' && (
        <ToolkitModal
          onClose={closeModal}
          checkedItems={toolkitChecked}
          onToggleCheckedItem={handleToggleToolkitItem}
          contactNumbers={contactNumbers}
          onChangeContactNumber={(id, number) => setContactNumbers((prev) => ({ ...prev, [id]: number }))}
        />
      )}
      {openModal === 'search' && <SearchModal onClose={closeModal} onSelectDay={handleSelectDay} />}

      <footer className="app-footer">
        <p>General information, not medical advice. For any worry about mom or baby, call your doctor or midwife.</p>
        <p>What you enter is saved in this browser, so it won't show up on your other devices.</p>
      </footer>
    </div>
  );
}
