import React, { useState, useContext, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Lock, Mail, AlertCircle, CheckCircle } from 'lucide-react';

const Login = () => {
  const { login, user, error: authError } = useContext(AuthContext);
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // If already logged in, redirect to admin
    if (user) {
      navigate('/admin');
    }
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    if (!email || !password) {
      setError('Please fill in all fields.');
      setLoading(false);
      return;
    }

    const result = await login(email, password);
    setLoading(false);

    if (result.success) {
      navigate('/admin');
    } else {
      setError(result.message || 'Login failed. Please verify credentials.');
    }
  };

  // Helper function to auto-fill examiner details for easy presentation
  const autoFillExaminer = () => {
    setEmail('admin@cricket.com');
    setPassword('admin123');
  };

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-slate-950 px-4">
      <div className="absolute top-1/4 left-1/3 -z-10 h-72 w-72 rounded-full bg-blue-600/5 blur-[80px] pointer-events-none"></div>

      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900/60 p-8 shadow-xl backdrop-blur-md">
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold text-white tracking-tight">Admin Portal Access</h2>
          <p className="mt-2 text-sm text-slate-400">Log in to update scorecards and add live commentaries</p>
        </div>

        {error && (
          <div className="mb-4 flex items-center gap-2 rounded-lg bg-red-500/10 border border-red-500/20 p-3.5 text-sm text-red-400">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-1.5" htmlFor="email">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-500" />
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@cricket.com"
                className="w-full rounded-lg border border-slate-800 bg-slate-950/70 py-3 pl-11 pr-4 text-sm text-white placeholder-slate-600 focus:border-blue-500 focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-1.5" htmlFor="password">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-500" />
              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-lg border border-slate-800 bg-slate-950/70 py-3 pl-11 pr-4 text-sm text-white placeholder-slate-600 focus:border-blue-500 focus:outline-none transition-colors"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-blue-600 hover:bg-blue-500 py-3 text-sm font-bold text-white transition-colors disabled:opacity-50"
          >
            {loading ? 'Authenticating...' : 'Sign In'}
          </button>
        </form>

        {/* Examiner Shortcut Box */}
        <div className="mt-6 rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-4 text-xs text-emerald-400">
          <div className="flex items-center gap-1.5 font-bold mb-1">
            <CheckCircle className="h-4 w-4 text-emerald-400" />
            <span>EXAMINER / PRESENTATION SHORTCUT</span>
          </div>
          <p className="mb-2 text-slate-400">
            For evaluation, click the button below to auto-fill pre-seeded database credentials.
          </p>
          <button 
            type="button"
            onClick={autoFillExaminer}
            className="w-full rounded bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold py-1.5 transition-colors"
          >
            Auto-fill Credentials
          </button>
        </div>

        <div className="mt-6 text-center text-xs text-slate-500">
          Not registered? <Link to="/register" className="text-blue-500 hover:underline">Create a new account</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
