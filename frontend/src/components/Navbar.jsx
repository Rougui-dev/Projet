import React, { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-[#1A2E47] text-white shadow sticky top-0 w-full z-50">
      <div className="flex items-center justify-between px-4 py-4 md:px-8">
        <Link to="/" className="flex items-center space-x-2">
          <img src="/icone/Logo01.png" alt="Logo" className="h-12 rounded-full w-auto md:h-16" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-orange-500 to-yellow-300 font-extrabold text-xl md:text-2xl">SuperCouture</span>
        </Link>

        <nav className="hidden md:flex items-center space-x-6 text-lg font-medium">
          <Link to="/#hero-section" className="hover:text-gray-300 transition">Accueil</Link>
          <Link to="/#fonctionnalites" className="hover:text-gray-300 transition">Fonctionnalités</Link>
          <Link to="/#apropos" className="hover:text-gray-300 transition">À Propos</Link>
          <Link to="/#tarifs" className="hover:text-gray-300 transition">Tarifs</Link>
          <Link to="/#partenaires" className="hover:text-gray-300 transition">Partenaires</Link>
          <Link to="/#contact" className="hover:text-gray-300 transition">Contact</Link>
        </nav>

        <div className="hidden md:block">
          <Link to="/inscription" className="bg-yellow-600 text-[#1A2E47] px-4 py-3 rounded-lg font-semibold hover:bg-yellow-400 transition">
            Essai gratuit
          </Link>
        </div>

        <div className="md:hidden">
          <button id="menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)} className="focus:outline-none">
            <svg className="w-6 h-6" fill="none" stroke="white" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`${isMenuOpen ? 'block' : 'hidden'} md:hidden bg-[#1A2E47] px-6 pb-4`}>
        <Link to ="/#hero-section" className="block py-2 hover:text-gray-300 transition">Accueil</Link>
        <Link to ="/#fonctionnalites" className="block py-2 hover:text-gray-300 transition">Fonctionnalités</Link>
        <Link to ="/#apropos" className="block py-2 hover:text-gray-300 transition">À Propos</Link>
        <Link to ="/#tarifs" className="block py-2 hover:text-gray-300 transition">Tarifs</Link>
        <Link to ="/#partenaires" className="block py-2 hover:text-gray-300 transition">Partenaires</Link>
        <Link to ="/#contact" className="block py-2 hover:text-gray-300 transition">Contact</Link>
        <Link to="/inscription" className="block mt-4 bg-yellow-500 text-[#1A2E47] px-4 py-2 rounded-lg font-semibold text-center hover:bg-yellow-400">
          Essai gratuit
        </Link>
      </div>
    </header>
  );
};

export default Navbar;
