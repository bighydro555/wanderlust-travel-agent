import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Compass, Map, Sparkles, Globe } from 'lucide-react';

const navItems = [
  { path: '/', label: 'Home', icon: Globe },
  { path: '/explore', label: 'Explore', icon: Compass },
  { path: '/planner', label: 'AI Planner', icon: Sparkles },
];

export default function Navbar() {
  const location = useLocation();
  const [hovering, setHovering] = useState<string | null>(null);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-black/5">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 no-underline">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
            <Map className="w-4.5 h-4.5 text-white" size={18} />
          </div>
          <span className="text-lg font-semibold text-apple-text tracking-tight">
            Wanderlust
          </span>
        </Link>

        {/* Nav Links */}
        <div className="flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                onMouseEnter={() => setHovering(item.path)}
                onMouseLeave={() => setHovering(null)}
                className="relative px-4 py-2 rounded-full text-sm font-medium no-underline transition-colors"
                style={{ color: isActive ? '#007AFF' : '#86868B' }}
              >
                {(isActive || hovering === item.path) && (
                  <motion.div
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full"
                    style={{ background: isActive ? 'rgba(0,122,255,0.08)' : 'rgba(0,0,0,0.04)' }}
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
                  />
                )}
                <span className="relative flex items-center gap-1.5">
                  <Icon size={16} />
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>

        {/* Profile */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-400 to-pink-500 flex items-center justify-center text-white text-xs font-semibold">
            CK
          </div>
        </div>
      </div>
    </nav>
  );
}
