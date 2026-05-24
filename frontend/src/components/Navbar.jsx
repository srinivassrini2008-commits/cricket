import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Activity, User, LogIn } from 'lucide-react';

const Navbar = ({ onMenuClick }) => {
  const { user } = useContext(AuthContext);

  return (
    <header className="sticky top-0 z-40 flex h-16 w-full items-center justify-between border-b border-slate-800 bg-slate-900/90 px-6 backdrop-blur-md">
      <div className="flex items-center gap-3">
        {onMenuClick && (
          <button 
            onClick={onMenuClick} 
            className="rounded p-1 hover:bg-slate-800 md:hidden"
            aria-label="Toggle menu"
          >
            <Activity className="h-6 w-6 text-emerald-500" />
          </button>
        )}
        <Link to="/" className="flex items-center gap-2 font-bold tracking-wider text-white">
          <span className="flex items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-emerald-500 p-1.5 text-white">
            <Activity className="h-5 w-5" />
          </span>
          <span className="text-xl bg-gradient-to-r from-white via-slate-200 to-emerald-400 bg-clip-text text-transparent font-extrabold">
            CricScore Live
          </span>
        </Link>
      </div>

      <div className="flex items-center gap-4">
        {/* Pulsing Live indicator */}
        <div className="flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
          <span className="live-pulse-dot"></span>
          <span>ON AIR</span>
        </div>

        {/* User profile / Login trigger */}
        {user ? (
          <div className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-950 px-3 py-1.5 text-sm text-slate-300">
            <User className="h-4 w-4 text-blue-400" />
            <span className="hidden sm:inline font-medium">{user.name}</span>
          </div>
        ) : (
          <Link 
            to="/login" 
            className="flex items-center gap-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 px-4 py-1.5 text-sm font-semibold text-white transition-all shadow-md shadow-blue-600/20"
          >
            <LogIn className="h-4 w-4" />
            <span>Login</span>
          </Link>
        )}
      </div>
    </header>
  );
};

export default Navbar;
