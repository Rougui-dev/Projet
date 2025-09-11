import "./App.css";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Accueil from "./pages/Accueil";
import Inscription from "./pages/Inscription";
import Connexion from "./pages/Connexion";
import MotDepasse from "./pages/MotDepasse";
import Reinitialiser from "./pages/Reinitialiser";
import MainLayout from "./components/MainLayout";
import Dashboard from "./pages/Dashboard";
import Clients from "./pages/Clients";
import Commandes from "./pages/Commandes";
import Comptabilite from "./pages/Comptabilite";
import Parametres from "./pages/Parametres";

function App() {
  const location = useLocation();
  
  // Afficher la Navbar UNIQUEMENT sur la page d'accueil
  const shouldShowNavbar = location.pathname === "/" || location.pathname === "/accueil";
  
  // Afficher le footer UNIQUEMENT sur la page d'accueil
  const shouldShowFooter = location.pathname === "/" || location.pathname === "/accueil";
  
  return (
    <div className="App">
      {/* Navbar visible UNIQUEMENT sur l'accueil */}
      {shouldShowNavbar && <Navbar />}
      
      <Routes>
        {/* Pages PUBLIQUES */}
        <Route path="/" element={<Accueil />} />
        <Route path="/accueil" element={<Accueil />} />
        <Route path="/inscription" element={<Inscription />} />
        <Route path="/connexion" element={<Connexion />} />
        <Route path="/motdepasse" element={<MotDepasse />} />
        <Route path="/reinitialiser" element={<Reinitialiser />} />
        
        {/* Pages PRIVÉES (avec sidebar MainLayout) */}
        <Route path="/dashboard" element={
          <MainLayout>
            <Dashboard />
          </MainLayout>
        } />
        
        <Route path="/clients" element={
          <MainLayout>
            <Clients />
          </MainLayout>
        } />
        <Route path="/commandes" element={
          <MainLayout>
            <Commandes />
          </MainLayout>
        } />
        <Route path="/Comptabilite" element={
          <MainLayout>
            <Comptabilite />
          </MainLayout>
        } />
        <Route path="/Parametres" element={
          <MainLayout>
            <Parametres />
          </MainLayout>
        } />
        
        {/* Ajoutez d'autres routes privées ici */}
      </Routes>
      
      {/* Footer visible UNIQUEMENT sur l'accueil */}
      {shouldShowFooter && <Footer />}
    </div>
  );
}

export default App;