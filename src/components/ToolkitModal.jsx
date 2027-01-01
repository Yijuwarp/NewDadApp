import { useState } from 'react';
import { ShieldCheck, Phone, BookOpen, Check } from 'lucide-react';
import Modal from './Modal';
import { DAD_TOOLKIT } from '../data/pregnancyData';

const TABS = [
  ['hospitalBag', '🎒 Hospital Bag'],
  ['emergency', '📞 Contacts'],
  ['lingo', '📖 Dad Lingo']
];

export default function ToolkitModal({ onClose, checkedItems, onToggleCheckedItem, contactNumbers, onChangeContactNumber }) {
  const [activeTab, setActiveTab] = useState('hospitalBag');
  const packedCount = DAD_TOOLKIT.hospitalBag.filter((item) => checkedItems[item.id]).length;

  return (
    <Modal
      title="Dad's Toolkit"
      icon={
        <div className="brand-icon-wrapper" style={{ width: '36px', height: '36px', background: 'linear-gradient(135deg, #10b981, #059669)' }}>
          <ShieldCheck size={18} color="#ffffff" />
        </div>
      }
      maxWidth="620px"
      onClose={onClose}
    >
      <div className="toolkit-tabs">
        {TABS.map(([id, label]) => (
          <button
            key={id}
            type="button"
            className={`toolkit-tab ${activeTab === id ? 'active' : ''}`}
            aria-pressed={activeTab === id}
            onClick={() => setActiveTab(id)}
          >
            {label}
          </button>
        ))}
      </div>

      {activeTab === 'hospitalBag' && (
        <div>
          <p className="toolkit-intro">
            Have your go-bag packed by Week 35. <strong>{packedCount} of {DAD_TOOLKIT.hospitalBag.length} packed.</strong>
          </p>
          {DAD_TOOLKIT.hospitalBag.map((item) => {
            const isChecked = !!checkedItems[item.id];
            return (
              <button
                key={item.id}
                type="button"
                role="checkbox"
                aria-checked={isChecked}
                className="check-row toolkit-list-item"
                style={{ borderColor: isChecked ? 'rgba(16, 185, 129, 0.4)' : 'var(--border-subtle)' }}
                onClick={() => onToggleCheckedItem(item.id)}
              >
                <span className={`task-checkbox ${isChecked ? 'checked' : ''}`}>
                  {isChecked && <Check size={14} />}
                </span>
                <span>
                  <span style={{ display: 'block', fontWeight: '600', color: isChecked ? 'var(--accent-emerald)' : '#ffffff', textDecoration: isChecked ? 'line-through' : 'none' }}>
                    {item.title}
                  </span>
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    {item.category}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      )}

      {activeTab === 'emergency' && (
        <div>
          <p className="toolkit-intro">
            Add the numbers now so you can call with one tap later. They stay on this device.
          </p>
          {DAD_TOOLKIT.emergencyContacts.map((contact) => {
            const number = contactNumbers[contact.id] || '';
            const dialable = number.replace(/[^\d+*#]/g, '');
            return (
              <div key={contact.id} className="toolkit-list-item">
                <Phone size={18} color="var(--accent-amber)" style={{ marginTop: '4px', flexShrink: 0 }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="toolkit-term">{contact.title}</div>
                  <div className="toolkit-def">{contact.note}</div>
                  <div className="contact-row">
                    <input
                      type="tel"
                      className="form-input"
                      placeholder="Phone number"
                      aria-label={`Phone number for ${contact.title}`}
                      value={number}
                      onChange={(e) => onChangeContactNumber(contact.id, e.target.value)}
                    />
                    {dialable.length >= 3 && (
                      <a className="btn-primary" href={`tel:${dialable}`} aria-label={`Call ${contact.title}`}>
                        Call
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {activeTab === 'lingo' && (
        <div>
          <p className="toolkit-intro">Medical terms you may hear in the delivery room:</p>
          {DAD_TOOLKIT.lingoCheatSheet.map((term) => (
            <div key={term.term} className="toolkit-list-item">
              <BookOpen size={18} color="var(--accent-indigo)" style={{ marginTop: '4px', flexShrink: 0 }} />
              <div>
                <div className="toolkit-term">{term.term}</div>
                <div className="toolkit-def">{term.def}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </Modal>
  );
}
