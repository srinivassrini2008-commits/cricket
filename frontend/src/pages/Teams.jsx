import React, { useState, useEffect } from 'react';
import { Trophy, Users, ShieldAlert, Award } from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const Teams = () => {
  const [teams, setTeams] = useState([]);
  const [players, setPlayers] = useState([]);
  const [expandedTeam, setExpandedTeam] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [teamsRes, playersRes] = await Promise.all([
          fetch(`${API_BASE}/teams`),
          fetch(`${API_BASE}/players`)
        ]);

        const teamsData = await teamsRes.json();
        const playersData = await playersRes.json();

        if (teamsData.success && playersData.success) {
          setTeams(teamsData.data);
          setPlayers(playersData.data);
        } else {
          setError('Failed to fetch squad information.');
        }
      } catch (err) {
        console.error('Error fetching teams:', err);
        setError('Database connection error. Please verify the server is running.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const toggleSquad = (teamName) => {
    if (expandedTeam === teamName) {
      setExpandedTeam(null);
    } else {
      setExpandedTeam(teamName);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-slate-950">
        <div className="text-center">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-500 border-t-transparent mx-auto mb-4"></div>
          <p className="text-slate-400">Loading Tournament Squads...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-950 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <h2 className="text-3xl font-extrabold text-white flex items-center gap-2">
            <Trophy className="h-8 w-8 text-blue-500" />
            Tournament Teams
          </h2>
          <p className="text-sm text-slate-400 mt-1">Explore current team Standings and click on cards to expand squad rosters.</p>
        </div>

        {error && (
          <div className="mb-6 rounded-lg bg-yellow-500/10 border border-yellow-500/20 p-4 text-sm text-yellow-400">
            <span className="font-bold">System Connection Notice: </span>
            <span>{error}</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {teams.map((team) => {
            const squad = players.filter(p => p.team.toLowerCase() === team.teamName.toLowerCase());
            const isExpanded = expandedTeam === team.teamName;

            return (
              <div 
                key={team._id} 
                className={`rounded-2xl border bg-slate-900/60 p-6 transition-all backdrop-blur-md overflow-hidden ${
                  isExpanded ? 'border-blue-500 shadow-lg shadow-blue-500/10' : 'border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-slate-800 text-base font-extrabold text-white shadow">
                      {team.logo || team.teamName.substring(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white leading-tight">{team.teamName}</h3>
                      <p className="text-xs text-slate-400 font-semibold mt-0.5">Captain: {team.captain}</p>
                    </div>
                  </div>
                </div>

                {/* Team Standings Widget */}
                <div className="grid grid-cols-3 gap-2 bg-slate-950/40 rounded-lg p-2.5 text-center text-xs border border-slate-850 mb-4">
                  <div>
                    <p className="text-slate-500 font-bold uppercase text-[9px]">Played</p>
                    <p className="font-bold text-slate-200 text-sm">{team.wins + team.losses}</p>
                  </div>
                  <div>
                    <p className="text-emerald-500 font-bold uppercase text-[9px]">Wins</p>
                    <p className="font-bold text-emerald-400 text-sm">{team.wins}</p>
                  </div>
                  <div>
                    <p className="text-red-500 font-bold uppercase text-[9px]">Losses</p>
                    <p className="font-bold text-red-400 text-sm">{team.losses}</p>
                  </div>
                </div>

                {/* Squad toggle button */}
                <button
                  onClick={() => toggleSquad(team.teamName)}
                  className={`w-full py-2 px-4 rounded-lg text-xs font-bold transition-colors flex items-center justify-center gap-1.5 ${
                    isExpanded 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-slate-800 text-slate-350 hover:bg-slate-750 hover:text-white'
                  }`}
                >
                  <Users className="h-4 w-4" />
                  {isExpanded ? 'Collapse Squad list' : `View Squad (${squad.length} Players)`}
                </button>

                {/* Expanded Squad roster accordion */}
                {isExpanded && (
                  <div className="mt-4 border-t border-slate-800/80 pt-4 space-y-2 animate-[slide-in-right_0.2s_ease-out]">
                    <h4 className="text-[10px] font-black uppercase text-slate-500 tracking-wider mb-2 flex items-center gap-1">
                      <Award className="h-3.5 w-3.5 text-blue-500" />
                      OFFICIAL SQUAD LIST
                    </h4>
                    {squad.length > 0 ? (
                      <div className="max-h-52 overflow-y-auto space-y-1.5 pr-1">
                        {squad.map((p) => (
                          <div 
                            key={p._id} 
                            className="flex justify-between items-center bg-slate-950/60 rounded p-2 text-xs border border-slate-850/60"
                          >
                            <div>
                              <p className="font-semibold text-white">{p.playerName}</p>
                              <p className="text-[10px] text-slate-500 font-medium">{p.role}</p>
                            </div>
                            <div className="text-right">
                              {p.role === 'Bowler' ? (
                                <p className="font-bold text-emerald-400">{p.wickets} Wkts</p>
                              ) : (
                                <p className="font-bold text-orange-400">{p.runs} Runs</p>
                              )}
                              <p className="text-[9px] text-slate-500">M: {p.matches}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-slate-500 py-2">No squad rosters registered for this team.</p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Teams;
