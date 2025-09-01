import React from "react";

const Dashboard = () => {
  return (
    <main className="flex-1 p-6 overflow-y-auto">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold">Tableau de bord</h1>
        <button className="text-2xl">
          <i className="far fa-bell text-yellow-600"></i>
        </button>
      </div>

      {/* Banner */}
      <div class="w-full h-48 relative mt-6 bg-[url('/image/rectangle3.png')]  bg-cover bg-center bg-no-repeat">
        
        <div class="absolute inset-0 bg-black opacity-40 flex items-center justify-center">
          
        </div>

        <div class="absolute inset-0 flex items-center justify-center">
          <h2 class="text-white text-center text-2xl font-bold">
            Bienvenue Rouguiatou! <br />
            <span class="font-normal text-lg text-center">
              Voici votre résumé du jour
            </span>        
          </h2>
        </div>

      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
        <div className="bg-[#4E6B95] text-white p-4 rounded-md shadow">
          <p className="text-sm">Vente du jour (GNF)</p>
          <p className="text-xl font-semibold">500 000</p>
          <p className="text-sm">Croissance: 10%</p>
        </div>
        <div className="bg-[#43576B] text-white p-4 rounded-md shadow">
          <div className="flex items-center justify-between">
            <p className="text-sm">Commandes en attente</p>
            <i className="fa fa-user-friends"></i>
          </div>
          <p className="text-xl font-semibold">3</p>
        </div>
        <div className="bg-[#EECF86] p-4 rounded-md shadow">
          <div className="flex items-center justify-between">
            <p className="text-sm">Commandes en cours</p>
            <i className="fas fa-spinner fa-spin"></i>
          </div>
          <p className="text-xl font-semibold">2</p>
        </div>
        <div className="bg-white-300 p-4 rounded-md shadow ">
          <div className="flex items-center justify-between">
            <p className="text-sm">Commandes terminées</p>
            <i className="fas fa-check-circle"></i>
          </div>
          <p className="text-xl font-semibold">1</p>
        </div>
      </div>

      {/* Liste */}
<div className="mt-6">
  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-2">
    <h3 className="text-lg font-semibold text-gray-800">Commandes du Mois - Août 2025</h3>
    <div className="flex items-center gap-3">
      <span className="bg-yellow-100 text-black px-3 py-1 rounded-full text-sm font-medium">
        Total: 3,450,000 GNF
      </span>
      <a href="#" className="bg-[#1A2E47] text-white px-3 py-1 rounded text-sm hover:bg-[#2C3E50] transition-colors">
        Voir tout
      </a>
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
        {/* Ligne 1 */}
        <tr className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
          <td className="p-3 font-medium text-gray-900">Aïssatou D.</td>
          <td className="p-3 text-gray-600">Robe mariée</td>
          <td className="p-3 font-semibold text-yellow-600">450,000 GNF</td>
          <td className="p-3 text-gray-600">28/08/2025</td>
          <td className="p-3">
            <span className="px-2 py-1  text-green-800 rounded-full text-xs font-medium">
               Livré
            </span>
          </td>
          <td className="p-3">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-green-500 h-2 rounded-full" style={{width: '100%'}}></div>
            </div>
            <span className="text-xs text-gray-500 mt-1">100%</span>
          </td>
          <td className="p-3 text-gray-500">+224 623 456 789</td>
        </tr>

        {/* Ligne 2 */}
        <tr className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
          <td className="p-3 font-medium text-gray-900">Mamadou B.</td>
          <td className="p-3 text-gray-600">Costume sur mesure</td>
          <td className="p-3 font-semibold text-yellow-600">280,000 GNF</td>
          <td className="p-3 text-gray-600">30/08/2025</td>
          <td className="p-3">
            <span className="px-2 py-1  text-[#03275b] rounded-full text-xs font-medium">
               Production
            </span>
          </td>
          <td className="p-3">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-[#4E6B95] h-2 rounded-full" style={{width: '75%'}}></div>
            </div>
            <span className="text-xs text-gray-500 mt-1">75%</span>
          </td>
          <td className="p-3 text-gray-500">+224 655 123 456</td>
        </tr>

        {/* Ligne 3 */}
        <tr className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
          <td className="p-3 font-medium text-gray-900">Fatoumata B.</td>
          <td className="p-3 text-gray-600">Ensemble pagne</td>
          <td className="p-3 font-semibold text-yellow-600">185,000 GNF</td>
          <td className="p-3 text-gray-600">25/08/2025</td>
          <td className="p-3">
            <span className="px-2 py-1  text-red-800 rounded-full text-xs font-medium">
               Retard
            </span>
          </td>
          <td className="p-3">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-red-500 h-2 rounded-full" style={{width: '60%'}}></div>
            </div>
            <span className="text-xs text-gray-500 mt-1">60%</span>
          </td>
          <td className="p-3 text-gray-500">+224 622 987 654</td>
        </tr>

        {/* Ligne 4 */}
        <tr className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
          <td className="p-3 font-medium text-gray-900">Ibrahima S.</td>
          <td className="p-3 text-gray-600">Boubou brodé</td>
          <td className="p-3 font-semibold text-yellow-600">220,000 GNF</td>
          <td className="p-3 text-gray-600">01/07/2025</td>
          <td className="p-3">
            <span className="px-2 py-1  text-[#26394d] rounded-full text-xs font-medium">
               Planifié
            </span>
          </td>
          <td className="p-3">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-[#43576B] h-2 rounded-full" style={{width: '25%'}}></div>
            </div>
            <span className="text-xs text-gray-500 mt-1">25%</span>
          </td>
          <td className="p-3 text-gray-500">+224 633 456 789</td>
        </tr>
      </tbody>
    </table>
  </div>

  {/* Version mobile */}
  <div className="md:hidden space-y-3">
    {/* Carte 1 */}
    <div className="bg-white p-4 rounded-lg shadow">
      <div className="flex justify-between items-start mb-2">
        <div>
          <h4 className="font-semibold text-gray-900">Aïssatou D.</h4>
          <p className="text-sm text-gray-600">Robe mariée</p>
        </div>
        <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
          🟢 Livré
        </span>
      </div>
      
      <div className="grid grid-cols-2 gap-2 text-sm">
        <div>
          <span className="text-gray-500">Montant:</span>
          <p className="font-semibold text-green-700">450,000 GNF</p>
        </div>
        <div>
          <span className="text-gray-500">Livraison:</span>
          <p>28/06/2023</p>
        </div>
        <div>
          <span className="text-gray-500">Avancement:</span>
          <div className="flex items-center gap-2">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-green-500 h-2 rounded-full" style={{width: '100%'}}></div>
            </div>
            <span className="text-xs">100%</span>
          </div>
        </div>
        <div>
          <span className="text-gray-500">Contact:</span>
          <p className="text-blue-600">+224 623 456 789</p>
        </div>
      </div>
    </div>

    {/* Carte 2 */}
    <div className="bg-white p-4 rounded-lg shadow">
      <div className="flex justify-between items-start mb-2">
        <div>
          <h4 className="font-semibold text-gray-900">Mamadou B.</h4>
          <p className="text-sm text-gray-600">Costume sur mesure</p>
        </div>
        <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-medium">
          🟡 Production
        </span>
      </div>
      
      <div className="grid grid-cols-2 gap-2 text-sm">
        <div>
          <span className="text-gray-500">Montant:</span>
          <p className="font-semibold text-green-700">280,000 GNF</p>
        </div>
        <div>
          <span className="text-gray-500">Livraison:</span>
          <p>30/06/2023</p>
        </div>
        <div>
          <span className="text-gray-500">Avancement:</span>
          <div className="flex items-center gap-2">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-blue-500 h-2 rounded-full" style={{width: '75%'}}></div>
            </div>
            <span className="text-xs">75%</span>
          </div>
        </div>
        <div>
          <span className="text-gray-500">Contact:</span>
          <p className="text-blue-600">+224 655 123 456</p>
        </div>
      </div>
    </div>
  </div>

  <div className="mt-4 text-center">
    <p className="text-sm text-gray-600">Affichage de 4 commandes sur 12 ce mois</p>
  </div>
</div>

      {/* Bottom Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
        <div className="bg-white p-4 shadow rounded-md">
          <h3 className="font-semibold mb-2">Vos Statistiques</h3>
          <div className="h-32 flex items-end space-x-2">
            {[8, 12, 16, 20, 24, 28].map((height, index) => (
              <div
                key={index}
                className="w-6 bg-blue-900"
                style={{ height: `${height}px` }}
              ></div>
            ))}
          </div>
          <div className="flex justify-between mt-2 text-sm">
            <span>Dim</span>
            <span>Lun</span>
            <span>Mar</span>
            <span>Mer</span>
            <span>Jeu</span>
            <span>Ven</span>
            <span>Sam</span>
          </div>
        </div>
        <div className="bg-white p-4 shadow rounded-md">
          <h3 className="font-semibold mb-2">Vos Clients les plus fidèles</h3>
          <p className="text-sm">Vous avez effectué 0 ventes ce mois-ci</p>
        </div>
      </div>
    </main>
  );
};

export default Dashboard;
