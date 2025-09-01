import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { HeroMotDepasse } from '../components/Hero';
import Navbar from '../components/Navbar.jsx';

const PasswordValidationForm = () => {
  const { resettoken } = useParams();
  const navigate = useNavigate();
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    if (newPassword !== confirmPassword) {
      setError("Les mots de passe ne correspondent pas.");
      return;
    }
    if (newPassword.length < 6) {
      setError("Le mot de passe doit contenir au moins 6 caractères.");
      return;
    }
    try {
      const response = await fetch(`/api/auth/resetpassword/${resettoken}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ password: newPassword }),
      });

      if (response.ok) {
        setMessage('Mot de passe réinitialisé avec succès. Redirection vers la page de connexion...');
        setTimeout(() => navigate('/connexion'), 2000);
      } else {
        const errorData = await response.json();
        setError(errorData.message || 'Erreur lors de la réinitialisation');
      }
    } catch (error) {
      setError('Erreur de connexion au serveur');
    }
  };

  return (
    <>
    <Navbar />
    <HeroMotDepasse />
    <main className="flex-grow flex items-center justify-center p-6 bg-gray-50">
      <div className="bg-white shadow-md rounded-lg w-full max-w-md p-8">
        <form onSubmit={handleSubmit}>
          {/* Nouveau Mot de passe */}
          <div className="mb-6 relative">
            <label htmlFor="newPassword" className="block mb-2 font-semibold">
              Nouveau mot de passe
            </label>
            <input
              type={showPassword ? 'text' : 'password'}
              id="newPassword"
              placeholder="Entrez votre nouveau mot de passe"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-yellow-500 outline-none"
            />
          </div>

          {/* Confirmation Mot de passe */}
          <div className="mb-6 relative">
            <label htmlFor="confirmPassword" className="block mb-2 font-semibold">
              Confirmation mot de passe
            </label>
            <input
              type={showPassword ? 'text' : 'password'}
              id="confirmPassword"
              placeholder="Confirmez votre mot de passe"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-yellow-500 outline-none"
            />
          </div>
          
          <div className="text-right">
            {/* Bouton de soumission */}
            <Link
              to="/connexion"
              className="bg-[#1A2E47] text-white py-2 px-3 rounded-md hover:bg-blue-900 transition"
            >
              Valider
            </Link>
          </div>
        </form>
      </div>
    </main>
    </>
  );
};

export default PasswordValidationForm;
