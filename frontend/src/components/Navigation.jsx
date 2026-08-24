import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LogOut, Dumbbell } from 'lucide-react';

const Navigation = () => {
  const { token, logout, role } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-slate-900 text-white p-4 shadow-md sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        <Link to={token ? "/classes" : "/"} className="text-xl font-bold flex items-center gap-2">
          <Dumbbell className="text-emerald-400" />
          <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">FitZone</span>
        </Link>
        
        {token && (
          <div className="flex items-center gap-6">
            <Link to="/classes" className="hover:text-emerald-400 transition-colors">Classes</Link>
            <Link to="/my-bookings" className="hover:text-emerald-400 transition-colors">My Bookings</Link>
            {role === 'Admin' && (
              <Link to="/admin" className="hover:text-emerald-400 transition-colors text-amber-400">Admin Panel</Link>
            )}
            <button 
              onClick={handleLogout}
              className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-lg transition-all"
            >
              <LogOut size={18} /> Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
