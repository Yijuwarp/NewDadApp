import { useState } from 'react';
import { Calendar, Heart, Sparkles } from 'lucide-react';
import Modal from './Modal';
import { addDays, formatDate, isDateString, PREGNANCY_DAYS } from '../utils/dates';

const OVERDUE_ALLOWANCE = 28;

export default function DueDateModal({ onClose, onSave, currentDueDate, today }) {
  const [mode, setMode] = useState('due'); // 'due' or 'period'
  const [dueInput, setDueInput] = useState(currentDueDate || '');
  const [periodInput, setPeriodInput] = useState('');

  const isDue = mode === 'due';
  const value = isDue ? dueInput : periodInput;
  const min = isDue ? addDays(today, -OVERDUE_ALLOWANCE) : addDays(today, -PREGNANCY_DAYS - OVERDUE_ALLOWANCE);
  const max = isDue ? addDays(today, PREGNANCY_DAYS) : today;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isDateString(value)) return;
    onSave(isDue ? value : addDays(value, PREGNANCY_DAYS));
    onClose();
  };

  return (
    <Modal
      title={currentDueDate ? 'Change Due Date' : 'When is baby due?'}
      icon={
        <div className="brand-icon-wrapper" style={{ width: '36px', height: '36px' }}>
          <Calendar size={18} color="#ffffff" />
        </div>
      }
      onClose={onClose}
    >
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label" htmlFor="due-date-input">
            {isDue ? 'Estimated due date' : "First day of mom's last period"}
          </label>
          <input
            key={mode}
            id="due-date-input"
            type="date"
            className="form-input"
            value={value}
            min={min}
            max={max}
            onChange={(e) => (isDue ? setDueInput : setPeriodInput)(e.target.value)}
            required
          />
          {!isDue && isDateString(periodInput) && (
            <p className="form-hint">Estimated due date: {formatDate(addDays(periodInput, PREGNANCY_DAYS))}</p>
          )}
          <button type="button" className="link-btn" onClick={() => setMode(isDue ? 'period' : 'due')}>
            {isDue ? "Don't know it yet? Estimate from her last period" : 'I know the due date'}
          </button>
        </div>

        <div className="info-box">
          <div className="info-box-title">
            <Sparkles size={14} /> How this works
          </div>
          We count 280 days (40 weeks) back from the due date to work out today's advice. If your doctor gives you a different date after a scan, update it here.
        </div>

        <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
          <button type="button" className="tab-btn" onClick={onClose}>
            {currentDueDate ? 'Cancel' : 'Just browse'}
          </button>
          <button type="submit" className="btn-primary">
            <Heart size={16} /> Save
          </button>
        </div>
      </form>
    </Modal>
  );
}
