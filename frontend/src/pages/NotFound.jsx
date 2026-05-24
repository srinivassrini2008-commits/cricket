import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, Home } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center bg-slate-950 px-4 text-center">
      <div className="inline-flex rounded-full bg-yellow-500/10 border border-yellow-500/20 p-6 text-yellow-400 mb-6 animate-bounce">
        <ShieldAlert className="h-14 w-14" />
      </div>
      <h1 className="text-5xl font-extrabold text-white tracking-tight">404</h1>
      <h2 className="text-xl font-bold text-slate-300 mt-2">Innings Terminated (Page Not Found)</h2>
      <p className="text-slate-450 text-sm max-w-sm mt-3 mb-8 leading-relaxed">
        The requested delivery seems to be a wide ball. The page you are looking for has been moved or does not exist.
      </p>
      <Link 
        to="/dashboard" 
        className="flex items-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 px-6 py-3 text-sm font-bold text-white transition-all transform hover:scale-[1.02] shadow"
      >
        <Home className="h-4 w-4" />
        Return to Dashboard
      </Link>
    </div>
  );
};

export default NotFound;
