import React, { useState, useEffect } from 'react';
import { Users, Search, Filter, ShieldAlert, Award } from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const Players = () => {
  const [players, setPlayers] = useState([]);
  const [filteredPlayers, setFilteredPlayers] = useState([]);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [teamFilter, setTeamFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Available unique teams to populate filter dropdown
  const [teamsList, setTeamsList] = useState([]);

  useEffect(() => {
    const fetchPlayers = async () => {
      try {
        const res = await fetch(`${API_BASE}/players`);
        const data = await res.json();
        if (data.success) {
          setPlayers(data.data);
          setFilteredPlayers(data.data);

          // Extract unique list of teams
          const teams = [...new Set(data.data.map(p => p.team))];
          setTeamsList(teams);
        } else {
          setError('Failed to fetch player directory.');
        }
      } catch (err) {
        console.error('Error fetching players:', err);
        setError('Database connection error. Please verify the server is running.');
      } finally {
        setLoading(false);
      }
    };

    fetchPlayers();
  }, []);

  // Filter logic runs whenever search, roleFilter, or teamFilter changes
  useEffect(() => {
    let result = players;

    if (search.trim() !== '') {
      result = result.filter(p => 
        p.playerName.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (roleFilter !== '') {
      result = result.filter(p => p.role === roleFilter);
    }

    if (teamFilter !== '') {
      result = result.filter(p => p.team.toLowerCase() === teamFilter.toLowerCase());
    }

    setFilteredPlayers(result);
  }, [search, roleFilter, teamFilter, players]);

  if (loading) {
    return (
      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-slate-950">
        <div className="text-center">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-500 border-t-transparent mx-auto mb-4"></div>
          <p className="text-slate-400">Loading Player Directory...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-950 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        
        {/* Title */}
        <div className="mb-8">
          <h2 className="text-3xl font-extrabold text-white flex items-center gap-2">
            <Users className="h-8 w-8 text-blue-500" />
            Player Directory
          </h2>
          <p className="text-sm text-slate-400 mt-1">Search players across all tournament squads and view individual cricket carrier profiles.</p>
        </div>

        {error && (
          <div className="mb-6 rounded-lg bg-yellow-500/10 border border-yellow-500/20 p-4 text-sm text-yellow-400">
            <span className="font-bold">System Connection Notice: </span>
            <span>{error}</span>
          </div>
        )}

        {/* Filter controls deck */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-5 mb-8 backdrop-blur-md grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Text Search */}
          <div className="relative">
            <Search className="absolute left-3 top-3.5 h-4 w-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search player name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-slate-800 bg-slate-950 py-2.5 pl-9 pr-4 text-sm text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
            />
          </div>

          {/* Role Filter */}
          <div className="relative">
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="w-full rounded-lg border border-slate-800 bg-slate-950 py-2.5 px-4 text-sm text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none appearance-none"
            >
              <option value="">Filter by Role</option>
              <option value="Batsman">Batsman</option>
              <option value="Bowler">Bowler</option>
              <option value="All-Rounder">All-Rounder</option>
              <option value="Wicket-Keeper">Wicket-Keeper</option>
            </select>
          </div>

          {/* Team Filter */}
          <div className="relative">
            <select
              value={teamFilter}
              onChange={(e) => setTeamFilter(e.target.value)}
              className="w-full rounded-lg border border-slate-800 bg-slate-950 py-2.5 px-4 text-sm text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none appearance-none"
            >
              <option value="">Filter by Team</option>
              {teamsList.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>

          {/* Matches Count counter */}
          <div className="flex items-center justify-end pr-2 text-xs font-bold text-slate-400">
            Showing {filteredPlayers.length} of {players.length} players
          </div>
        </div>

        {/* Players Grid */}
        {filteredPlayers.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredPlayers.map((player) => (
              <div 
                key={player._id} 
                className="group rounded-2xl border border-slate-800 bg-slate-900/60 p-5 hover:border-blue-500/40 hover:shadow-lg hover:shadow-blue-500/5 transition-all text-left relative overflow-hidden"
              >
                {/* Visual role tag color band */}
                <div className={`absolute top-0 right-0 h-1.5 w-full ${
                  player.role === 'Batsman' ? 'bg-orange-500' :
                  player.role === 'Bowler' ? 'bg-purple-500' :
                  player.role === 'All-Rounder' ? 'bg-emerald-500' :
                  'bg-cyan-500'
                }`} />

                {/* Player details */}
                <h3 className="text-base font-bold text-white group-hover:text-blue-400 transition-colors mt-2">{player.playerName}</h3>
                <p className="text-xs text-slate-400 font-semibold">{player.team}</p>

                {/* Role Badge */}
                <span className={`inline-block text-[10px] font-black uppercase tracking-wider rounded px-2 py-0.5 mt-3 ${
                  player.role === 'Batsman' ? 'bg-orange-500/10 text-orange-400 border border-orange-500/20' :
                  player.role === 'Bowler' ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' :
                  player.role === 'All-Rounder' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                  'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20'
                }`}>
                  {player.role}
                </span>

                {/* Profile career stats grid */}
                <div className="grid grid-cols-2 gap-3 mt-5 pt-4 border-t border-slate-800/80 text-xs">
                  <div>
                    <p className="text-slate-500 font-semibold">Matches</p>
                    <p className="font-extrabold text-white">{player.matches}</p>
                  </div>
                  <div>
                    {player.role === 'Bowler' ? (
                      <>
                        <p className="text-purple-400 font-semibold">Wickets</p>
                        <p className="font-extrabold text-white">{player.wickets}</p>
                      </>
                    ) : (
                      <>
                        <p className="text-orange-400 font-semibold">Runs</p>
                        <p className="font-extrabold text-white">{player.runs}</p>
                      </>
                    )}
                  </div>
                  <div className="col-span-2">
                    {player.role === 'Bowler' ? (
                      <p className="text-[10px] text-slate-500">Economy: 6.54 (Seeded avg)</p>
                    ) : (
                      <p className="text-[10px] text-slate-500">Strike Rate: <span className="font-bold text-slate-400">{player.strikeRate}</span></p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-slate-850 bg-slate-905 p-12 text-center text-slate-500">
            No matching players found. Adjust search filter criteria.
          </div>
        )}

      </div>
    </div>
  );
};

export default Players;
