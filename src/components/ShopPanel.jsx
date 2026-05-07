import { useState, useEffect } from 'react';
import { SHOP_DATA, PROFILE_META } from '../data/shopData.js';

export default function ShopPanel({ visible, onClose, activeProfile }) {
  const [tab, setTab] = useState(activeProfile || 'thocky');

  useEffect(() => {
    if (activeProfile) setTab(activeProfile);
  }, [activeProfile, visible]);

  const items = SHOP_DATA[tab] || [];
  const meta  = PROFILE_META[tab];

  return (
    <div className={`shop-sheet${visible ? ' visible' : ''}`}>
      {/* Drag handle + header row */}
      <div className="sheet-handle-row">
        <div className="sheet-handle" />
        <div className="sheet-meta">
          <span className="sheet-meta-label" style={{ color: meta.color }}>{meta.label}</span>
          <span className="sheet-meta-hint">{meta.hint}</span>
        </div>
        <button className="sheet-close" onClick={onClose}>×</button>
      </div>

      {/* Tabs */}
      <div className="sheet-tabs">
        {Object.entries(PROFILE_META).map(([key, m]) => (
          <button
            key={key}
            className={`sheet-tab${tab === key ? ' active' : ''}`}
            style={{ '--tab-color': m.color }}
            onClick={() => setTab(key)}
          >
            {m.label}
          </button>
        ))}
      </div>

      {/* Cards — horizontal scroll */}
      <div className="sheet-cards">
        {items.map(item => (
          <a
            key={item.id}
            className="sheet-card"
            href={item.href}
            target="_blank"
            rel="noopener noreferrer sponsored"
            style={{ '--card-accent': meta.color }}
          >
            <div className="sheet-card-name">{item.name}</div>
            <div className="sheet-card-badges">
              <span className="sheet-badge">{item.profile}</span>
              <span className="sheet-badge">{item.material}</span>
            </div>
            <div className="sheet-card-desc">{item.desc}</div>
            <div className="sheet-card-footer">
              <span className="sheet-card-price">{item.price}</span>
              <span className="sheet-card-cta">Amazon →</span>
            </div>
          </a>
        ))}
      </div>

      <div className="sheet-disclosure">◈ Affiliate links — commission earned at no cost to you</div>
    </div>
  );
}
