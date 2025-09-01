import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { HeroReinitialiser } from '../components/Hero';
import Navbar from '../components/Navbar.jsx';

const ResetPasswordForm = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    try {
      const response = await fetch('/api/auth/forgotpassword', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      if (response.ok) {
        setMessage('Un email de réinitialisation a été envoyé à votre adresse.');
      } else {
        const errorData = await response.json();
        setError(errorData.message || 'Erreur lors de l\'envoi de l\'email');
      }
    } catch (error) {
      setError('Erreur de connexion au serveur');
    }
  };

  return (
    <>
    <Navbar />
    <HeroReinitialiser />
    <main className="flex-grow flex items-center justify-center p-6 bg-gray-50">
      <div className="bg-white shadow-md rounded-lg w-full max-w-md p-8">
        {message && (
          <div className="mb-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded">
            {message}
          </div>
        )}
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
          {/* Bouton de soumission */}
          <div className="text-right">
            <button
              type="submit"
              className="bg-[#1A2E47] text-white py-2 px-3 rounded-md hover:bg-blue-900 transition"
            >
              Réinitialiser
            </button>
          </div>
        </form>
      </div>
    </main>
    </>
  );
};

export default ResetPasswordForm;
