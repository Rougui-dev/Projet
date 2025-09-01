import React, { useState } from 'react';
import Sidebar from './Sidebar';
import { useNavigate } from 'react-router-dom';

const MainLayout = ({ children }) => {
  const [currentPage, setCurrentPage] = useState('/dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const navigate = useNavigate();

  const handleNavigate = (path) => {
    setCurrentPage(path);
    navigate(path);
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="flex h-screen bg-white text-black">
      {/* Sidebar pour desktop */}
      <div className={`hidden md:block ${isSidebarOpen ? 'w-64' : 'w-0'}`}>
        <Sidebar currentPage={currentPage} onNavigate={handleNavigate} />
      </div>

      {/* Bouton toggle pour mobile */}
      <button 
        className="md:hidden fixed top-4 left-4 z-50 bg-white p-2 rounded shadow"
        onClick={toggleSidebar}
      >
        <i className={`fas fa-${isSidebarOpen ? 'times' : 'bars'}`}></i>
      </button>

      {/* Sidebar mobile */}
      {isSidebarOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="absolute inset-0 backdrop-blur-sm bg-opacity-50" onClick={toggleSidebar}></div>
          <div className="absolute left-0 top-0 h-full w-64 bg-white shadow-lg">
            <Sidebar currentPage={currentPage} onNavigate={handleNavigate} />
          </div>
        </div>
      )}

      {/* Contenu principal */}
      <div className="flex-1 overflow-y-auto">
        {children}
      </div>
    </div>
  );
};

export default MainLayout;