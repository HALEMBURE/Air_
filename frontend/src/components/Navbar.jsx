import React, { useState } from 'react';
import { Link, useNavigate, useLocation as useRouteLocation } from 'react-router-dom';
import { Wind, MapPin, Activity, Navigation, History, User, Bell, Info, LogOut, Menu, X, ShieldAlert } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLocation } from '../context/LocationContext';

export const Navbar = () => {
  const { user, logout } = useAuth();
  const { location, requestLocation } = useLocation();
  const navigate = useNavigate();
  const routeLoc = useRouteLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { name: 'Dashboard', path: '/dashboard', icon: Activity },
    { name: 'Pollution Map', path: '/map', icon: MapPin },
    { name: '24h Forecast', path: '/forecast', icon: Wind },
    { name: 'Travel Planner', path: '/travel', icon: Navigation },
    { name: 'Exposure Log', path: '/exposure', icon: History },
    { name: 'About', path: '/about', icon: Info },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-slate-950/80 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo */}
        <Link to={user ? '/dashboard' : '/'} className="flex items-center gap-2 text-xl font-bold text-white tracking-tight">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
            <Wind className="w-5 h-5 text-white" />
          </div>
          <span className="font-heading">Air<span className="text-cyan-400">Sense</span></span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = routeLoc.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/30'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                <Icon className="w-4 h-4" />
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* User Actions / Auth */}
        <div className="hidden md:flex items-center gap-3">
          {/* Location Badge */}
          <button
            onClick={requestLocation}
            className="px-3 py-1.5 rounded-full text-xs font-medium bg-slate-900 border border-slate-800 text-slate-300 hover:border-cyan-500/40 hover:text-cyan-300 transition-all flex items-center gap-1.5"
            title="Click to refresh GPS location"
          >
            <MapPin className={`w-3.5 h-3.5 ${location.isLive ? 'text-emerald-400 animate-pulse' : 'text-cyan-400'}`} />
            <span className="truncate max-w-[130px]">{location.name}</span>
          </button>

          {user ? (
            <div className="flex items-center gap-2">
              <Link
                to="/notifications"
                className="p-2 rounded-lg bg-slate-900 text-slate-300 hover:text-white border border-slate-800 hover:border-slate-700 transition-all relative"
                title="Notifications & Settings"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-cyan-400"></span>
              </Link>

              <Link
                to="/profile"
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-200 hover:border-cyan-500/30 transition-all"
              >
                <User className="w-4 h-4 text-cyan-400" />
                <span className="text-xs font-semibold">{user.name.split(' ')[0]}</span>
                {user.health_profile && (
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-medium">
                    {user.health_profile.sensitivity_category}
                  </span>
                )}
              </Link>

              <button
                onClick={handleLogout}
                className="p-2 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-all"
                title="Sign out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link to="/login" className="px-3.5 py-1.5 text-sm font-medium text-slate-300 hover:text-white transition-all">
                Login
              </Link>
              <Link to="/register" className="glass-button text-xs py-1.5 px-4">
                Get Started
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 rounded-lg text-slate-300 hover:bg-slate-800"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-slate-950 border-b border-slate-800 px-4 py-4 space-y-3">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-200 hover:bg-slate-900"
              >
                <Icon className="w-5 h-5 text-cyan-400" />
                {link.name}
              </Link>
            );
          })}
          <div className="pt-3 border-t border-slate-800 flex flex-col gap-2">
            {user ? (
              <>
                <Link
                  to="/profile"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 text-sm text-slate-300 py-2"
                >
                  <User className="w-4 h-4 text-cyan-400" />
                  <span>Profile ({user.name})</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 text-sm text-rose-400 py-2 text-left"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <div className="flex gap-2 pt-2">
                <Link to="/login" onClick={() => setMobileOpen(false)} className="glass-button-secondary w-full text-center text-xs">
                  Login
                </Link>
                <Link to="/register" onClick={() => setMobileOpen(false)} className="glass-button w-full text-center text-xs">
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
