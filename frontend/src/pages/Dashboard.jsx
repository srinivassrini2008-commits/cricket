import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { io } from 'socket.io-client';
import { 
  Activity, 
  MapPin, 
  ChevronRight, 
  TrendingUp, 
  AlertTriangle,
  Award, 
  Calendar,
  Layers
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

const Dashboard = () => {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [tickerText, setTickerText] = useState("CricScore Live Dashboard - Welcome! Select any match to view full scoreboard analysis.");

  // Fetch matches
  useEffect(() => {
    const fetchMatches = async () => {
      try {
        const res = await fetch(`${API_BASE}/matches`);
        const data = await res.json();
        if (data.success) {
          setMatches(data.data);
          // Set live commentary ticker text if there's a live match
          const live = data.data.find(m => m.status === 'Live');
          if (live) {
            setTickerText(`LATEST: ${live.teamA} vs ${live.teamB} at ${live.venue} -- Status: ${live.matchStatusText}`);
          }
        } else {
          setError(data.message || 'Failed to fetch match details.');
        }
      } catch (err) {
        console.error('Error fetching matches:', err);
        setError('Database connection error. Please verify MongoDB and backend are running.');
      } finally {
        setLoading(false);
      }
    };

    fetchMatches();

    // Socket.io Connection
    const socket = io(SOCKET_URL);

    socket.on('connect', () => {
      console.log('Socket.io connected on Dashboard');
    });

    // Listen for live score updates
    socket.on('matchUpdate', (updatedMatch) => {
      console.log('Socket.io match update received:', updatedMatch);
      setMatches(prevMatches => 
        prevMatches.map(m => m._id === updatedMatch._id ? updatedMatch : m)
      );
      if (updatedMatch.status === 'Live') {
        setTickerText(`LATEST: ${updatedMatch.teamA} vs ${updatedMatch.teamB} -- Score: ${updatedMatch.currentBatting === updatedMatch.teamA ? updatedMatch.teamA + ' ' + updatedMatch.scoreA : updatedMatch.teamB + ' ' + updatedMatch.scoreB} (${updatedMatch.matchStatusText})`);
      }
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-slate-950">
        <div className="text-center">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-500 border-t-transparent mx-auto mb-4"></div>
          <p className="text-slate-400">Loading Dashboard Portal...</p>
        </div>
      </div>
    );
  }

  // Split matches by status
  const liveMatches = matches.filter(m => m.status === 'Live');
  const completedMatches = matches.filter(m => m.status === 'Completed');
  const upcomingMatches = matches.filter(m => m.status === 'Upcoming');

  // Sample analytics data for charts
  const winProbData = liveMatches.length > 0 ? [
    { name: liveMatches[0].teamA, Probability: liveMatches[0].winProbability },
    { name: liveMatches[0].teamB, Probability: 100 - liveMatches[0].winProbability }
  ] : [
    { name: 'Team A', Probability: 50 },
    { name: 'Team B', Probability: 50 }
  ];

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-950 pb-12">
      {/* Commentary Ticker */}
      <div className="bg-slate-900 border-b border-slate-800 text-sm overflow-hidden py-2.5 px-6">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 shrink-0 bg-red-600 px-2 py-0.5 rounded text-xs font-bold text-white tracking-wider">
            <span className="live-pulse-dot bg-white"></span>
            FLASH
          </span>
          <div className="w-full relative whitespace-nowrap overflow-hidden">
            <p className="inline-block pl-[100%] animate-[ticker_35s_linear_infinite] text-slate-300 font-semibold">
              {tickerText}
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Error Notification */}
        {error && (
          <div className="mb-6 flex items-start gap-3 rounded-lg bg-yellow-500/10 border border-yellow-500/20 p-4 text-sm text-yellow-400 shadow-lg">
            <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold">System Connection Notice: </span>
              <span>{error}</span>
              <p className="mt-1 text-xs text-slate-400">Ensure `npm run dev` is running on `/backend` and your local MongoDB service is started.</p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Matches column (left, spans 2 cols) */}
          <div className="lg:col-span-2 space-y-8">
            {/* Live Matches Section */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
                  <span className="live-pulse-dot"></span>
                  Live Matches
                </h2>
              </div>
              
              {liveMatches.length > 0 ? (
                liveMatches.map((match) => (
                  <div key={match._id} className="relative rounded-2xl border border-blue-500/30 bg-slate-900/60 p-6 shadow-xl backdrop-blur-md overflow-hidden group hover:border-blue-500/50 transition-all">
                    {/* Top banner */}
                    <div className="flex justify-between items-center mb-6">
                      <span className="text-xs text-slate-400 font-semibold flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-blue-500" />
                        {match.venue}
                      </span>
                      <span className="flex items-center gap-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 text-xs font-bold text-emerald-400">
                        <span className="live-pulse-dot"></span>
                        LIVE
                      </span>
                    </div>

                    {/* Scores layout */}
                    <div className="grid grid-cols-5 gap-4 items-center">
                      {/* Team A */}
                      <div className="col-span-2 text-center">
                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-800 text-lg font-bold text-white mb-2 shadow">
                          {match.teamALogo}
                        </div>
                        <h3 className="font-bold text-white text-base truncate">{match.teamA}</h3>
                        <p className="text-xl font-extrabold text-white mt-1">{match.scoreA}</p>
                        <p className="text-xs text-slate-400 font-medium">({match.oversA} Ov)</p>
                      </div>

                      {/* VS Divider */}
                      <div className="col-span-1 text-center">
                        <span className="text-xs font-extrabold text-blue-500 bg-blue-500/10 px-2.5 py-1 rounded-full border border-blue-500/20">VS</span>
                      </div>

                      {/* Team B */}
                      <div className="col-span-2 text-center">
                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-800 text-lg font-bold text-white mb-2 shadow">
                          {match.teamBLogo}
                        </div>
                        <h3 className="font-bold text-white text-base truncate">{match.teamB}</h3>
                        <p className="text-xl font-extrabold text-white mt-1">{match.scoreB}</p>
                        <p className="text-xs text-slate-400 font-medium">({match.oversB} Ov)</p>
                      </div>
                    </div>

                    {/* Status bar */}
                    <div className="mt-6 border-t border-slate-800 pt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-center sm:text-left">
                      <p className="text-sm font-semibold text-emerald-400 animate-neon-text">{match.matchStatusText}</p>
                      <Link 
                        to={`/live-match`} 
                        className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 px-4 py-2 text-xs font-bold text-white transition-colors"
                      >
                        Enter Broadcast Room
                        <ChevronRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                ))
              ) : (
                <div className="rounded-xl border border-slate-800 bg-slate-900/30 p-8 text-center text-slate-500">
                  No matches are currently active. Update matches status to 'Live' in Admin Panel to display here.
                </div>
              )}
            </div>

            {/* Completed & Upcoming section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Completed Matches */}
              <div>
                <h3 className="text-lg font-bold text-slate-300 flex items-center gap-2 mb-4">
                  <Calendar className="h-5 w-5 text-slate-400" />
                  Recent Results
                </h3>
                <div className="space-y-4">
                  {completedMatches.length > 0 ? (
                    completedMatches.map(m => (
                      <div key={m._id} className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
                        <div className="flex justify-between text-xs text-slate-400 mb-2">
                          <span>{m.venue}</span>
                          <span className="font-semibold text-slate-400 bg-slate-800 px-1.5 py-0.5 rounded">RESULTS</span>
                        </div>
                        <div className="flex items-center justify-between font-bold text-sm text-white mb-2">
                          <span>{m.teamA}</span>
                          <span>{m.scoreA}</span>
                        </div>
                        <div className="flex items-center justify-between font-bold text-sm text-white mb-3">
                          <span>{m.teamB}</span>
                          <span>{m.scoreB}</span>
                        </div>
                        <p className="text-xs font-bold text-blue-400 border-t border-slate-800/60 pt-2">{m.matchStatusText}</p>
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-slate-500">No completed matches recorded.</p>
                  )}
                </div>
              </div>

              {/* Upcoming Matches */}
              <div>
                <h3 className="text-lg font-bold text-slate-300 flex items-center gap-2 mb-4">
                  <Layers className="h-5 w-5 text-slate-400" />
                  Fixtures
                </h3>
                <div className="space-y-4">
                  {upcomingMatches.length > 0 ? (
                    upcomingMatches.map(m => (
                      <div key={m._id} className="rounded-xl border border-slate-800 bg-slate-900/40 p-4">
                        <div className="flex justify-between text-xs text-slate-400 mb-2">
                          <span>{m.venue}</span>
                          <span className="font-semibold text-indigo-400 bg-indigo-500/10 px-1.5 py-0.5 rounded">UPCOMING</span>
                        </div>
                        <div className="flex items-center justify-between font-bold text-sm text-white mb-2">
                          <span>{m.teamA}</span>
                          <span className="text-xs text-slate-500 font-normal">vs</span>
                          <span>{m.teamB}</span>
                        </div>
                        <p className="text-xs text-slate-400 border-t border-slate-800/60 pt-2 font-medium">{m.matchStatusText}</p>
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-slate-500">No upcoming fixtures recorded.</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right sidebar column (analytics widgets) */}
          <div className="space-y-6">
            {/* Win Probability Widget */}
            {liveMatches.length > 0 && (
              <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-5">
                <h3 className="text-sm font-bold tracking-wide uppercase text-slate-400 mb-4 flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-emerald-400" />
                  Live Win Probability
                </h3>
                
                {/* Visual probability meter bar */}
                <div className="mb-4">
                  <div className="flex justify-between text-xs font-extrabold text-white mb-2">
                    <span>{liveMatches[0].teamA} ({liveMatches[0].winProbability}%)</span>
                    <span>{liveMatches[0].teamB} ({100 - liveMatches[0].winProbability}%)</span>
                  </div>
                  <div className="w-full h-4.5 rounded-full overflow-hidden flex bg-slate-800 shadow-inner">
                    <div 
                      className="bg-gradient-to-r from-blue-600 to-cyan-500 transition-all duration-700 h-full border-r border-slate-950" 
                      style={{ width: `${liveMatches[0].winProbability}%` }}
                    />
                    <div 
                      className="bg-gradient-to-r from-emerald-500 to-green-600 transition-all duration-700 h-full" 
                      style={{ width: `${100 - liveMatches[0].winProbability}%` }}
                    />
                  </div>
                </div>

                {/* Micro chart using Recharts */}
                <div className="h-48 w-full mt-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={winProbData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                      <XAxis dataKey="name" stroke="#64748b" fontSize={11} tickLine={false} />
                      <YAxis stroke="#64748b" fontSize={11} tickLine={false} domain={[0, 100]} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', color: '#fff' }}
                        itemStyle={{ color: '#22c55e' }}
                      />
                      <Bar dataKey="Probability" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={40} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}

            {/* Tournament Leaders Widget */}
            <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-5">
              <h3 className="text-sm font-bold tracking-wide uppercase text-slate-400 mb-4 flex items-center gap-2">
                <Award className="h-4 w-4 text-blue-400" />
                Tournament Statistics
              </h3>
              
              <div className="space-y-4">
                {/* Orange cap */}
                <div className="flex items-center justify-between rounded-lg bg-slate-950/60 p-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-500/10 text-orange-400 border border-orange-500/20 font-bold">
                      OC
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 font-semibold">Orange Cap (Most Runs)</p>
                      <p className="text-sm font-bold text-white">Virat Kohli</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-extrabold text-orange-400">450 Runs</p>
                    <p className="text-xs text-slate-500">SR: 138.9</p>
                  </div>
                </div>

                {/* Purple cap */}
                <div className="flex items-center justify-between rounded-lg bg-slate-950/60 p-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-purple-500/10 text-purple-400 border border-purple-500/20 font-bold">
                      PC
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 font-semibold">Purple Cap (Most Wickets)</p>
                      <p className="text-sm font-bold text-white">Jasprit Bumrah</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-extrabold text-purple-400">15 Wkts</p>
                    <p className="text-xs text-slate-500">Econ: 6.54</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
