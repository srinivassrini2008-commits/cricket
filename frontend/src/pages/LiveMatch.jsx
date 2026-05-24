import React, { useState, useEffect } from 'react';
import { io } from 'socket.io-client';
import { 
  Tv, 
  MapPin, 
  TrendingUp, 
  Activity,
  AlertCircle,
  FileText,
  User,
  ShieldCheck
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

const LiveMatch = () => {
  const [match, setMatch] = useState(null);
  const [commentaries, setCommentaries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch match details and commentaries
  useEffect(() => {
    const fetchLiveMatch = async () => {
      try {
        const res = await fetch(`${API_BASE}/matches`);
        const data = await res.json();
        if (data.success) {
          const live = data.data.find(m => m.status === 'Live');
          if (live) {
            setMatch(live);
            fetchCommentary(live._id);
          } else {
            setError("No matches are currently 'Live'. Use the Admin Panel to start one.");
          }
        }
      } catch (err) {
        console.error('Error fetching live match:', err);
        setError("Network error. Please make sure the server is running.");
      } finally {
        setLoading(false);
      }
    };

    const fetchCommentary = async (matchId) => {
      try {
        const res = await fetch(`${API_BASE}/matches/${matchId}/commentary`);
        const data = await res.json();
        if (data.success) {
          setCommentaries(data.data);
        }
      } catch (err) {
        console.error('Error fetching commentary:', err);
      }
    };

    fetchLiveMatch();

    // Socket.io Connection
    const socket = io(SOCKET_URL);

    socket.on('connect', () => {
      console.log('Socket.io connected on Live Match Page');
    });

    // Listen for scorecard updates
    socket.on('matchUpdate', (updatedMatch) => {
      if (updatedMatch.status === 'Live') {
        console.log('Live Match page scorecard updated:', updatedMatch);
        setMatch(updatedMatch);
      } else {
        // If the live match status changes (e.g. Completed)
        setError("The match has concluded or status updated. Go to Dashboard.");
        setMatch(null);
      }
    });

    // Listen for new commentary
    socket.on('commentaryUpdate', (data) => {
      console.log('New commentary received via socket:', data);
      if (match && data.matchId === match._id) {
        setCommentaries(prev => [data.commentary, ...prev]);
      } else {
        // Fallback: re-fetch commentary
        fetchLiveMatch();
      }
    });

    return () => {
      socket.disconnect();
    };
  }, [match?._id]);

  if (loading) {
    return (
      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-slate-950">
        <div className="text-center">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-500 border-t-transparent mx-auto mb-4"></div>
          <p className="text-slate-400">Loading Live Broadcast Room...</p>
        </div>
      </div>
    );
  }

  if (error || !match) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <div className="inline-flex rounded-full bg-slate-900 border border-slate-800 p-6 text-slate-500 mb-6">
          <Tv className="h-12 w-12" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">No Live Match Found</h2>
        <p className="text-slate-400 mb-6 max-w-md mx-auto">
          {error || "There are no matches currently tagged as 'Live' in the database."}
        </p>
        <div className="rounded-lg border border-blue-500/20 bg-blue-500/5 p-4 text-sm text-blue-400 max-w-md mx-auto">
          <span className="font-bold">Presentation tip:</span> Log in to the <a href="/login" className="underline font-extrabold hover:text-white">Admin Panel</a> using the preloaded credentials, and set one of the matches to "Live" status, or add commentary to test.
        </div>
      </div>
    );
  }

  // Mock score progression over overs for chart representation
  const scoreProgressionData = [
    { over: 2, RunRate: 6.0, score: 12 },
    { over: 4, RunRate: 7.2, score: 29 },
    { over: 6, RunRate: 8.5, score: 51 },
    { over: 8, RunRate: 7.8, score: 62 },
    { over: 10, RunRate: 7.5, score: 75 },
    { over: 12, RunRate: 8.2, score: 98 },
    { over: 14, RunRate: 8.8, score: 123 },
    { over: 16, RunRate: 9.0, score: 144 },
    { over: 18, RunRate: 9.4, score: 169 }
  ];

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-950 pb-16">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        
        {/* Match Header Screen */}
        <div className="rounded-2xl border border-blue-500/20 bg-slate-900/60 p-6 md:p-8 shadow-xl backdrop-blur-md mb-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-6">
            <span className="text-xs font-semibold text-slate-400 flex items-center gap-1">
              <MapPin className="h-4 w-4 text-blue-500" />
              {match.venue}
            </span>
            <div className="flex items-center gap-2 rounded-full border border-red-500/20 bg-red-500/10 px-3.5 py-1 text-xs font-bold text-red-400">
              <span className="live-pulse-dot bg-red-500"></span>
              LIVE BROADCAST
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-7 gap-6 items-center">
            {/* Team A */}
            <div className="md:col-span-2 text-center">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-slate-800 text-2xl font-extrabold text-white mb-3 shadow-lg">
                {match.teamALogo}
              </div>
              <h2 className="text-xl font-bold text-white">{match.teamA}</h2>
              <p className="text-2xl font-extrabold text-white mt-1">{match.scoreA}</p>
              <p className="text-xs text-slate-400 font-semibold">({match.oversA} Overs)</p>
            </div>

            {/* Match Status Banner */}
            <div className="md:col-span-3 text-center py-4 bg-slate-950/50 rounded-xl border border-slate-800/80">
              <span className="text-xs font-extrabold tracking-widest text-blue-500 bg-blue-500/10 px-3.5 py-1 rounded-full uppercase">Vs Match</span>
              <p className="text-lg font-bold text-emerald-400 mt-4 px-2 animate-neon-text">{match.matchStatusText}</p>
              <p className="text-xs text-slate-500 mt-1">Target Score: Not Specified</p>
            </div>

            {/* Team B */}
            <div className="md:col-span-2 text-center">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-slate-800 text-2xl font-extrabold text-white mb-3 shadow-lg">
                {match.teamBLogo}
              </div>
              <h2 className="text-xl font-bold text-white">{match.teamB}</h2>
              <p className="text-2xl font-extrabold text-white mt-1">{match.scoreB}</p>
              <p className="text-xs text-slate-400 font-semibold">({match.oversB} Overs)</p>
            </div>
          </div>

          {/* Win Probability Slider */}
          <div className="mt-8 border-t border-slate-800 pt-6">
            <div className="flex justify-between text-xs font-bold text-slate-400 mb-2">
              <span>{match.teamA} Win Prob: {match.winProbability}%</span>
              <span>{match.teamB} Win Prob: {100 - match.winProbability}%</span>
            </div>
            <div className="w-full h-3 rounded-full flex bg-slate-800 overflow-hidden">
              <div 
                className="bg-blue-600 transition-all duration-500 h-full" 
                style={{ width: `${match.winProbability}%` }}
              />
              <div 
                className="bg-emerald-500 transition-all duration-500 h-full" 
                style={{ width: `${100 - match.winProbability}%` }}
              />
            </div>
          </div>
        </div>

        {/* Live Scorers Tables */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Batsmen & Bowlers scorecard */}
            <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6">
              <h3 className="text-base font-bold text-white flex items-center gap-2 mb-4">
                <User className="h-5 w-5 text-blue-400" />
                Current Batter partnership
              </h3>
              
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-850 text-slate-400 text-xs font-bold uppercase">
                      <th className="py-2.5">Batter</th>
                      <th className="py-2.5 text-center">Runs</th>
                      <th className="py-2.5 text-center">Balls</th>
                      <th className="py-2.5 text-right">SR</th>
                    </tr>
                  </thead>
                  <tbody>
                    {match.batsmen && match.batsmen.length > 0 ? (
                      match.batsmen.map((b) => (
                        <tr key={b.playerName} className="border-b border-slate-850/50 text-white font-medium">
                          <td className="py-3 flex items-center gap-1.5 font-semibold">
                            {b.isStriker && <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping shrink-0"></span>}
                            {b.playerName} {b.isStriker && <span className="text-xs font-extrabold text-emerald-400">*</span>}
                          </td>
                          <td className="py-3 text-center">{b.runs}</td>
                          <td className="py-3 text-center text-slate-350">{b.balls}</td>
                          <td className="py-3 text-right text-slate-350">{b.strikeRate}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="4" className="py-4 text-center text-slate-500">No active batsmen recorded.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <h3 className="text-base font-bold text-white flex items-center gap-2 mt-8 mb-4">
                <ShieldCheck className="h-5 w-5 text-emerald-400" />
                Current Bowlers spell
              </h3>
              
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-850 text-slate-400 text-xs font-bold uppercase">
                      <th className="py-2.5">Bowler</th>
                      <th className="py-2.5 text-center">Overs</th>
                      <th className="py-2.5 text-center">Runs</th>
                      <th className="py-2.5 text-center">Wickets</th>
                      <th className="py-2.5 text-right">Econ</th>
                    </tr>
                  </thead>
                  <tbody>
                    {match.bowlers && match.bowlers.length > 0 ? (
                      match.bowlers.map((bw) => (
                        <tr key={bw.playerName} className="border-b border-slate-850/50 text-white font-medium">
                          <td className="py-3 font-semibold">{bw.playerName}</td>
                          <td className="py-3 text-center">{bw.overs}</td>
                          <td className="py-3 text-center text-slate-350">{bw.runsConceded}</td>
                          <td className="py-3 text-center text-red-400 font-extrabold">{bw.wickets}</td>
                          <td className="py-3 text-right text-slate-350">{bw.economy}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="5" className="py-4 text-center text-slate-500">No active bowlers recorded.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Over-by-Over Score Chart */}
            <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6">
              <h3 className="text-base font-bold text-white flex items-center gap-2 mb-4">
                <TrendingUp className="h-5 w-5 text-cyan-400" />
                Score progression (Mock analysis)
              </h3>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={scoreProgressionData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <XAxis dataKey="over" stroke="#64748b" fontSize={11} unit=" Over" />
                    <YAxis stroke="#64748b" fontSize={11} />
                    <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', color: '#fff' }} />
                    <Area type="monotone" dataKey="score" stroke="#3b82f6" fill="rgba(59, 130, 246, 0.1)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Commentary column (right, 1 col) */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-6 flex flex-col h-[600px]">
            <h3 className="text-base font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-3 mb-4 shrink-0">
              <FileText className="h-5 w-5 text-indigo-400" />
              Live Commentary Feed
            </h3>

            <div className="flex-1 overflow-y-auto space-y-4 pr-1">
              {commentaries.length > 0 ? (
                commentaries.map((com) => {
                  let styleClass = 'border-slate-800/80 bg-slate-950/40 text-slate-300';
                  let overBadge = 'bg-slate-800 text-slate-400';
                  
                  if (com.type === 'wicket') {
                    styleClass = 'border-red-500/30 bg-red-950/20 text-red-200';
                    overBadge = 'bg-red-500 text-white font-extrabold';
                  } else if (com.type === 'four' || com.type === 'six') {
                    styleClass = 'border-emerald-500/30 bg-emerald-950/20 text-emerald-200';
                    overBadge = 'bg-emerald-500 text-slate-950 font-extrabold';
                  }

                  return (
                    <div 
                      key={com._id} 
                      className={`commentary-card-new rounded-lg border p-3 text-xs leading-relaxed transition-all ${styleClass}`}
                    >
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-black shrink-0 ${overBadge}`}>
                          Ov {com.over}
                        </span>
                        {com.type === 'wicket' && <span className="font-extrabold text-red-500">WICKET</span>}
                        {(com.type === 'four' || com.type === 'six') && <span className="font-extrabold text-emerald-400">{com.type.toUpperCase()}</span>}
                      </div>
                      <p>{com.text}</p>
                    </div>
                  );
                })
              ) : (
                <div className="text-center text-slate-500 py-12 text-xs">
                  No commentary events recorded yet. Events will broadcast here.
                </div>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default LiveMatch;
