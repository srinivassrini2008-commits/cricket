import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import LiveMatch from './pages/LiveMatch';
import Teams from './pages/Teams';
import Players from './pages/Players';
import Admin from './pages/Admin';
import NotFound from './pages/NotFound';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Landing Page (Free of dashboard layout) */}
          <Route path="/" element={<Landing />} />

          {/* Broadcast App Pages wrapped in Dashboard shell */}
          <Route
            path="/*"
            element={
              <div className="flex flex-col min-h-screen bg-slate-950">
                {/* Top header navigation */}
                <Navbar onMenuClick={toggleSidebar} />
                
                <div className="flex flex-1">
                  {/* Collapsible sidebar */}
                  <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />
                  
                  {/* Main viewport area, offset by desktop sidebar width (16rem/64px) */}
                  <main className="flex-1 md:pl-64 min-h-[calc(100vh-4rem)]">
                    <Routes>
                      <Route path="/dashboard" element={<Dashboard />} />
                      <Route path="/live-match" element={<LiveMatch />} />
                      <Route path="/teams" element={<Teams />} />
                      <Route path="/players" element={<Players />} />
                      <Route path="/login" element={<Login />} />
                      <Route path="/register" element={<Register />} />
                      <Route path="/admin" element={<Admin />} />
                      <Route path="*" element={<NotFound />} />
                    </Routes>
                  </main>
                </div>
              </div>
            }
          />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
