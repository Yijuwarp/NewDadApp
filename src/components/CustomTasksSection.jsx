import { useState } from 'react';
import { Plus, Trash2, Check, Pill } from 'lucide-react';
import confetti from 'canvas-confetti';

const TIME_ORDER = ['Morning', 'Afternoon', 'Night', 'Anytime'];

export default function CustomTasksSection({
  selectedDay,
  customTasks,
  onAddCustomTask,
  onRemoveCustomTask,
  completedCustomTasks,
  onToggleCustomTask,
  onShowToast
}) {
  const [taskText, setTaskText] = useState('');
  const [timeCategory, setTimeCategory] = useState('Morning'); // Morning, Afternoon, Night, Anytime

  const sortedTasks = [...customTasks].sort(
    (a, b) => TIME_ORDER.indexOf(a.timeOfDay) - TIME_ORDER.indexOf(b.timeOfDay)
  );

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!taskText.trim()) return;

    const newTask = {
      id: 'task_' + Date.now(),
      title: taskText.trim(),
      timeOfDay: timeCategory,
      createdAt: new Date().toISOString()
    };

    onAddCustomTask(newTask);
    setTaskText('');
    onShowToast('✨ Custom task added!');
  };

  const handleToggle = (taskId) => {
    const isCompletedNow = !completedCustomTasks[`${selectedDay}_${taskId}`];
    onToggleCustomTask(taskId, isCompletedNow);

    if (isCompletedNow) {
      confetti({
        disableForReducedMotion: true,
        particleCount: 35,
        spread: 50,
        origin: { y: 0.8 },
        colors: ['#10b981', '#6366f1', '#fbbf24']
      });
      onShowToast('🎉 Custom task completed!');
    }
  };

  return (
    <div
      style={{
        background: 'var(--bg-card)',
        backdropFilter: 'blur(16px)',
        border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-lg)',
        padding: '24px',
        marginBottom: '32px',
        boxShadow: 'var(--shadow-card)'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px', flexWrap: 'wrap', gap: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            className="advice-icon-badge"
            style={{ background: 'rgba(16, 185, 129, 0.15)', color: 'var(--accent-emerald)', border: '1px solid rgba(16, 185, 129, 0.3)', width: '40px', height: '40px' }}
          >
            <Pill size={20} />
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Repeats every day
            </div>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', fontWeight: '800', color: '#ffffff' }}>
              Daily Medication & Custom Tasks
            </h3>
          </div>
        </div>

        <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', background: 'rgba(255,255,255,0.04)', padding: '4px 12px', borderRadius: '20px', border: '1px solid var(--border-subtle)' }}>
          Day {selectedDay} Checklist
        </span>
      </div>

      {/* Add Task Form */}
      <form onSubmit={handleAddTask} className="custom-task-form">
        <input
          type="text"
          className="form-input task-input-field"
          placeholder="Add a task, like prenatal vitamins"
          aria-label="New daily task"
          maxLength={120}
          value={taskText}
          onChange={(e) => setTaskText(e.target.value)}
        />

        <select
          className="form-input task-select-field"
          aria-label="Time of day"
          value={timeCategory}
          onChange={(e) => setTimeCategory(e.target.value)}
        >
          <option value="Morning">☀️ Morning</option>
          <option value="Afternoon">🌤️ Afternoon</option>
          <option value="Night">🌙 Night</option>
          <option value="Anytime">⏰ Anytime</option>
        </select>

        <button type="submit" className="btn-primary task-add-btn">
          <Plus size={16} /> Add Task
        </button>
      </form>

      {/* List of Custom Tasks */}
      {customTasks.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '24px', color: 'var(--text-dim)', fontSize: '0.88rem', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px dashed var(--border-subtle)' }}>
          No custom daily tasks added yet. Add things like "Take prenatal vitamins" or "Refill water bottle".
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {sortedTasks.map((task) => {
            const taskKey = `${selectedDay}_${task.id}`;
            const isChecked = !!completedCustomTasks[taskKey];

            return (
              <div
                key={task.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px 16px',
                  background: isChecked ? 'rgba(16, 185, 129, 0.08)' : 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid',
                  borderColor: isChecked ? 'rgba(16, 185, 129, 0.3)' : 'var(--border-subtle)',
                  borderRadius: '12px',
                  transition: 'all 0.2s ease'
                }}
              >
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={isChecked}
                  className="check-row"
                  style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1, minWidth: 0 }}
                  onClick={() => handleToggle(task.id)}
                >
                  <span className={`task-checkbox ${isChecked ? 'checked' : ''}`}>
                    {isChecked && <Check size={14} />}
                  </span>
                  <span style={{ overflowWrap: 'anywhere' }}>
                    <span
                      style={{
                        fontWeight: '600',
                        color: isChecked ? 'var(--accent-emerald)' : '#ffffff',
                        textDecoration: isChecked ? 'line-through' : 'none',
                        fontSize: '0.92rem'
                      }}
                    >
                      {task.title}
                    </span>
                    <span
                      style={{
                        fontSize: '0.72rem',
                        color: 'var(--text-muted)',
                        marginLeft: '10px',
                        background: 'rgba(255,255,255,0.06)',
                        padding: '2px 8px',
                        borderRadius: '10px'
                      }}
                    >
                      {task.timeOfDay}
                    </span>
                  </span>
                </button>

                <button
                  className="btn-icon"
                  onClick={() => onRemoveCustomTask(task.id)}
                  title="Remove task"
                  aria-label={`Remove task: ${task.title}`}
                  style={{ width: '32px', height: '32px', border: 'none', color: 'var(--text-muted)' }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent-rose)')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
