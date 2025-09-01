import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { HeroConnexion } from '../components/Hero.jsx';
import Navbar from '../components/Navbar.jsx';

const Connexion = () => {
  const navigate = useNavigate();

  // États pour gérer les valeurs du formulaire
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  // État pour gérer la visibilité du mot de passe
  const [showPassword, setShowPassword] = useState(false);
  // État pour gérer les erreurs
  const [error, setError] = useState('');

  // Fonction pour basculer la visibilité du mot de passe
  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); // Réinitialiser l'erreur
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      if (response.ok) {
        const data = await response.json();
        console.log('Connexion réussie:', data);
        setError(''); // Réinitialiser l'erreur en cas de succès
        // Stocker le token dans localStorage
        localStorage.setItem('token', data.token);
        // Redirection vers le tableau de bord
        navigate('/dashboard');
      } else {
        const errorData = await response.json();
        console.error('Erreur de connexion:', errorData.message);
        setError(errorData.message);
      }
    } catch (error) {
      console.error('Erreur de connexion:', error);
      setError('Erreur de connexion au serveur');
    }
  };

  return (
    <>
      <Navbar />
      <HeroConnexion />
      <main className="flex-grow flex items-center justify-center p-6 bg-gray-50">
        <div className="bg-white shadow-md rounded-xl w-full max-w-md p-8">
          {error && (
            <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
              {error}
            </div>
          )}
          <form onSubmit={handleSubmit}>
            {/* Email */}
            <div className="mb-6">
              <label htmlFor="email" className="block mb-2 font-semibold">Email</label>
              <input
                type="email"
                id="email"
                placeholder="Entrez votre email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-gray-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-yellow-500 outline-none"
              />
            </div>

            {/* Mot de passe */}
            <div className="mb-6 relative">
              <label htmlFor="password" className="block mb-2 font-semibold">
                Mot de passe
              </label>
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                placeholder="Entrez votre mot de passe"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-gray-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-yellow-500 outline-none pr-10" // Ajout de pr-10 pour l'icône
              />
            </div>

            {/* Bouton de connexion */}
            <button
              type="submit"
              className="block text-center w-full bg-[#1A2E47] text-white py-2 rounded-lg font-semibold hover:bg-blue-900 transition"
            >
              Se connecter
            </button>

            {/* Liens */}
            <div className="text-center mt-4 text-md">
              <Link to="/Reinitialiser" className="text-black hover:underline">Mot de passe oublié ?</Link>
              <p className="mt-2 text-black">
                Vous n’avez pas de compte ?
                <Link to="/Inscription" className="font-semibold text-md text-blue-900 hover:underline">S’inscrire maintenant</Link>
              </p>
            </div>
          </form>
        </div>
      </main>
    </>
  );
};

export default Connexion;
