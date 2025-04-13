import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { FaHome, FaUser, FaSignOutAlt } from 'react-icons/fa';

export default function Navbar() {
  const { currentUser, signOut } = useAuth();
  const location = useLocation();

  if (!currentUser) return null;

  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-md mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link
            to="/"
            className={`flex items-center space-x-2 ${
              location.pathname === '/' ? 'text-primary-500' : 'text-gray-500'
            }`}
          >
            <FaHome size={20} />
            <span className="hidden sm:inline">Головна</span>
          </Link>

          <Link
            to="/profile"
            className={`flex items-center space-x-2 ${
              location.pathname === '/profile' ? 'text-primary-500' : 'text-gray-500'
            }`}
          >
            <FaUser size={20} />
            <span className="hidden sm:inline">Профіль</span>
          </Link>

          <button
            onClick={signOut}
            className="flex items-center space-x-2 text-gray-500 hover:text-red-500"
          >
            <FaSignOutAlt size={20} />
            <span className="hidden sm:inline">Вийти</span>
          </button>
        </div>
      </div>
    </nav>
  );
} 