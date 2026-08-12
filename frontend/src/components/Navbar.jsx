import React, { useContext, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { HiOutlineAcademicCap, HiOutlineLogout, HiMenu, HiX } from 'react-icons/hi';

const Navbar = () => {
  const { user, logout, isAdmin } = useContext(AuthContext);
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = isAdmin
    ? [
        { name: 'Dashboard', path: '/dashboard' },
        { name: 'Companies', path: '/companies' },
        { name: 'Manage Applications', path: '/manage-applications' },
      ]
    : [
        { name: 'Dashboard', path: '/dashboard' },
        { name: 'Companies', path: '/companies' },
        { name: 'My Applications', path: '/my-applications' },
      ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-dark-900 border-b border-dark-700/50 sticky top-0 z-50">
      <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-primary-500 to-primary-700"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/dashboard" className="flex items-center gap-2 text-primary-400 hover:text-primary-300 transition-colors">
              <HiOutlineAcademicCap className="text-3xl" />
              <span className="font-bold text-xl tracking-tight text-dark-50">PlaceCell</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex space-x-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive(link.path)
                      ? 'bg-dark-800 text-primary-400'
                      : 'text-dark-300 hover:bg-dark-800 hover:text-dark-100'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
            <div className="flex items-center gap-4 pl-4 border-l border-dark-700">
              <span className="text-sm font-medium text-dark-200">{user?.name}</span>
              <button
                onClick={logout}
                className="flex items-center gap-1.5 text-sm font-medium text-dark-400 hover:text-red-400 transition-colors"
                title="Logout"
              >
                <HiOutlineLogout className="text-lg" />
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-dark-300 hover:text-dark-100 p-2"
            >
              {isOpen ? <HiX className="text-2xl" /> : <HiMenu className="text-2xl" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-dark-900 border-b border-dark-700/50">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium ${
                  isActive(link.path)
                    ? 'bg-dark-800 text-primary-400'
                    : 'text-dark-300 hover:bg-dark-800 hover:text-white'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <button
              onClick={() => {
                logout();
                setIsOpen(false);
              }}
              className="w-full text-left block px-3 py-2 rounded-md text-base font-medium text-red-400 hover:bg-dark-800 hover:text-red-300"
            >
              Logout ({user?.name})
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
