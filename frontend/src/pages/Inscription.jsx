import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { HeroInscription } from '../components/Hero.jsx';
import Navbar from '../components/Navbar.jsx';

const Inscription = () => {
  const navigate = useNavigate();

  // États pour chaque champ du formulaire
  const [nom, setNom] = useState('');
  const [prenom, setPrenom] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [NomAtelier, setNomAtelier] = useState('');
  const [DescriptionAtelier, setDescriptionAtelier] = useState('');
  const [numero, setNumero] = useState('');
  const [adresse, setAdresse] = useState('');

  // Fonction de gestion de la soumission du formulaire
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const userData = {
      nom,
      prenom,
      email,
      password,
      NomAtelier,
      DescriptionAtelier,
      numero,
      adresse,
    };

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });

      if (response.ok) {
        // Redirection ou message de succès
        console.log('Inscription réussie');
        // Rediriger vers la page de connexion
        navigate('/connexion');
      } else {
        // Gérer les erreurs de l'API
        const errorData = await response.json();
        console.error('Erreur lors de l\'inscription:', errorData.message);
        alert('Erreur: ' + errorData.message);
      }
    } catch (error) {
      console.error('Erreur de connexion:', error);
    }
  };

  return (
    <>
      <Navbar />
      <HeroInscription />
      <section className="py-12 bg-gray-50 flex-grow">
        <div className="max-w-lg mx-auto bg-white shadow-lg rounded-xl p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Nom */}
            <div>
              <label htmlFor="nom" className="block font-semibold mb-1">Nom</label>
              <input
                type="text"
                id="nom"
                placeholder="Entrez votre nom"
                value={nom}
                onChange={(e) => setNom(e.target.value)}
                className="w-full border border-gray-200  rounded-lg px-4 py-2 focus:ring-2 focus:ring-yellow-500 outline-none"
                required
              />
            </div>
            {/* Prénom */}
            <div>
              <label htmlFor="prenom" className="block font-semibold mb-1">Prénom</label>
              <input
                type="text"
                id="prenom"
                placeholder="Entrez votre prénom"
                value={prenom}
                onChange={(e) => setPrenom(e.target.value)}
                className="w-full border border-gray-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-yellow-500 outline-none"
                required
              />
            </div>
            {/* Email */}
            <div>
              <label htmlFor="email" className="block font-semibold mb-1">Email</label>
              <input
                type="email"
                id="email"
                placeholder="Entrez votre email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-gray-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-yellow-500 outline-none"
                required
              />
            </div>
            {/* Mot de passe */}
            <div>
              <label htmlFor="password" className="block font-semibold mb-1">Mot de passe</label>
              <input
                type="password"
                id="password"
                placeholder="Entrez votre mot de passe"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-gray-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-yellow-500 outline-none"
                required
              />
            </div>
            {/* Nom atelier couture */}
            <div>
              <label htmlFor="NomAtelier" className="block font-semibold mb-1">Nom de l'atelier de couture</label>
              <input
                type="text"
                id="NomAtelier"
                placeholder="Entrez le nom de votre atelier"
                value={NomAtelier}
                onChange={(e) => setNomAtelier(e.target.value)}
                className="w-full border border-gray-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-yellow-500 outline-none"
                required
              />
            </div>
            {/* Description */}
            <div>
              <label htmlFor="DescriptionAtelier" className="block font-semibold mb-1">Description de l'atelier de couture</label>
              <textarea
                id="DescriptionAtelier"
                placeholder="Entrez une description"
                value={DescriptionAtelier}
                onChange={(e) => setDescriptionAtelier(e.target.value)}
                className="w-full border border-gray-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-yellow-500 outline-none"
                required
              ></textarea>
            </div>
            {/* Numéro */}
            <div>
              <label htmlFor="numero" className="block font-semibold mb-1">Numéro de téléphone</label>
              <div className="flex">
                <span className="inline-flex items-center px-3 rounded-l-lg border border-gray-200 bg-gray-100">+224</span>
                <input
                  type="tel"
                  id="numero"
                  placeholder="Entrez votre numéro"
                  value={numero}
                  onChange={(e) => setNumero(e.target.value)}
                  className="w-full border border-gray-200 rounded-r-lg px-4 py-2 focus:ring-2 focus:ring-yellow-500 outline-none"
                  required
                />
              </div>
            </div>
            {/* Adresse */}
            <div>
              <label htmlFor="adresse" className="block font-semibold mb-1">Adresse</label>
              <input
                type="text"
                id="adresse"
                placeholder="Entrez votre adresse"
                value={adresse}
                onChange={(e) => setAdresse(e.target.value)}
                className="w-full border border-gray-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-yellow-500 outline-none"
                required
              />
            </div>
            {/* Bouton */}
            <button
              type="submit"
              className="block text-center w-full bg-[#1A2E47] text-white py-2 rounded-lg font-semibold hover:bg-blue-900 transition"
            >
              S’inscrire
            </button>
            {/* Lien connexion */}
            <p className="text-center text-md text-black">
              Vous avez déjà un compte ?
              <Link to="/connexion" className="text-blue-900 font-semibold text-lg hover:underline">Se connecter</Link>
            </p>
          </form>
        </div>
      </section>
    </>
  );
};

export default Inscription;

