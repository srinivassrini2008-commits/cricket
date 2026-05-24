import React, { useState, useEffect, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { 
  Sliders, 
  Tv, 
  Edit3, 
  Plus, 
  Send, 
  Volume2, 
  Activity, 
  AlertTriangle,
  Lock,
  LogOut,
  Sparkles
} from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const Admin = () => {
  const { user, token, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const [matches, setMatches] = useState([]);
  const [selectedMatch, setSelectedMatch] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);

  // Score/Match editing states
  const [scoreA, setScoreA] = useState('');
  const [scoreB, setScoreB] = useState('');
  const [oversA, setOversA] = useState('');
  const [oversB, setOversB] = useState('');
  const [status, setStatus] = useState('Upcoming');
  const [currentBatting, setCurrentBatting] = useState('');
  const [matchStatusText, setMatchStatusText] = useState('');
  const [winProbability, setWinProbability] = useState(50);

  // Commentary input states
  const [commText, setCommText] = useState('');
  const [commOver, setCommOver] = useState('');
  const [commType, setCommType] = useState('normal');

  useEffect(() => {
    if (!user) {
      return; // Handled in render (inline Access Denied card)
    }

    const fetchMatches = async () => {
      try {
        const res = await fetch(`${API_BASE}/matches`);
        const data = await res.json();
        if (data.success) {
          setMatches(data.data);
          if (data.data.length > 0) {
            loadMatchToForm(data.data[0]); // load first match by default
          }
        }
      } catch (err) {
        console.error(err);
        setError('Connection failure. Server or MongoDB offline.');
      } finally {
        setLoading(false);
      }
    };

    fetchMatches();
  }, [user]);

  const loadMatchToForm = (match) => {
    setSelectedMatch(match);
    setScoreA(match.scoreA);
    setScoreB(match.scoreB);
    setOversA(match.oversA);
    setOversB(match.oversB);
    setStatus(match.status);
    setCurrentBatting(match.currentBatting || match.teamA);
    setMatchStatusText(match.matchStatusText);
    setWinProbability(match.winProbability);
  };

  const handleMatchSelect = (e) => {
    const matchId = e.target.value;
    const match = matches.find(m => m._id === matchId);
    if (match) {
      loadMatchToForm(match);
    }
  };

  // Submit Match / Score Update
  const handleUpdateScore = async (e) => {
    e.preventDefault();
    if (!selectedMatch) return;
    setError(null);
    setSuccessMsg(null);

    const updatePayload = {
      scoreA,
      scoreB,
      oversA,
      oversB,
      status,
      currentBatting,
      matchStatusText,
      winProbability: Number(winProbability)
    };

    // If setting to live, update batsmen/bowler templates if empty
    if (status === 'Live' && selectedMatch.batsmen.length === 0) {
      updatePayload.batsmen = [
        { playerName: 'Virat Kohli', runs: 72, balls: 48, strikeRate: 150.0, isStriker: true },
        { playerName: 'Glenn Maxwell', runs: 18, balls: 10, strikeRate: 180.0, isStriker: false }
      ];
      updatePayload.bowlers = [
        { playerName: 'Jasprit Bumrah', overs: '3.4', wickets: 2, runsConceded: 24, economy: 6.54 },
        { playerName: 'Hardik Pandya', overs: '3.0', wickets: 1, runsConceded: 32, economy: 10.66 }
      ];
    }

    try {
      const res = await fetch(`${API_BASE}/matches/${selectedMatch._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(updatePayload)
      });
      const data = await res.json();
      if (data.success) {
        setSuccessMsg('Match Scorecard updated and broadcasted successfully!');
        // Update local list
        setMatches(prev => prev.map(m => m._id === data.data._id ? data.data : m));
        setSelectedMatch(data.data);
      } else {
        setError(data.message || 'Failed to update scorecard.');
      }
    } catch (err) {
      setError('Network communication failed.');
    }
  };

  // Submit Commentary Update
  const handleAddCommentary = async (e) => {
    e.preventDefault();
    if (!selectedMatch) return;
    if (!commText || !commOver) {
      setError('Please provide over number and commentary text.');
      return;
    }
    setError(null);
    setSuccessMsg(null);

    try {
      const res = await fetch(`${API_BASE}/matches/${selectedMatch._id}/commentary`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          text: commText,
          over: commOver,
          type: commType
        })
      });
      const data = await res.json();
      if (data.success) {
        setSuccessMsg(`Commentary added at Over ${commOver}! Broadcasted to all client views.`);
        setCommText('');
        setCommOver('');
        setCommType('normal');
      } else {
        setError(data.message || 'Failed to append commentary.');
      }
    } catch (err) {
      setError('Network communication failed.');
    }
  };

  // Helper macro controllers for presentation click-to-increment scores
  const incrementScore = (runs, isTeamA) => {
    if (isTeamA) {
      const parts = scoreA.split('/');
      const currentRuns = parseInt(parts[0]) || 0;
      const currentWickets = parts[1] ? parseInt(parts[1]) : 0;
      setScoreA(`${currentRuns + runs}/${currentWickets}`);
    } else {
      const parts = scoreB.split('/');
      const currentRuns = parseInt(parts[0]) || 0;
      const currentWickets = parts[1] ? parseInt(parts[1]) : 0;
      setScoreB(`${currentRuns + runs}/${currentWickets}`);
    }
  };

  const addWicket = (isTeamA) => {
    if (isTeamA) {
      const parts = scoreA.split('/');
      const currentRuns = parseInt(parts[0]) || 0;
      const currentWickets = parts[1] ? parseInt(parts[1]) : 0;
      if (currentWickets < 10) {
        setScoreA(`${currentRuns}/${currentWickets + 1}`);
      }
    } else {
      const parts = scoreB.split('/');
      const currentRuns = parseInt(parts[0]) || 0;
      const currentWickets = parts[1] ? parseInt(parts[1]) : 0;
      if (currentWickets < 10) {
        setScoreB(`${currentRuns}/${currentWickets + 1}`);
      }
    }
  };

  // Increment ball counter by 0.1 over
  const incrementOver = (isTeamA) => {
    const currentOvers = parseFloat(isTeamA ? oversA : oversB) || 0.0;
    let overs = Math.floor(currentOvers);
    let balls = Math.round((currentOvers - overs) * 10);
    
    balls += 1;
    if (balls >= 6) {
      overs += 1;
      balls = 0;
    }
    
    const nextOvers = `${overs}.${balls}`;
    if (isTeamA) {
      setOversA(nextOvers);
    } else {
      setOversB(nextOvers);
    }
  };

  // Render Access Denied standard block if not logged in
  if (!user) {
    return (
      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-slate-950 px-4">
        <div className="max-w-md w-full rounded-2xl border border-slate-800 bg-slate-900/60 p-8 text-center backdrop-blur-md shadow-xl">
          <div className="inline-flex rounded-full bg-red-500/10 border border-red-500/20 p-4 text-red-400 mb-4">
            <Lock className="h-10 w-10" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Access Restrained</h2>
          <p className="text-slate-400 text-sm mb-6 leading-relaxed">
            The Admin Control Deck is protected. You must log in with authorized credentials to adjust matching parameters.
          </p>
          <div className="space-y-3">
            <Link 
              to="/login" 
              className="block w-full py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm transition-colors shadow shadow-blue-600/20"
            >
              Authenticate login
            </Link>
            <Link to="/dashboard" className="block text-xs text-slate-500 hover:text-slate-400">
              Return to public view
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-950 pb-16 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        
        {/* Header */}
        <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
          <div>
            <h2 className="text-3xl font-extrabold text-white flex items-center gap-2">
              <Sliders className="h-8 w-8 text-emerald-500" />
              Admin Scoring Panel
            </h2>
            <p className="text-sm text-slate-400 mt-1">Simulate live scores, overs, and broadcast commentaries in real time.</p>
          </div>
          <button
            onClick={logout}
            className="flex items-center gap-2 rounded-lg border border-red-500/30 bg-red-500/5 px-4 py-2 text-xs font-bold text-red-400 hover:bg-red-500/15"
          >
            <LogOut className="h-4 w-4" />
            Logout Session
          </button>
        </div>

        {/* Notices */}
        {error && (
          <div className="mb-6 flex items-center gap-2 rounded-lg bg-red-500/10 border border-red-500/20 p-4 text-sm text-red-400">
            <AlertTriangle className="h-5 w-5 shrink-0" />
            <span>{error}</span>
          </div>
        )}
        {successMsg && (
          <div className="mb-6 flex items-center gap-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 p-4 text-sm text-emerald-400 animate-pulse">
            <Sparkles className="h-5 w-5 shrink-0 text-emerald-400" />
            <span>{successMsg}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Scoring Deck (left, spans 2) */}
          <div className="lg:col-span-2 space-y-6">
            <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Tv className="h-5 w-5 text-blue-400" />
                  Scorecard Controller
                </h3>
                
                {/* Match selector dropdown */}
                <select
                  onChange={handleMatchSelect}
                  value={selectedMatch?._id || ''}
                  className="rounded-lg border border-slate-800 bg-slate-950 py-1.5 px-3 text-xs text-white focus:outline-none focus:border-blue-500"
                >
                  {matches.map(m => (
                    <option key={m._id} value={m._id}>{m.teamA} vs {m.teamB} ({m.status})</option>
                  ))}
                </select>
              </div>

              {selectedMatch ? (
                <form onSubmit={handleUpdateScore} className="space-y-6">
                  {/* Status & Batting Config */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-1">Match Status</label>
                      <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                        className="w-full rounded-lg border border-slate-800 bg-slate-950 py-2 px-3 text-sm text-white focus:outline-none"
                      >
                        <option value="Upcoming">Upcoming</option>
                        <option value="Live">Live</option>
                        <option value="Completed">Completed</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-1">Active Batting Team</label>
                      <select
                        value={currentBatting}
                        onChange={(e) => setCurrentBatting(e.target.value)}
                        className="w-full rounded-lg border border-slate-800 bg-slate-950 py-2 px-3 text-sm text-white focus:outline-none"
                      >
                        <option value={selectedMatch.teamA}>{selectedMatch.teamA}</option>
                        <option value={selectedMatch.teamB}>{selectedMatch.teamB}</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-1">Win Probability (% {selectedMatch.teamA})</label>
                      <div className="flex items-center gap-2">
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={winProbability}
                          onChange={(e) => setWinProbability(e.target.value)}
                          className="w-full"
                        />
                        <span className="text-sm font-bold text-white shrink-0 w-8">{winProbability}%</span>
                      </div>
                    </div>
                  </div>

                  {/* Team A Details Card */}
                  <div className="rounded-lg bg-slate-950/40 p-4 border border-slate-850">
                    <h4 className="text-xs font-bold text-blue-400 uppercase tracking-wide mb-3">{selectedMatch.teamA} (Team A)</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                      <div className="flex gap-4">
                        <div className="flex-1">
                          <label className="block text-[10px] text-slate-500 font-bold mb-1">SCORE (Runs/Wkts)</label>
                          <input
                            type="text"
                            value={scoreA}
                            onChange={(e) => setScoreA(e.target.value)}
                            className="w-full rounded bg-slate-900 border border-slate-850 px-2.5 py-1.5 text-sm text-white focus:outline-none"
                          />
                        </div>
                        <div className="flex-1">
                          <label className="block text-[10px] text-slate-500 font-bold mb-1">OVERS</label>
                          <input
                            type="text"
                            value={oversA}
                            onChange={(e) => setOversA(e.target.value)}
                            className="w-full rounded bg-slate-900 border border-slate-850 px-2.5 py-1.5 text-sm text-white focus:outline-none"
                          />
                        </div>
                      </div>
                      
                      {/* Macro Scorers buttons */}
                      <div className="flex flex-wrap gap-1.5 pt-2 md:pt-0 justify-end">
                        <button type="button" onClick={() => incrementScore(1, true)} className="px-2 py-1 rounded bg-slate-800 text-[10px] text-slate-300 font-bold hover:bg-slate-700">+1 R</button>
                        <button type="button" onClick={() => incrementScore(4, true)} className="px-2 py-1 rounded bg-slate-800 text-[10px] text-slate-350 font-bold hover:bg-slate-750 font-black text-emerald-400">+4 R</button>
                        <button type="button" onClick={() => incrementScore(6, true)} className="px-2 py-1 rounded bg-slate-800 text-[10px] text-slate-350 font-bold hover:bg-slate-750 font-black text-blue-400">+6 R</button>
                        <button type="button" onClick={() => addWicket(true)} className="px-2 py-1 rounded bg-red-650/20 border border-red-500/20 text-[10px] text-red-400 font-bold hover:bg-red-600/30">Wicket</button>
                        <button type="button" onClick={() => incrementOver(true)} className="px-2 py-1 rounded bg-slate-800 text-[10px] text-slate-300 font-bold hover:bg-slate-700">+Ball</button>
                      </div>
                    </div>
                  </div>

                  {/* Team B Details Card */}
                  <div className="rounded-lg bg-slate-950/40 p-4 border border-slate-850">
                    <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wide mb-3">{selectedMatch.teamB} (Team B)</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                      <div className="flex gap-4">
                        <div className="flex-1">
                          <label className="block text-[10px] text-slate-500 font-bold mb-1">SCORE (Runs/Wkts)</label>
                          <input
                            type="text"
                            value={scoreB}
                            onChange={(e) => setScoreB(e.target.value)}
                            className="w-full rounded bg-slate-900 border border-slate-850 px-2.5 py-1.5 text-sm text-white focus:outline-none"
                          />
                        </div>
                        <div className="flex-1">
                          <label className="block text-[10px] text-slate-500 font-bold mb-1">OVERS</label>
                          <input
                            type="text"
                            value={oversB}
                            onChange={(e) => setOversB(e.target.value)}
                            className="w-full rounded bg-slate-900 border border-slate-850 px-2.5 py-1.5 text-sm text-white focus:outline-none"
                          />
                        </div>
                      </div>
                      
                      {/* Macro Scorers buttons */}
                      <div className="flex flex-wrap gap-1.5 pt-2 md:pt-0 justify-end">
                        <button type="button" onClick={() => incrementScore(1, false)} className="px-2 py-1 rounded bg-slate-800 text-[10px] text-slate-300 font-bold hover:bg-slate-700">+1 R</button>
                        <button type="button" onClick={() => incrementScore(4, false)} className="px-2 py-1 rounded bg-slate-800 text-[10px] text-slate-350 font-bold hover:bg-slate-750 font-black text-emerald-400">+4 R</button>
                        <button type="button" onClick={() => incrementScore(6, false)} className="px-2 py-1 rounded bg-slate-800 text-[10px] text-slate-350 font-bold hover:bg-slate-750 font-black text-blue-400">+6 R</button>
                        <button type="button" onClick={() => addWicket(false)} className="px-2 py-1 rounded bg-red-650/20 border border-red-500/20 text-[10px] text-red-400 font-bold hover:bg-red-600/30">Wicket</button>
                        <button type="button" onClick={() => incrementOver(false)} className="px-2 py-1 rounded bg-slate-800 text-[10px] text-slate-300 font-bold hover:bg-slate-700">+Ball</button>
                      </div>
                    </div>
                  </div>

                  {/* Status Info Text input */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1">Live Match Status Description (broadcasted)</label>
                    <input
                      type="text"
                      value={matchStatusText}
                      onChange={(e) => setMatchStatusText(e.target.value)}
                      placeholder="Bangalore Blasters need 25 runs in 20 balls"
                      className="w-full rounded-lg border border-slate-800 bg-slate-950 py-2.5 px-4 text-sm text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  {/* Save button */}
                  <button
                    type="submit"
                    className="w-full py-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition-colors flex items-center justify-center gap-1.5 shadow-md shadow-emerald-600/20"
                  >
                    <Send className="h-4.5 w-4.5" />
                    Save & Broadcast Scorecard Updates
                  </button>
                </form>
              ) : (
                <div className="py-8 text-center text-slate-500">No match records configured.</div>
              )}
            </div>
          </div>

          {/* Commentary Feed logger (right, 1 col) */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6 h-fit">
            <h3 className="text-base font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-4 mb-6">
              <Volume2 className="h-5 w-5 text-indigo-450" />
              Commentary Logger
            </h3>

            {selectedMatch ? (
              <form onSubmit={handleAddCommentary} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Over Number</label>
                  <input
                    type="text"
                    value={commOver}
                    onChange={(e) => setCommOver(e.target.value)}
                    placeholder="e.g. 16.5"
                    className="w-full rounded-lg border border-slate-800 bg-slate-950 py-2 px-3.5 text-sm text-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Ball Event Type</label>
                  <select
                    value={commType}
                    onChange={(e) => setCommType(e.target.value)}
                    className="w-full rounded-lg border border-slate-800 bg-slate-950 py-2 px-3 text-sm text-white focus:outline-none"
                  >
                    <option value="normal">Normal Ball / Dot / Single</option>
                    <option value="four">Boundary (FOUR!)</option>
                    <option value="six">Maximum (SIX!)</option>
                    <option value="wicket">Dismissal (WICKET!)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Commentary Description Text</label>
                  <textarea
                    rows="4"
                    value={commText}
                    onChange={(e) => setCommText(e.target.value)}
                    placeholder="Bumrah to Maxwell, SIX! Length ball outside off, Maxwell launches it over the long-on boundary for a colossal six!"
                    className="w-full rounded-lg border border-slate-800 bg-slate-950 py-2 px-3 text-sm text-white focus:outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm transition-colors flex items-center justify-center gap-1.5"
                >
                  <Plus className="h-4 w-4" />
                  Append & Broadcast
                </button>
              </form>
            ) : (
              <div className="py-8 text-center text-slate-500">Configure a match first.</div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Admin;
