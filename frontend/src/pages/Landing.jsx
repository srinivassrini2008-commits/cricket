import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, Trophy, ShieldAlert, Award, ArrowRight } from 'lucide-react';

const Landing = () => {
  return (
    <div className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center bg-slate-950 overflow-hidden px-4">
      {/* Dynamic glow circles for premium styling */}
      <div className="absolute top-1/4 left-1/4 -z-10 h-72 w-72 rounded-full bg-blue-600/10 blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 -z-10 h-80 w-80 rounded-full bg-emerald-500/10 blur-[120px] pointer-events-none"></div>

      <div className="max-w-5xl w-full py-12 text-center">
        {/* Animated Badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-sm font-semibold text-emerald-400 mb-6 animate-pulse">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
          Final Year BCA Presentation Edition
        </div>

        {/* Heading */}
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight">
          Smart Cricket <br />
          <span className="bg-gradient-to-r from-blue-500 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
            Live Match Analytics Portal
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-base md:text-lg text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          Experience stadium atmosphere at home. A sports broadcast-inspired dashboard providing real-time scores, over-by-over graphs, Win-probability indicators, squad lists, and administrative controls.
        </p>

        {/* Call to Actions */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
          <Link 
            to="/dashboard" 
            className="flex items-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 px-8 py-4 text-base font-bold text-white transition-all transform hover:scale-[1.03] shadow-lg shadow-blue-500/30"
          >
            Launch Live Dashboard
            <ArrowRight className="h-5 w-5" />
          </Link>
          <Link 
            to="/login" 
            className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/50 hover:bg-slate-800 px-8 py-4 text-base font-bold text-slate-300 transition-all hover:text-white"
          >
            Admin Panel Login
          </Link>
        </div>

        {/* Core Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
          <div className="group rounded-xl border border-slate-800 bg-slate-900/40 p-6 transition-all hover:border-blue-500/30 hover:bg-slate-900/60 hover:shadow-lg hover:shadow-blue-500/5">
            <div className="mb-4 inline-block rounded-lg bg-blue-600/10 p-3 text-blue-400 group-hover:scale-110 transition-transform">
              <Activity className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Live Match Widget</h3>
            <p className="text-sm text-slate-400">Real-time statistics displaying match progress, run-rates, wickets, and scoreboard summaries.</p>
          </div>

          <div className="group rounded-xl border border-slate-800 bg-slate-900/40 p-6 transition-all hover:border-emerald-500/30 hover:bg-slate-900/60 hover:shadow-lg hover:shadow-emerald-500/5">
            <div className="mb-4 inline-block rounded-lg bg-emerald-600/10 p-3 text-emerald-400 group-hover:scale-110 transition-transform">
              <Trophy className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Win Probability</h3>
            <p className="text-sm text-slate-400">Dynamic win-prediction algorithm with responsive bar-charts using live match situation.</p>
          </div>

          <div className="group rounded-xl border border-slate-800 bg-slate-900/40 p-6 transition-all hover:border-cyan-500/30 hover:bg-slate-900/60 hover:shadow-lg hover:shadow-cyan-500/5">
            <div className="mb-4 inline-block rounded-lg bg-cyan-600/10 p-3 text-cyan-400 group-hover:scale-110 transition-transform">
              <Award className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Squad Rosters</h3>
            <p className="text-sm text-slate-400">Detailed list of all players and team rosters, sorting matches played, runs scored and roles.</p>
          </div>

          <div className="group rounded-xl border border-slate-800 bg-slate-900/40 p-6 transition-all hover:border-purple-500/30 hover:bg-slate-900/60 hover:shadow-lg hover:shadow-purple-500/5">
            <div className="mb-4 inline-block rounded-lg bg-purple-600/10 p-3 text-purple-400 group-hover:scale-110 transition-transform">
              <ShieldAlert className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Admin Scoring Deck</h3>
            <p className="text-sm text-slate-400">Administrative controller page to manually trigger scoring actions and add commentaries.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;
