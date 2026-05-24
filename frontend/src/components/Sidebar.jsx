import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { 
  LayoutDashboard, 
  Tv, 
  Trophy, 
  Users, 
  Sliders, 
  LogOut, 
  Lock,
  ChevronRight
} from 'lucide-react';

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const { user, logout } = useContext(AuthContext);

  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Live Match', path: '/live-match', icon: Tv },
    { name: 'Teams & Squads', path: '/teams', icon: Trophy },
    { name: 'Players Directory', path: '/players', icon: Users },
  ];

  const handleLogout = () => {
    logout();
    if (toggleSidebar) toggleSidebar();
  };

  return (
    <aside 
      className={`fixed inset-y-0 left-0 z-30 flex w-64 flex-col border-r border-slate-800 bg-slate-900 pt-16 transition-transform duration-300 md:translate-x-0 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      <div className="flex flex-1 flex-col justify-between py-6 px-4">
        {/* Navigation Menu */}
        <nav className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={toggleSidebar}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-lg px-4 py-3 text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-blue-600/10 text-blue-400 border-l-4 border-blue-500 pl-3'
                      : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'
                  }`
                }
              >
                <div className="flex items-center gap-3">
                  <Icon className="h-5 w-5" />
                  <span>{item.name}</span>
                </div>
                <ChevronRight className="h-4 w-4 opacity-50" />
              </NavLink>
            );
          })}

          <hr className="my-4 border-slate-800" />

          {/* Admin Panel NavLink (indicated with Lock if not admin, Settings if admin) */}
          <NavLink
            to="/admin"
            onClick={toggleSidebar}
            className={({ isActive }) =>
              `flex items-center justify-between rounded-lg px-4 py-3 text-sm font-semibold transition-all ${
                isActive
                  ? 'bg-emerald-600/10 text-emerald-400 border-l-4 border-emerald-500 pl-3'
                  : 'text-slate-400 hover:bg-slate-800/50 hover:text-white'
              }`
            }
          >
            <div className="flex items-center gap-3">
              {user ? (
                <Sliders className="h-5 w-5 text-emerald-500" />
              ) : (
                <Lock className="h-5 w-5 text-slate-500" />
              )}
              <span>Admin Panel</span>
            </div>
            <ChevronRight className="h-4 w-4 opacity-50" />
          </NavLink>
        </nav>

        {/* Footer Actions / Logout */}
        {user && (
          <div className="mt-auto">
            <button
              onClick={handleLogout}
              className="flex w-full items-center gap-3 rounded-lg border border-red-500/20 bg-red-500/5 px-4 py-3 text-sm font-semibold text-red-400 transition-all hover:bg-red-500/10 hover:text-red-300"
            >
              <LogOut className="h-5 w-5" />
              <span>Logout</span>
            </button>
          </div>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
