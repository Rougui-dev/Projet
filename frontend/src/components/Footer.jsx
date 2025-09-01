import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

// Composant du pied de page
const Footer = () => {
  // useEffect est utilisé ici pour charger la feuille de style Font Awesome
  // une fois que le composant est monté.
  useEffect(() => {
    const link = document.createElement('link');
    link.href = "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css";
    link.rel = "stylesheet";
    document.head.appendChild(link);

    // Fonction de nettoyage pour retirer le lien si le composant est démonté
    return () => {
      document.head.removeChild(link);
    };
  }, []); // Le tableau de dépendances vide assure que l'effet ne s'exécute qu'une seule fois

  return (
    <footer className="bg-[#2C3E50] text-white text-lg py-8">
      <div className="container mx-auto px-6 text-center">
        {/* Menu de navigation dans le pied de page */}
        <nav className="flex flex-wrap justify-center space-x-4 md:space-x-6 mb-4">
          <Link to ="/#hero-section" className="hover:text-gray-300 transition">Accueil</Link>
          <Link to ="/#fonctionnalites" className="hover:text-gray-300 transition">Fonctionnalités</Link>
          <Link to ="/#apropos" className="hover:text-gray-300 transition">À Propos</Link>
          <Link to ="/#tarifs" className="hover:text-gray-300 transition">Tarifs</Link>
          <Link to ="/#partenaires" className="hover:text-gray-300 transition">Partenaires</Link>
          <Link to ="/#contact" className="hover:text-gray-300 transition">Contact</Link>
        </nav>

        {/* Liens vers les réseaux sociaux */}
        <div className="flex justify-center space-x-6 text-2xl mb-4">
          <a href="#" className="hover:text-gray-300 transition">
            <i className="fab fa-facebook-f"></i>
          </a>
          <a href="#" className="hover:text-gray-300 transition">
            <i className="fab fa-twitter"></i>
          </a>
          <a href="#" className="hover:text-gray-300 transition">
            <i className="fab fa-instagram"></i>
          </a>
        </div>

        {/* Texte de copyright */}
        <p className="text-sm">Copyright &copy; 2025 SuperCouture</p>
      </div>
    </footer>
  );
};

export default Footer;
