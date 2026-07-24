import React, { useState } from 'react';
import { X, ShieldCheck, CheckSquare, Phone, BookOpen, Check } from 'lucide-react';
import { DAD_TOOLKIT } from '../data/pregnancyData';

export default function ToolkitModal({ isOpen, onClose, checkedItems, onToggleCheckedItem }) {
  const [activeTab, setActiveTab] = useState('hospitalBag');

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" style={{ maxWidth: '620px' }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div className="brand-icon-wrapper" style={{ width: '36px', height: '36px', background: 'linear-gradient(135deg, #10b981, #059669)' }}>
              <ShieldCheck size={18} color="#ffffff" />
            </div>
            <h3 className="modal-title">Dad's Survival Toolkit</h3>
          </div>
          <button className="btn-icon" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="toolkit-tabs">
          <button
            className={`toolkit-tab ${activeTab === 'hospitalBag' ? 'active' : ''}`}
            onClick={() => setActiveTab('hospitalBag')}
          >
            🎒 Hospital Bag Checklist
          </button>
          <button
            className={`toolkit-tab ${activeTab === 'emergency' ? 'active' : ''}`}
            onClick={() => setActiveTab('emergency')}
          >
            📞 Contacts & Setup
          </button>
          <button
            className={`toolkit-tab ${activeTab === 'lingo' ? 'active' : ''}`}
            onClick={() => setActiveTab('lingo')}
          >
            📖 Dad Lingo Cheat Sheet
          </button>
        </div>

        {activeTab === 'hospitalBag' && (
          <div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '14px' }}>
              Have your go-bag packed by Week 35! Check off items as you pack them:
            </div>
            {DAD_TOOLKIT.hospitalBag.map((item) => {
              const isChecked = !!checkedItems[item.id];
              return (
                <div
                  key={item.id}
                  className="toolkit-list-item"
                  style={{ cursor: 'pointer', borderColor: isChecked ? 'rgba(16, 185, 129, 0.4)' : 'var(--border-subtle)' }}
                  onClick={() => onToggleCheckedItem(item.id)}
                >
                  <div className={`task-checkbox ${isChecked ? 'checked' : ''}`} style={{ marginTop: '2px' }}>
                    {isChecked && <Check size={14} />}
                  </div>
                  <div>
                    <div style={{ fontWeight: '600', color: isChecked ? 'var(--accent-emerald)' : '#ffffff', textDecoration: isChecked ? 'line-through' : 'none' }}>
                      {item.title}
                    </div>
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                      {item.category}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {activeTab === 'emergency' && (
          <div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '14px' }}>
              Important phone numbers & key contacts to store in your speed dial:
            </div>
            {DAD_TOOLKIT.emergencyContacts.map((contact, idx) => (
              <div key={idx} className="toolkit-list-item">
                <Phone size={18} color="var(--accent-amber)" style={{ marginTop: '4px', flexShrink: 0 }} />
                <div>
                  <div className="toolkit-term">{contact.title}</div>
                  <div className="toolkit-def">{contact.note}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'lingo' && (
          <div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '14px' }}>
              Essential medical terms OB-GYNs & nurses will use in the delivery room:
            </div>
            {DAD_TOOLKIT.lingoCheatSheet.map((term, idx) => (
              <div key={idx} className="toolkit-list-item">
                <BookOpen size={18} color="var(--accent-indigo)" style={{ marginTop: '4px', flexShrink: 0 }} />
                <div>
                  <div className="toolkit-term">{term.term}</div>
                  <div className="toolkit-def">{term.def}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
