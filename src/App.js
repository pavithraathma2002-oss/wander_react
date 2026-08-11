import React, { useState } from 'react';
import './App.css';

const DESTINATIONS = [
  { id: 1, city: 'Tokyo', country: 'Japan', emoji: '🗾', temp: '22°C', vibe: 'Futuristic & ancient', budget: '$$$', tag: 'Asia', color: '#e879a0', desc: 'Neon lights, ramen, cherry blossoms, and samurai history all in one mind-bending city.', must: ['Shibuya Crossing', 'Senso-ji Temple', 'Tsukiji Market', 'Akihabara'], days: 7 },
  { id: 2, city: 'Santorini', country: 'Greece', emoji: '🇬🇷', temp: '26°C', vibe: 'Romantic & dreamy', budget: '$$$', tag: 'Europe', color: '#5b8dee', desc: 'White-washed buildings, caldera sunsets, and the bluest water you\'ve ever seen.', must: ['Oia Sunset', 'Red Beach', 'Fira Town', 'Wine Tasting'], days: 5 },
  { id: 3, city: 'Bali', country: 'Indonesia', emoji: '🌴', temp: '30°C', vibe: 'Spiritual & lush', budget: '$$', tag: 'Asia', color: '#34d399', desc: 'Rice terraces, temple ceremonies, surf culture, and the best smoothie bowls on earth.', must: ['Ubud Rice Terraces', 'Tanah Lot Temple', 'Seminyak Beach', 'Mount Batur'], days: 10 },
  { id: 4, city: 'Marrakech', country: 'Morocco', emoji: '🕌', temp: '28°C', vibe: 'Vibrant & exotic', budget: '$$', tag: 'Africa', color: '#f59e0b', desc: 'Labyrinthine souks, rooftop riads, mint tea, and the scent of spices everywhere.', must: ['Djemaa el-Fna', 'Majorelle Garden', 'Bahia Palace', 'Hammam'], days: 6 },
  { id: 5, city: 'New York', country: 'USA', emoji: '🗽', temp: '18°C', vibe: 'Electric & iconic', budget: '$$$', tag: 'Americas', color: '#a78bfa', desc: 'The city that never sleeps. Broadway, Central Park, world-class food, and that skyline.', must: ['Central Park', 'Brooklyn Bridge', 'MoMA', 'Times Square'], days: 5 },
  { id: 6, city: 'Cape Town', country: 'South Africa', emoji: '🏔', temp: '20°C', vibe: 'Wild & beautiful', budget: '$$', tag: 'Africa', color: '#fb923c', desc: 'Table Mountain, penguin beaches, wine routes, and some of the most dramatic scenery on earth.', must: ['Table Mountain', 'Boulders Beach', 'Cape of Good Hope', 'V&A Waterfront'], days: 8 },
];

const ITINERARY_TEMPLATE = {
  1: [
    { day: 1, title: 'Arrive & Explore Shinjuku', activities: ['Check in to hotel', 'Evening walk in Shinjuku', 'Ramen dinner'] },
    { day: 2, title: 'Harajuku & Shibuya', activities: ['Meiji Shrine morning', 'Takeshita Street shopping', 'Shibuya Crossing at dusk'] },
    { day: 3, title: 'Old Tokyo', activities: ['Senso-ji Temple', 'Asakusa market', 'Sumida River cruise'] },
    { day: 4, title: 'Day Trip to Nikko', activities: ['Toshogu Shrine', 'Kegon Falls', 'Return by evening'] },
    { day: 5, title: 'Tsukiji & Ginza', activities: ['Tsukiji outer market breakfast', 'Ginza shopping', 'TeamLab Planets'] },
    { day: 6, title: 'Akihabara & Odaiba', activities: ['Akihabara electronics', 'Teamlab Borderless', 'Odaiba waterfront'] },
    { day: 7, title: 'Depart', activities: ['Narita airport transfer', 'Last minute shopping at Duty Free'] },
  ],
};

const TAGS = ['All', 'Asia', 'Europe', 'Africa', 'Americas'];

const PACKING = {
  essentials: ['Passport & visa docs', 'Travel insurance', 'Universal adapter', 'Phone charger', 'Medications'],
  clothes: ['Comfortable walking shoes', 'Light layers', 'Rain jacket', 'Swimwear', 'Smart casual outfit'],
  tech: ['Camera', 'Portable charger', 'Noise-cancelling headphones', 'VPN app', 'Offline maps downloaded'],
  toiletries: ['Sunscreen SPF 50+', 'Insect repellent', 'Hand sanitizer', 'Travel-size toiletries'],
};

export default function App() {
  const [page, setPage] = useState('explore');
  const [activeTag, setActiveTag] = useState('All');
  const [trips, setTrips] = useState([
    { id: 1, dest: DESTINATIONS[0], startDate: '2026-06-10', endDate: '2026-06-17', notes: 'Book JR Pass before flying!', budget: 2400 },
    { id: 2, dest: DESTINATIONS[2], startDate: '2026-08-01', endDate: '2026-08-11', notes: 'Stay in Ubud for first 5 days', budget: 1800 },
  ]);
  const [selected, setSelected] = useState(null);
  const [activeTrip, setActiveTrip] = useState(null);
  const [showAddTrip, setShowAddTrip] = useState(false);
  const [newTrip, setNewTrip] = useState({ startDate: '', endDate: '', budget: '', notes: '' });
  const [packingChecked, setPackingChecked] = useState({});
  const [activeItinDay, setActiveItinDay] = useState(1);

  const filtered = DESTINATIONS.filter(d => activeTag === 'All' || d.tag === activeTag);

  function addTrip() {
    if (!selected || !newTrip.startDate || !newTrip.endDate) return;
    const trip = { id: Date.now(), dest: selected, ...newTrip, budget: Number(newTrip.budget) || 0 };
    setTrips(prev => [...prev, trip]);
    setShowAddTrip(false);
    setNewTrip({ startDate: '', endDate: '', budget: '', notes: '' });
    setSelected(null);
    setPage('trips');
  }

  function removeTrip(id) {
    setTrips(prev => prev.filter(t => t.id !== id));
  }

  function togglePacking(cat, item) {
    const key = `${cat}-${item}`;
    setPackingChecked(prev => ({ ...prev, [key]: !prev[key] }));
  }

  const totalBudget = trips.reduce((a, t) => a + (t.budget || 0), 0);

  return (
    <div className="app">
      <nav className="navbar">
        <div className="logo" onClick={() => setPage('explore')}>✈ Wandr</div>
        <div className="nav-links">
          {['explore', 'trips', 'packing'].map(p => (
            <button key={p} className={`nav-btn ${page === p ? 'active' : ''}`} onClick={() => setPage(p)}>
              {p === 'explore' ? '🌍 Explore' : p === 'trips' ? '🗺 My Trips' : '🎒 Packing'}
            </button>
          ))}
        </div>
        <div className="trip-count">{trips.length} trip{trips.length !== 1 ? 's' : ''} planned</div>
      </nav>

      {page === 'explore' && (
        <div className="page explore-page">
          <div className="hero-section">
            <p className="hero-eyebrow">Where to next?</p>
            <h1 className="hero-title">Explore the <em>world</em></h1>
            <p className="hero-sub">Discover destinations, build itineraries, and plan your dream trip.</p>
          </div>

          <div className="filter-bar">
            {TAGS.map(t => (
              <button key={t} className={`filter-btn ${activeTag === t ? 'active' : ''}`} onClick={() => setActiveTag(t)}>{t}</button>
            ))}
          </div>

          <div className="dest-grid">
            {filtered.map(dest => (
              <div className="dest-card" key={dest.id} style={{ '--accent': dest.color }} onClick={() => setSelected(dest)}>
                <div className="dest-header">
                  <span className="dest-emoji">{dest.emoji}</span>
                  <span className="dest-tag">{dest.tag}</span>
                </div>
                <div className="dest-city">{dest.city}</div>
                <div className="dest-country">{dest.country}</div>
                <div className="dest-desc">{dest.desc}</div>
                <div className="dest-meta">
                  <span>🌡 {dest.temp}</span>
                  <span>💰 {dest.budget}</span>
                  <span>📅 {dest.days} days</span>
                </div>
                <div className="dest-vibe">{dest.vibe}</div>
                <button className="plan-btn" onClick={e => { e.stopPropagation(); setSelected(dest); setShowAddTrip(true); }}>+ Plan trip</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {page === 'trips' && (
        <div className="page trips-page">
          <div className="trips-header">
            <div>
              <h2 className="page-title">My Trips</h2>
              <p className="page-sub">Total budget planned: <strong>${totalBudget.toLocaleString()}</strong></p>
            </div>
            <button className="cta-btn" onClick={() => setPage('explore')}>+ Add trip</button>
          </div>

          {trips.length === 0 && (
            <div className="empty-state">
              <div style={{ fontSize: 64 }}>🗺</div>
              <p>No trips planned yet</p>
              <button className="cta-btn" onClick={() => setPage('explore')}>Explore destinations</button>
            </div>
          )}

          <div className="trips-grid">
            {trips.map(trip => (
              <div className="trip-card" key={trip.id} style={{ '--accent': trip.dest.color }}>
                <div className="trip-card-top">
                  <span className="trip-emoji">{trip.dest.emoji}</span>
                  <button className="del-trip" onClick={() => removeTrip(trip.id)}>✕</button>
                </div>
                <div className="trip-city">{trip.dest.city}</div>
                <div className="trip-country">{trip.dest.country}</div>
                <div className="trip-dates">📅 {trip.startDate} → {trip.endDate}</div>
                {trip.budget > 0 && <div className="trip-budget">💰 ${trip.budget.toLocaleString()} budget</div>}
                {trip.notes && <div className="trip-notes">📝 {trip.notes}</div>}
                <div className="trip-actions">
                  <button className="outline-btn" onClick={() => { setActiveTrip(trip); setPage('itinerary'); }}>View itinerary →</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {page === 'itinerary' && activeTrip && (
        <div className="page itinerary-page">
          <button className="back-btn" onClick={() => setPage('trips')}>← Back to trips</button>
          <div className="itin-header" style={{ '--accent': activeTrip.dest.color }}>
            <span className="itin-emoji">{activeTrip.dest.emoji}</span>
            <div>
              <h2 className="itin-city">{activeTrip.dest.city} Itinerary</h2>
              <p className="itin-dates">{activeTrip.startDate} → {activeTrip.endDate}</p>
            </div>
          </div>

          <div className="must-see">
            <h3 className="section-label">Must-see</h3>
            <div className="must-grid">
              {activeTrip.dest.must.map((m, i) => (
                <div className="must-chip" key={i} style={{ borderColor: activeTrip.dest.color }}>📍 {m}</div>
              ))}
            </div>
          </div>

          {ITINERARY_TEMPLATE[activeTrip.dest.id] ? (
            <div className="itin-body">
              <h3 className="section-label">Day by day</h3>
              <div className="day-tabs">
                {ITINERARY_TEMPLATE[activeTrip.dest.id].map(d => (
                  <button key={d.day} className={`day-tab ${activeItinDay === d.day ? 'active' : ''}`} style={{ '--accent': activeTrip.dest.color }} onClick={() => setActiveItinDay(d.day)}>
                    Day {d.day}
                  </button>
                ))}
              </div>
              {ITINERARY_TEMPLATE[activeTrip.dest.id].filter(d => d.day === activeItinDay).map(d => (
                <div className="day-detail" key={d.day}>
                  <h4 className="day-title">{d.title}</h4>
                  <div className="activities">
                    {d.activities.map((a, i) => (
                      <div className="activity" key={i}>
                        <span className="activity-num" style={{ background: activeTrip.dest.color }}>{i + 1}</span>
                        {a}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="itin-placeholder">
              <p>Itinerary coming soon for {activeTrip.dest.city} ✈</p>
            </div>
          )}
        </div>
      )}

      {page === 'packing' && (
        <div className="page packing-page">
          <h2 className="page-title">Packing list</h2>
          <p className="page-sub">Check items off as you pack. Progress saves automatically.</p>
          <div className="pack-grid">
            {Object.entries(PACKING).map(([cat, items]) => {
              const checked = items.filter(item => packingChecked[`${cat}-${item}`]).length;
              return (
                <div className="pack-section" key={cat}>
                  <div className="pack-header">
                    <span className="pack-cat">{cat.charAt(0).toUpperCase() + cat.slice(1)}</span>
                    <span className="pack-progress">{checked}/{items.length}</span>
                  </div>
                  <div className="pack-bar"><div className="pack-fill" style={{ width: `${(checked / items.length) * 100}%` }}></div></div>
                  <div className="pack-items">
                    {items.map(item => {
                      const key = `${cat}-${item}`;
                      return (
                        <label className="pack-item" key={item}>
                          <input type="checkbox" checked={!!packingChecked[key]} onChange={() => togglePacking(cat, item)} />
                          <span className={packingChecked[key] ? 'packed' : ''}>{item}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {selected && showAddTrip && (
        <div className="modal-bg" onClick={() => setShowAddTrip(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowAddTrip(false)}>✕</button>
            <div className="modal-dest">
              <span style={{ fontSize: 36 }}>{selected.emoji}</span>
              <div>
                <div className="modal-city">{selected.city}</div>
                <div className="modal-country">{selected.country}</div>
              </div>
            </div>
            <label className="field-label">Start date</label>
            <input type="date" value={newTrip.startDate} onChange={e => setNewTrip({ ...newTrip, startDate: e.target.value })} />
            <label className="field-label">End date</label>
            <input type="date" value={newTrip.endDate} onChange={e => setNewTrip({ ...newTrip, endDate: e.target.value })} />
            <label className="field-label">Budget (USD)</label>
            <input type="number" placeholder="e.g. 2500" value={newTrip.budget} onChange={e => setNewTrip({ ...newTrip, budget: e.target.value })} />
            <label className="field-label">Notes</label>
            <input type="text" placeholder="Anything to remember..." value={newTrip.notes} onChange={e => setNewTrip({ ...newTrip, notes: e.target.value })} />
            <button className="cta-btn full" onClick={addTrip}>Save trip ✈</button>
          </div>
        </div>
      )}

      {selected && !showAddTrip && (
        <div className="modal-bg" onClick={() => setSelected(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelected(null)}>✕</button>
            <div className="modal-hero" style={{ background: selected.color + '22', border: `1px solid ${selected.color}44` }}>
              <span style={{ fontSize: 48 }}>{selected.emoji}</span>
            </div>
            <div className="modal-city">{selected.city}</div>
            <div className="modal-country">{selected.country}</div>
            <p className="modal-desc">{selected.desc}</p>
            <div className="modal-chips">
              <span>🌡 {selected.temp}</span>
              <span>💰 {selected.budget}</span>
              <span>📅 {selected.days} days rec.</span>
              <span>✨ {selected.vibe}</span>
            </div>
            <h4 className="must-label">Must do</h4>
            <div className="must-list">
              {selected.must.map((m, i) => <div key={i} className="must-item">📍 {m}</div>)}
            </div>
            <button className="cta-btn full" onClick={() => setShowAddTrip(true)}>Plan this trip →</button>
          </div>
        </div>
      )}
    </div>
  );
}
