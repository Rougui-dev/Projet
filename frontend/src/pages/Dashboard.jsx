import React, { useState, useEffect } from "react";
import { commandesAPI, clientsAPI } from "../utils/api";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const [commandes, setCommandes] = useState([]);
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Charger les données au montage du composant
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Charger les commandes et les clients en parallèle
      const [commandesData, clientsData] = await Promise.all([
        commandesAPI.getAll(),
        clientsAPI.getAll()
      ]);

      setCommandes(commandesData);
      setClients(clientsData);
    } catch (err) {
      setError(err.message);
      console.error("Erreur lors du chargement des données:", err);
    } finally {
      setLoading(false);
    }
  };

  const [stats, setStats] = useState({
  commandesDuJour: 0,
  commandesEnAttente: 0,
  commandesEnCours: 0,
  commandesTerminees: 0,
  totalMontantMois: 0,
  weeklyStats: [0, 0, 0, 0, 0, 0, 0],
  clientsFideles: []
});

// Recalculer les stats quand commandes ou clients changent
useEffect(() => {
  if (commandes.length > 0) {
    const newStats = getStats();
    setStats(newStats);
  }
}, [commandes, clients]);

  // Fonctions de calcul des statistiques
const getStats = () => {
  const today = new Date();
  const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const todayEnd = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);
  const currentMonth = today.getMonth();
  const currentYear = today.getFullYear();
  const monthStart = new Date(currentYear, currentMonth, 1);
  const monthEnd = new Date(currentYear, currentMonth + 1, 0);

  let commandesDuJour = 0;
  let commandesEnAttente = 0;
  let commandesEnCours = 0;
  let commandesTerminees = 0;
  let totalMontantMois = 0;

  const weeklyStats = [0, 0, 0, 0, 0, 0, 0];
  const clientStats = {};

  commandes.forEach(cmd => {
    const cmdDate = new Date(cmd.createdAt || cmd.livraison);
    
    // Commandes du jour (basé sur createdAt)
    if (cmdDate >= todayStart && cmdDate < todayEnd) {
      commandesDuJour++;
    }

    // Statistiques par statut (toutes commandes)
    switch (cmd.statut) {
      case 'En attente':
        commandesEnAttente++;
        break;
      case 'En cours':
        commandesEnCours++;
        break;
      case 'Livré':
      case 'Payé':
        commandesTerminees++;
        break;
      default:
        break;
    }

    // Commandes du mois (basé sur createdAt)
    if (cmdDate >= monthStart && cmdDate <= monthEnd) {
      totalMontantMois += parseFloat(cmd.montant) || 0;

      // Statistiques des clients fidèles
      if (!clientStats[cmd.client]) {
        clientStats[cmd.client] = {
          count: 0,
          totalAmount: 0
        };
      }
      clientStats[cmd.client].count++;
      clientStats[cmd.client].totalAmount += parseFloat(cmd.montant) || 0;
    }

    // Statistiques hebdomadaires (7 derniers jours)
    const diffTime = today.getTime() - cmdDate.getTime();
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays >= 0 && diffDays <= 6) {
      const weekIndex = 6 - diffDays;
      if (weekIndex >= 0 && weekIndex < 7) {
        weeklyStats[weekIndex]++;
      }
    }
  });

  // Clients fidèles (au moins 2 commandes ce mois)
  const clientsFideles = Object.entries(clientStats)
    .filter(([_, stats]) => stats.count >= 2)
    .sort(([, a], [, b]) => b.count - a.count)
    .slice(0, 5);

  return {
    commandesDuJour,
    commandesEnAttente,
    commandesEnCours,
    commandesTerminees,
    totalMontantMois,
    weeklyStats,
    clientsFideles
  };
};





  // Labels des jours de la semaine pour le graphique (Lundi à Dimanche)
  const dayLabels = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];

  // Fonction pour trouver le téléphone d'un client
  const getClientTelephone = (clientName) => {
  if (!clientName || !clients.length) return 'N/A';

  // Normaliser le nom du client pour la comparaison
  const normalizeName = (name) => name.toLowerCase().trim().replace(/\s+/g, ' ');
  
  const normalizedClientName = normalizeName(clientName);
  
  const client = clients.find(c => {
    const fullName = normalizeName(`${c.prenom} ${c.nom}`);
    const reverseName = normalizeName(`${c.nom} ${c.prenom}`);
    
    return fullName === normalizedClientName || 
           reverseName === normalizedClientName ||
           c.nom.toLowerCase() === normalizedClientName ||
           c.prenom.toLowerCase() === normalizedClientName;
  });

  return client ? client.telephone : 'N/A';
};

  // Affichage du chargement
  if (loading) {
    return (
      <main className="flex-1 p-6 overflow-y-auto">
        <div className="flex justify-center items-center h-screen">
          <div className="text-lg">Chargement du tableau de bord...</div>
        </div>
      </main>
    );
  }

  // Affichage des erreurs
  if (error) {
    return (
      <main className="flex-1 p-6 overflow-y-auto">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          Erreur lors du chargement des données: {error}
          <button
            onClick={loadData}
            className="ml-4 bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
          >
            Réessayer
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 p-6 overflow-y-auto">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold">Tableau de bord</h1>
        <div className="flex items-center gap-3">
          <button
            onClick={loadData}
            disabled={loading}
            className="text-xl hover:text-blue-600 transition-colors disabled:opacity-50"
            title="Actualiser les données"
          >
            <i className="fas fa-sync-alt"></i>
          </button>
          <button className="text-2xl">
            <i className="far fa-bell text-yellow-600"></i>
          </button>
        </div>
      </div>

      {/* Banner */}
      <div className="w-full h-48 relative mt-6 bg-[url('/image/rectangle3.png')] bg-cover bg-center bg-no-repeat">

        <div className="absolute inset-0 bg-black opacity-40 flex items-center justify-center">

        </div>

        <div className="absolute inset-0 flex items-center justify-center">
          <h2 className="text-white text-center text-2xl font-bold">
            Bienvenue Rouguiatou! <br />
            <span className="font-normal text-lg text-center">
              Voici votre résumé du jour
            </span>
          </h2>
        </div>

      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
        <div className="bg-[#4E6B95] text-white p-4 rounded-md shadow">
          <p className="text-sm">Commandes du jour</p>
          <p className="text-xl font-semibold">{stats.commandesDuJour}</p>
          <p className="text-sm">Aujourd'hui</p>
        </div>
        <div className="bg-[#43576B] text-white p-4 rounded-md shadow">
          <div className="flex items-center justify-between">
            <p className="text-sm">Commandes en attente</p>
            <i className="fa fa-clock"></i>
          </div>
          <p className="text-xl font-semibold">{stats.commandesEnAttente}</p>
        </div>
        <div className="bg-[#EECF86] p-4 rounded-md shadow">
          <div className="flex items-center justify-between">
            <p className="text-sm">Commandes en cours</p>
            <i className="fas fa-spinner fa-spin"></i>
          </div>
          <p className="text-xl font-semibold">{stats.commandesEnCours}</p>
        </div>
        <div className="bg-green-600 text-white p-4 rounded-md shadow">
          <div className="flex items-center justify-between">
            <p className="text-sm">Commandes terminées</p>
            <i className="fas fa-check-circle"></i>
          </div>
          <p className="text-xl font-semibold">{stats.commandesTerminees}</p>
        </div>
      </div>

      {/* Liste */}
      <div className="mt-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-2">
          <h3 className="text-lg font-semibold text-gray-800">
            Commandes du mois - {new Date().toLocaleString('fr-FR', { month: 'long', year: 'numeric' })}
          </h3>
          <div className="flex items-center gap-3">
            <span className="bg-yellow-100 text-black px-3 py-1 rounded-full text-sm font-medium">
              Total: {stats.totalMontantMois.toLocaleString('fr-FR')} GNF
            </span>
            <Link to="/Commandes" className="bg-[#1A2E47] text-white px-3 py-1 rounded text-sm hover:bg-[#2C3E50] transition-colors">
              Voir tout
            </Link>
          </div>
        </div>

        {/* Tableau desktop */}
        <div className="hidden md:block overflow-x-auto bg-white rounded-lg shadow">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="p-3 text-left text-xs font-medium text-gray-500 uppercase">Client</th>
                <th className="p-3 text-left text-xs font-medium text-gray-500 uppercase">Produit</th>
                <th className="p-3 text-left text-xs font-medium text-gray-500 uppercase">Montant</th>
                <th className="p-3 text-left text-xs font-medium text-gray-500 uppercase">Livraison</th>
                <th className="p-3 text-left text-xs font-medium text-gray-500 uppercase">Statut</th>
                <th className="p-3 text-left text-xs font-medium text-gray-500 uppercase">Avancement</th>
                <th className="p-3 text-left text-xs font-medium text-gray-500 uppercase">Contact</th>
              </tr>
            </thead>
            <tbody>
              {commandes.slice(0, 4).map((cmd) => {
                const avancement = (() => {
                  switch (cmd.statut) {
                    case 'Livré':
                    case 'Payé':
                      return 100;
                    case 'En cours':
                      return 75;
                    case 'En attente':
                      return 25;
                    case 'Annulé':
                      return 0;
                    default:
                      return 0;
                  }
                })();

                return (
                  <tr key={cmd._id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="p-3 font-medium text-gray-900">{cmd.client}</td>
                    <td className="p-3 text-gray-600">{cmd.produit || 'Non spécifié'}</td>
                    <td className="p-3 font-semibold text-yellow-600">{parseFloat(cmd.montant).toLocaleString('fr-FR')} GNF</td>
                    <td className="p-3 text-gray-600">{new Date(cmd.livraison).toLocaleDateString('fr-FR')}</td>
                    <td className="p-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        cmd.statut === 'Livré' || cmd.statut === 'Payé' ? 'text-green-800 bg-green-200' :
                        cmd.statut === 'En cours' ? 'text-yellow-800 bg-yellow-200' :
                        cmd.statut === 'En attente' ? 'text-blue-800 bg-blue-200' :
                        cmd.statut === 'Annulé' ? 'text-red-800 bg-red-200' : 'text-gray-800 bg-gray-200'
                      }`}>
                        {cmd.statut}
                      </span>
                    </td>
                    <td className="p-3">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-green-500 h-2 rounded-full" style={{width: `${avancement}%`}}></div>
                      </div>
                      <span className="text-xs text-gray-500 mt-1">{avancement}%</span>
                    </td>
                    <td className="p-3 text-gray-500">{getClientTelephone(cmd.client)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Version mobile */}
        <div className="md:hidden space-y-3">
          {commandes.slice(0, 4).map((cmd) => {
            const avancement = (() => {
              switch (cmd.statut) {
                case 'Livré':
                case 'Payé':
                  return 100;
                case 'En cours':
                  return 75;
                case 'En attente':
                  return 25;
                case 'Annulé':
                  return 0;
                default:
                  return 0;
              }
            })();

            return (
              <div key={cmd._id} className="bg-white p-4 rounded-lg shadow">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="font-semibold text-gray-900">{cmd.client}</h4>
                    <p className="text-sm text-gray-600">{cmd.produit || 'Non spécifié'}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    cmd.statut === 'Livré' || cmd.statut === 'Payé' ? 'bg-green-100 text-green-800' :
                    cmd.statut === 'En cours' ? 'bg-yellow-100 text-yellow-800' :
                    cmd.statut === 'En attente' ? 'bg-blue-100 text-blue-800' :
                    cmd.statut === 'Annulé' ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-800'
                  }`}>
                    {cmd.statut}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <span className="text-gray-500">Montant:</span>
                    <p className="font-semibold text-green-700">{parseFloat(cmd.montant).toLocaleString('fr-FR')} GNF</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Livraison:</span>
                    <p>{new Date(cmd.livraison).toLocaleDateString('fr-FR')}</p>
                  </div>
                  <div>
                    <span className="text-gray-500">Avancement:</span>
                    <div className="flex items-center gap-2">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-green-500 h-2 rounded-full" style={{width: `${avancement}%`}}></div>
                      </div>
                      <span className="text-xs">{avancement}%</span>
                    </div>
                  </div>
                  <div>
                    <span className="text-gray-500">Contact:</span>
                    <p className="text-blue-600">{getClientTelephone(cmd.client)}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-4 text-center">
          <p className="text-sm text-gray-600">
            Affichage de {Math.min(commandes.length, 4)} commande{Math.min(commandes.length, 4) !== 1 ? 's' : ''} sur {commandes.length} ce mois
          </p>
        </div>
      </div>

      {/* Bottom Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
        <div className="bg-white p-4 shadow rounded-md">
          <h3 className="font-semibold mb-2">Vos Statistiques</h3>
          <div className="h-32 flex items-end space-x-2">
            {stats.weeklyStats.map((count, index) => {
              // Hauteur proportionnelle au nombre de commandes (max 10 commandes = 100% de la hauteur)
              const maxCount = Math.max(...stats.weeklyStats, 1);
              const height = (count / maxCount) * 100;
              return (
                <div
                  key={index}
                  className="w-6 bg-blue-900"
                  style={{ height: `${height}%` }}
                  title={`${count} commande${count !== 1 ? 's' : ''}`}
                ></div>
              );
            })}
          </div>
          <div className="flex justify-between mt-2 text-sm">
            {dayLabels.map((label, index) => (
              <span key={index}>{label}</span>
            ))}
          </div>
        </div>
        <div className="bg-white p-4 shadow rounded-md">
          <h3 className="font-semibold mb-2">Vos Clients les plus fidèles</h3>
          {stats.clientsFideles.length > 0 ? (
            <div className="space-y-2">
              {stats.clientsFideles.map(([clientName, clientData], index) => (
                <div key={clientName} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 bg-blue-500 text-white text-xs rounded-full flex items-center justify-center">
                      {index + 1}
                    </span>
                    <span className="text-sm font-medium">{clientName}</span>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-semibold text-blue-600">
                      {clientData.count} commande{clientData.count > 1 ? 's' : ''}
                    </div>
                    <div className="text-xs text-gray-500">
                      {clientData.totalAmount.toLocaleString('fr-FR')} GNF
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-500">
              Aucun client fidèle ce mois-ci (minimum 2 commandes)
            </p>
          )}
        </div>
      </div>
    </main>
  );
};

export default Dashboard;