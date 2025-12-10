import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Crosshair, BarChart2, Activity, MessageSquare, Menu, Database, Users, Swords, Calendar } from 'lucide-react';
import clsx from 'clsx';

const Navbar: React.FC = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = React.useState(false);

  const links = [
    { path: '/', label: 'DASHBOARD', icon: Activity },
    { path: '/matches', label: 'MATCHES', icon: Calendar },
    { path: '/teams', label: 'TEAMS', icon: Users },
    { path: '/players', label: 'PLAYERS', icon: Swords },
    { path: '/stats', label: 'STATS', icon: BarChart2 },
    { path: '/analysis', label: 'ANALYTICS', icon: Crosshair },
    { path: '/chat', label: 'TACON', icon: MessageSquare }, // Tactical Connection
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/90 border-b border-white/10 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-2 group">
              <Database className="h-6 w-6 text-neon-green group-hover:text-white transition-colors" />
              <span className="font-sans font-black text-xl tracking-tighter text-white">
                CDL <span className="text-neon-green">DATA</span>
              </span>
            </Link>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-1">
              {links.map((link) => {
                const Icon = link.icon;
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={clsx(
                      "flex items-center gap-2 px-4 py-2 rounded text-sm font-bold transition-all duration-200 font-mono tracking-tight",
                      isActive 
                        ? "text-black bg-neon-green" 
                        : "text-gray-400 hover:text-white hover:bg-white/5"
                    )}
                  >
                    <Icon className="w-4 h-4" />
                    {link.label}
                  </Link>
                );
              })}
            </div>
          </div>
          
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-neon-green hover:text-white hover:bg-gray-800 focus:outline-none"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-black border-t border-white/10">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-white hover:bg-gray-800"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;