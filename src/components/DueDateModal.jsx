import React, { useState } from 'react';
import { Calendar, X, Heart, Sparkles } from 'lucide-react';

export default function DueDateModal({ isOpen, onClose, onSave, currentDueDate }) {
  const [selectedDate, setSelectedDate] = useState(
    currentDueDate || new Date(Date.now() + 180 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
  );

  if (!isOpen) return null;

  const handleQuickSelect = (daysFromNow) => {
    const target = new Date();
    target.setDate(target.getDate() + daysFromNow);
    setSelectedDate(target.toISOString().split('T')[0]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectedDate) {
      onSave(selectedDate);
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div className="brand-icon-wrapper" style={{ width: '36px', height: '36px' }}>
              <Calendar size={18} color="#ffffff" />
            </div>
            <h3 className="modal-title">Set Expecting Due Date</h3>
          </div>
          <button className="btn-icon" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Select Partner's Estimated Due Date</label>
            <input
              type="date"
              className="form-input"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              required
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label className="form-label" style={{ fontSize: '0.8rem' }}>Quick Shortcuts for Demo / Setup:</label>
            <div className="preset-dates-grid">
              <button
                type="button"
                className="preset-btn"
                onClick={() => handleQuickSelect(240)}
              >
                🌱 T1 (In 8 Mo)
              </button>
              <button
                type="button"
                className="preset-btn"
                onClick={() => handleQuickSelect(140)}
              >
                🍌 T2 (In 4.5 Mo)
              </button>
              <button
                type="button"
                className="preset-btn"
                onClick={() => handleQuickSelect(30)}
              >
                🍉 T3 (In 1 Mo)
              </button>
            </div>
          </div>

          <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '14px', borderRadius: '12px', marginBottom: '20px', fontSize: '0.85rem', color: '#9ca3af' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#fbbf24', fontWeight: '700', marginBottom: '4px' }}>
              <Sparkles size={14} /> How this works
            </div>
            Pregnancy is calculated as 280 days (40 weeks) counting backwards from your due date. We'll automatically calculate your exact current day and show you today's customized dad advice!
          </div>

          <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
            <button type="button" className="tab-btn" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              <Heart size={16} /> Save & Calculate
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
