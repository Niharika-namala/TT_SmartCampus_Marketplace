import { useContext } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navLinkClass = ({ isActive }) => 
    `font-medium transition-all ${isActive ? 'text-black font-bold drop-shadow-sm' : 'text-gray-600 hover:text-brand-600'}`;

  return (
    <nav className="bg-white/60 backdrop-blur-xl border-b border-white/40 shadow-sm sticky top-0 z-50 transition-all">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex-shrink-0 flex items-center shadow-brand-500/20">
            <Link to="/" className="text-2xl font-bold text-brand-600 tracking-tight flex items-center gap-2 hover:opacity-80 transition-opacity">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
              SmartCampus
            </Link>
          </div>
          
          <div className="flex items-center space-x-1 sm:space-x-4">
            <NavLink to="/" className={(props) => `hidden sm:block ${navLinkClass(props)}`}>Home</NavLink>
            
            {user ? (
              <>
                <NavLink to="/post-item" className={(props) => `hidden md:block ${navLinkClass(props)}`}>Post Item</NavLink>
                <NavLink to="/dashboard" className={(props) => `hidden sm:block ${navLinkClass(props)}`}>Dashboard</NavLink>
                {user.role === 'ROLE_ADMIN' && (
                  <NavLink to="/admin" className={(props) => `hidden sm:block ${navLinkClass(props)}`}>Admin</NavLink>
                )}
                <div className="h-6 w-px bg-gray-300 mx-2 hidden sm:block"></div>
                <span className="text-sm text-gray-500 font-medium hidden lg:block">Hi, {user.name}</span>
                <button onClick={handleLogout} className="btn-secondary text-sm px-3 py-1.5 ml-2 shadow-sm">Logout</button>
              </>
            ) : (
              <>
                <div className="h-6 w-px bg-gray-300 mx-2 hidden sm:block"></div>
                <NavLink to="/login" className={(props) => `px-2 ${navLinkClass(props)}`}>Login</NavLink>
                <Link to="/register" className="btn-primary text-sm">Sign Up</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
