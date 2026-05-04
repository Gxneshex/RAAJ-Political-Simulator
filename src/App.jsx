import React, { useState, useEffect, useMemo } from 'react';
import StatBar from './components/StatBar';
import IDCard from './components/IDCard';
import Cabinet from './components/Cabinet';
import EventCard from './components/EventCard';
import ScandalFrontPage from './components/ScandalFrontPage';
import ElectionSimulator from './components/ElectionSimulator';
import LegacyReport from './components/LegacyReport';
import { eras } from './data/eras';
import { eventTrees } from './data/eventTrees';
import { pmEvents } from './data/pmEvents';
import { events } from './data/events';
import { scandalTemplates } from './data/scandalTemplates';
import { stateCMs } from './data/stateCMs';
import { playSound } from './utils/SoundManager';

const ideologyMap = {
  socialist: { x: -70, y: 10, label: 'Socialist' },
  centrist: { x: 0, y: 0, label: 'Centrist' },
  nationalist: { x: 70, y: 50, label: 'Nationalist' }
};

const App = () => {
  const [view, setView] = useState('creation');
  const [gameSeed, setGameSeed] = useState("");
  const [activeEra, setActiveEra] = useState(null);
  const [formData, setFormData] = useState({ name: '', role: 'CM', state: 'Delhi', ideology: 'centrist' });
  const [stats, setStats] = useState({ popularity: 50, economy: 50, lawOrder: 50, corruption: 10, health: 100, term: 0 });
  const [appointedOfficers, setAppointedOfficers] = useState([]);
  const [ideologyPos, setIdeologyPos] = useState({ x: 0, y: 0 });
  const [karma, setKarma] = useState(0);
  const [currentEvent, setCurrentEvent] = useState(null);
  const [pendingEvents, setPendingEvents] = useState([]);
  const [activeScandal, setActiveScandal] = useState(null);
  const [showScandalPaper, setShowScandalPaper] = useState(false);
  const [leaderboard, setLeaderboard] = useState([]);
  const [hasSave, setHasSave] = useState(false);
  const [predecessor, setPredecessor] = useState(null);

  useEffect(() => {
    const activeSave = JSON.parse(localStorage.getItem('raaj_active_save'));
    if (activeSave) setHasSave(true);
    const saved = JSON.parse(localStorage.getItem('raaj_leaderboard')) || [];
    setLeaderboard(saved.sort((a,b) => b.score - a.score).slice(0, 5));
    const newSeed = Math.random().toString(36).substring(7).toUpperCase();
    setGameSeed(newSeed);
    const eraKeys = Object.keys(eras);
    const randomEra = eraKeys[Math.floor(Math.random() * eraKeys.length)];
    setActiveEra({ name: randomEra, ...eras[randomEra] });
  }, []);

  const backgroundStyle = useMemo(() => {
    const r = Math.min(100, stats.corruption);
    const g = Math.min(100, stats.popularity);
    const b = Math.min(100, stats.economy);
    return {
      background: `radial-gradient(circle at 50% 50%, rgba(${r}, ${g}, ${b}, 0.1), #0a0a0c)`,
      transition: 'background 3s ease'
    };
  }, [stats]);

  const handleAutoSave = (newStats, newKarma, newPos, newOfficers, newView) => {
    const saveData = {
      stats: newStats || stats,
      karma: newKarma || karma,
      ideologyPos: newPos || ideologyPos,
      appointedOfficers: newOfficers || appointedOfficers,
      formData,
      gameSeed,
      activeEra,
      view: newView || view
    };
    localStorage.setItem('raaj_active_save', JSON.stringify(saveData));
  };

  const handleLoadSave = () => {
    const activeSave = JSON.parse(localStorage.getItem('raaj_active_save'));
    if (activeSave) {
      setStats(activeSave.stats);
      setKarma(activeSave.karma);
      setIdeologyPos(activeSave.ideologyPos);
      setAppointedOfficers(activeSave.appointedOfficers);
      setFormData(activeSave.formData);
      setGameSeed(activeSave.gameSeed);
      setActiveEra(activeSave.activeEra);
      setView(activeSave.view);
      drawNext();
    }
  };

  const handleStartGame = async () => {
    const start = ideologyMap[formData.ideology];
    setIdeologyPos({ x: start.x, y: start.y });
    const title = stateCMs[formData.state] || "Arvind_Kejriwal";
    try {
      const response = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${title}`);
      const data = await response.json();
      setPredecessor({ name: data.title, description: data.extract, thumbnail: data.thumbnail?.source });
      setView('intro');
    } catch (err) { setView('gameplay'); }
  };

  const handleChoice = (choice) => {
    const nextStats = { ...stats };
    Object.entries(choice.impact).forEach(([s, v]) => {
      const weight = activeEra?.statWeights[s] || 1;
      nextStats[s] = Math.min(100, Math.max(0, nextStats[s] + (v * weight)));
    });
    nextStats.term += 1;
    const nextKarma = karma + (choice.impact.popularity > 0 ? 5 : 0) - (choice.impact.corruption > 0 ? 10 : 0);
    const nextPos = choice.ideologyImpact ? { x: ideologyPos.x + choice.ideologyImpact.x, y: ideologyPos.y + choice.ideologyImpact.y } : ideologyPos;
    setStats(nextStats);
    setKarma(nextKarma);
    setIdeologyPos(nextPos);
    handleAutoSave(nextStats, nextKarma, nextPos);
    if (choice.nextEventId) setPendingEvents(prev => [...prev, choice.nextEventId]);
    drawNext();
  };

  const drawNext = () => {
    if (pendingEvents.length > 0) {
      const treeEvent = eventTrees.find(e => e.id === pendingEvents[0]);
      if (treeEvent) { setCurrentEvent(treeEvent); setPendingEvents(prev => prev.slice(1)); setView('gameplay'); return; }
    }
    const pool = formData.role === 'PM' ? [...events, ...pmEvents] : [...events, ...(activeEra?.events || [])];
    setCurrentEvent(pool[Math.floor(Math.random() * pool.length)]);
    setView('gameplay');
  };

  return (
    <div className="app-container" style={backgroundStyle}>
      <div className="vignette" />
      <aside className="sidebar glass">
        <div style={{ fontSize: '0.6rem', opacity: 0.3, textAlign: 'center' }}>ID: {gameSeed}</div>
        {activeEra && <div className="era-badge pulse">{activeEra.name.toUpperCase()}</div>}
        <StatBar label="Popularity" value={stats.popularity} icon="⭐" color="#f59e0b" />
        <StatBar label="Economy" value={stats.economy} icon="📈" color="#10b981" />
        <StatBar label="Law & Order" value={stats.lawOrder} icon="⚖️" color="#3b82f6" />
        <StatBar label="Corruption" value={stats.corruption} icon="🕵️" color="#ef4444" />
        <StatBar label="Health" value={stats.health} icon="❤️" color="#ec4899" />
        <div className="compass-container">
          <div className="compass-dot" style={{ left: `${50 + ideologyPos.x/2}%`, top: `${50 - ideologyPos.y/2}%` }} />
        </div>
      </aside>

      <main className="main-content">
        {view === 'creation' && (
          <div className="creation-card glass fade-in">
            <h1>RAAJ <span style={{fontSize: '0.8rem', opacity: 0.5}}>Simulator</span></h1>
            {hasSave && <button className="confirm-btn premium-btn" style={{ marginBottom: '1rem', background: '#3b82f6' }} onClick={handleLoadSave}>CONTINUE PREVIOUS TERM</button>}
            <input placeholder="Name" onChange={e => setFormData({...formData, name: e.target.value})} className="raaj-input" />
            <select onChange={e => setFormData({...formData, state: e.target.value})} className="raaj-input">
              {Object.keys(stateCMs).map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <button className="confirm-btn premium-btn" onClick={handleStartGame}>START NEW CAREER</button>
          </div>
        )}

        {view === 'intro' && predecessor && (
          <div className="creation-card glass fade-in">
            <h2 className="title-glow">THE INHERITED LEGACY</h2>
            <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
              <img src={predecessor.thumbnail} alt={predecessor.name} className="pred-img" />
              <div><h3>{predecessor.name}</h3><p style={{fontSize: '0.8rem', opacity: 0.7}}>{predecessor.description?.slice(0, 150)}...</p></div>
            </div>
            <button className="confirm-btn" onClick={drawNext}>TAKE THE OATH</button>
          </div>
        )}

        {view === 'gameplay' && currentEvent && <EventCard event={currentEvent} onChoice={handleChoice} />}
        {showScandalPaper && activeScandal && <ScandalFrontPage scandal={activeScandal} playerName={formData.name} onContinue={() => setShowScandalPaper(false)} />}
      </main>
      <div className="sequence-overlay" id="global-seq" />
    </div>
  );
};

export default App;
