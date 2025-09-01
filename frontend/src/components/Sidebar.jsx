import React from 'react';

const Sidebar = ({ currentPage, onNavigate }) => {
  const menuItems = [
    { icon: 'fas fa-columns', label: 'Tableau de bord', path: '/dashboard' },
    { icon: 'fa fa-user', label: 'Clients', path: '/clients' },
    { icon: 'fa fa-home', label: 'Boutiques', path: '/boutiques' },
    { icon: 'fa fa-image', label: 'Produits', path: '/Produits' },
    { icon: 'fa fa-user-friends', label: 'Agents', path: '/agents' },
    { icon: 'fa fa-users', label: 'Employés', path: '/employes' },
    { icon: 'fa fa-cubes', label: 'Stocks', path: '/stocks' },
    { icon: 'fas fa-cart-arrow-down', label: 'Commandes', path: '/commandes' },
    { icon: 'fa fa-chart-line', label: 'Comptabilité', path: '/comptabilite' },
    { icon: 'fas fa-cog', label: 'Paramètres', path: '/parametres' }
  ];

  return (
    <aside className="w-64 h-full bg-white shadow-md flex flex-col">
      <div className="p-4">
        <a href="/" className="flex items-center space-x-2">
          <img src="icone/Logo01.png" alt="Logo" className="h-12 rounded-full w-auto md:h-16" />
          <h1 className="text-xl">Accueil</h1>
        </a>
      </div>
      <nav className="flex-1">
        <ul className="space-y-2 px-4">
          {menuItems.map((item, index) => (
            <li key={index}>
              <button
                onClick={() => onNavigate(item.path)}
                className={`w-full text-left block py-2 px-3 rounded hover:bg-[#4E6B95] transition-colors ${
                  currentPage === item.path ? 'font-semibold' : ''
                }`}
              >
                <i className={`${item.icon} mr-2`}></i> {item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;