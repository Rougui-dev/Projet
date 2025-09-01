import React, { useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";

// Composant qui englobe l'ensemble de la page (Hero, Fonctionnalités, A Propos, etc.)
const SuperCouturePage = () => {
  // Ce hook useEffect charge la feuille de style de Font Awesome dynamiquement
  // pour que les icônes s'affichent correctement.
  useEffect(() => {
    const link = document.createElement("link");
    link.href =
      "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css";
    link.rel = "stylesheet";
    document.head.appendChild(link);

    // Fonction de nettoyage pour retirer le lien si le composant est démonté
    return () => {
      document.head.removeChild(link);
    };
  }, []);

  const contactRef = useRef(null);
  const fonctionnalitesRef = useRef(null);
  const tarifsRef = useRef(null);
  const aproposRef = useRef(null);
  const partenairesRef = useRef(null);
  const accueilRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    if (location.hash === "#contact" && contactRef.current) {
      contactRef.current.scrollIntoView({ behavior: "smooth" });
    } else if (
      location.hash === "#fonctionnalites" &&
      fonctionnalitesRef.current
    ) {
      fonctionnalitesRef.current.scrollIntoView({ behavior: "smooth" });
    } else if (location.hash === "#apropos" && aproposRef.current) {
      aproposRef.current.scrollIntoView({ behavior: "smooth" });
    } else if (location.hash === "#partenaires" && partenairesRef.current) {
      partenairesRef.current.scrollIntoView({ behavior: "smooth" });
    } else if (location.hash === "#tarifs" && tarifsRef.current) {
      tarifsRef.current.scrollIntoView({ behavior: "smooth" });
    } else if (location.hash === "#hero-section" && accueilRef.current) {
      accueilRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [location]);

  return (
    <>
      {/* Section Hero */}
      <section
        id="hero-section"
        ref={accueilRef}
        className="relative bg-gray-100 h-96 md:h-[600px] lg:h-[600px]"
      >
        {/* L'image ici est un placeholder. Remplacez-la par l'URL de votre image. */}
        <img
          src="/image/W.png"
          className="absolute inset-0 w-full h-full object-cover"
          alt="Atelier de couture"
        />
        <div className="w-full absolute h-full inset-0 object-cover opacity-30 bg-black z-10"></div>
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center text-white px-4">
          <h1 className="text-2xl md:text-3xl font-bold mt-2">
            La solution digitale pensée pour les couturiers guinéens.
          </h1>
          <p className="text-lg font-semibold my-3 md:text-xl">
            Votre atelier de couture, Votre organisation, Votre succès!
          </p>
          <Link
            to="/Inscription"
            className="mt-6 bg-yellow-600 text-black font-semibold px-6 py-3 rounded shadow hover:bg-yellow-500"
          >
            Essayer gratuitement
          </Link>
        </div>
      </section>

      {/* La balise conteneur principale pour le contenu, avec un padding réactif */}
      <div className="mx-auto px-4 sm:px-6 lg:px-16">
        {/* Section Fonctionnalités */}
        <section
          id="fonctionnalites"
          ref={fonctionnalitesRef}
          className="py-16 w-full text-center"
        >
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Tout ce dont vous avez besoin pour gérer votre atelier en toute
            simplicité.
          </h2>
          <p className="text-black text-lg mb-10">
            Une interface intuitive et efficace, conçue pour répondre aux
            besoins spécifiques des ateliers de couture, stylistes et créateurs
            de mode africains.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            <div className="p-6 border-1 border-gray-200 rounded shadow hover:shadow-lg transition">
              <div className="mx-auto mb-4 text-center">
                <i className="fa fa-file-invoice text-5xl md:text-6xl text-yellow-600"></i>
              </div>
              <h3 className="text-xl font-bold mb-2">
                Vos clients toujours à portée de main
              </h3>
              <p className="text-black text-lg">
                Retrouvez en un instant les mensurations, préférences et
                l’historique de chaque client. 
              </p>
            </div>
            <div className="p-6 border-1 border-gray-200 rounded shadow hover:shadow-lg transition">
              <div className="mx-auto mb-4 text-center">
                <i className="fa fa-boxes text-5xl md:text-6xl text-yellow-600"></i>
              </div>
              <h3 className="text-xl font-bold mb-2">
                Stock & tissus sous contrôle
              </h3>
              <p className="text-black text-lg">
                Gardez un œil précis sur vos tissus, accessoires et fournitures
                disponibles. 
              </p>
            </div>
            <div className="p-6 border-1 border-gray-200 rounded shadow hover:shadow-lg transition">
              <div className="mx-auto mb-4 text-center">
                <i className="fa fa-store text-5xl md:text-6xl text-yellow-600"></i>
              </div>
              <h3 className="text-xl font-bold mb-2">
                Un seul outil pour vos ateliers
              </h3>
              <p className="text-black text-lg">
                Gérez facilement plusieurs boutiques ou espaces de vente depuis
                une même interface.
              </p>
            </div>
          </div>
        </section>

        {/* Section A Propos */}
        <section id="apropos" ref={aproposRef} className="space-y-12">
          <h2 className="text-2xl text-center lg:py-8 md:text-3xl text-black font-bold mb-4">
            À propos de SuperCouture
          </h2>
          <div className="grid md:grid-cols-2 gap-8 md:gap-20 items-center">
            {/* L'image ici est un placeholder. Remplacez-la par l'URL de votre image. */}
            <img
              src="/image/image1.png"
              className="rounded-md w-full h-auto md:h-80 shadow"
              alt="Gestion des clients"
            />
            <div>
              <h3 className="text-2xl text-black font-semibold mb-2">
                Gestion centralisée des clients et commandes
              </h3>
              <p className="text-lg text-black">
                Ne perdez plus aucune information sur vos clients. Enregistrez
                leurs coordonnées, mensurations et historique de commandes dans
                un espace sécurisé.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 md:gap-20 items-center">
            <div className="md:order-last">
              {/* L'image ici est un placeholder. Remplacez-la par l'URL de votre image. */}
              <img
                src="/image/image5.jpg"
                className="rounded-md w-full h-auto md:h-80 shadow"
                alt="Suivi des commandes"
              />
            </div>
            <div>
              <h3 className="text-2xl text-black font-semibold mb-2">
                Suivi des commandes et des livraisons
              </h3>
              <p className="text-lg text-black">
                Visualisez facilement toutes vos commandes en cours, leurs
                étapes de réalisation et les délais de livraison prévus pour
                éviter les retards.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 md:gap-20 items-center">
            {/* L'image ici est un placeholder. Remplacez-la par l'URL de votre image. */}
            <img
              src="/image/image4.png"
              className="rounded-md w-full h-auto md:h-80 shadow"
              alt="Catalogue des modèles"
            />
            <div>
              <h3 className="text-2xl text-black font-semibold mb-2">
                Catalogue et gestion des modèles
              </h3>
              <p className="text-lg text-black">
                Proposez un catalogue numérique de vos créations. Ajoutez
                photos, descriptions et prix pour simplifier la prise de
                commande.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 md:gap-20 items-center">
            <div className="md:order-last">
              {/* L'image ici est un placeholder. Remplacez-la par l'URL de votre image. */}
              <img
                src="/image/image3.png"
                className="rounded-md w-full h-auto md:h-80 shadow"
                alt="Gestion des paiements"
              />
            </div>
            <div>
              <h3 className="text-2xl text-black font-semibold mb-2">
                Gestion des paiements et avances
              </h3>
              <p className="text-lg text-black">
                Enregistrez paiements reçus, avances et soldes restants pour
                chaque commande. Suivez votre trésorerie en un coup d’œil.
              </p>
            </div>
          </div>
        </section>

        {/* Section Tarifs */}
        <section
          id="tarifs"
          ref={tarifsRef}
          className="bg-gray-50 hover:shadow-amber-600 py-16 text-center"
        >
          <h2 className="text-2xl md:text-3xl text-black font-bold mb-4">
            Tarifs
          </h2>
          <p className="mb-10 text-lg text-black">
            Choisissez la formule qui correspond le mieux à votre activité.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-9 lg:gap-16 max-w-4xl mx-auto px-6">
            <div className="p-6 rounded shadow-gray-500 hover:scale-105 transition shadow-xl bg-[#2C466B] text-white flex flex-col items-center text-center">
              <h3 className="text-xl font-semibold mb-2">Plan Indépendant</h3>
              <p className="mb-2 text-lg">Entrepreneurs</p>
              <p className="font-bold text-3xl md:text-4xl my-4">
                200 000 GNF/mois
              </p>
              <p className="mb-2 text-lg">• Formule avec</p>
              <p className="mb-4 text-lg text-center">1 Boutique</p>
              <a
                href="#"
                className="bg-gray-700 hover:bg-[#43576B] font-semibold text-white px-6 py-3 rounded-full mt-auto"
              >
                S’abonner
              </a>
            </div>
            <div className="p-6 rounded shadow-gray-500 hover:scale-105 transition shadow-xl bg-[#EECF86] text-black flex flex-col items-center text-center">
              <h3 className="text-xl font-semibold mb-2">Plan Croissance</h3>
              <p className="mb-2 text-lg">Moyennes Entreprises</p>
              <p className="font-bold text-3xl md:text-4xl my-4">
                700 000 GNF/mois
              </p>
              <p className="mb-2 text-lg">• Formule avec</p>
              <p className="mb-4 text-lg text-center">5 Boutiques</p>
              <a
                href="#"
                className="bg-yellow-600 hover:bg-yellow-500 font-semibold text-white px-6 py-3 rounded-full mt-auto"
              >
                S’abonner
              </a>
            </div>
            <div className="p-6 rounded shadow-gray-500 hover:scale-105 transition shadow-xl bg-[#43576B] text-white flex flex-col items-center text-center">
              <h3 className="text-xl font-semibold mb-2">Plan Excellence</h3>
              <p className="mb-2 text-lg">Grandes Entreprises</p>
              <p className="font-bold text-3xl md:text-4xl my-4">
                900 000 GNF/mois
              </p>
              <p className="mb-2 text-lg">• Formule avec</p>
              <p className="mb-4 text-lg text-center">10 Boutiques</p>
              <a
                href="#"
                className="bg-[#214579] hover:bg-[#2e4566] font-semibold text-white px-6 py-3 rounded-full mt-auto"
              >
                S’abonner
              </a>
            </div>
          </div>
        </section>

        {/* Section Partenaires */}
        <section
          id="partenaires"
          ref={partenairesRef}
          className="py-16 text-center"
        >
          <h2 className="text-2xl md:text-3xl text-black font-bold mb-4">
            Ils nous font confiance
          </h2>
          <p className="text-black text-lg mb-10">
            Des maisons de couture reconnues utilisent déjà SuperCouture pour
            digitaliser leur activité.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 flex flex-col items-center border-1 border-gray-200 rounded shadow hover:shadow-lg transition">
              {/* L'image ici est un placeholder. Remplacez-la par l'URL de votre image. */}
              <img
                src="/icone/Mimi couture.png"
                alt="Mimi Coco"
                className="rounded-full h-32 w-32 object-cover shadow mb-4"
              />
              <h3 className="text-lg text-black font-semibold">Mimi Coco</h3>
              <p className="text-black text-lg text-center">
                La créativité au service du prêt-à-porter
              </p>
            </div>
            <div className="p-6 flex flex-col items-center border-1 border-gray-200 rounded shadow hover:shadow-lg transition">
              {/* L'image ici est un placeholder. Remplacez-la par l'URL de votre image. */}
              <img
                src="/icone/Kallo holding.png"
                alt="Kallo Holding"
                className="rounded-full h-32 w-32 object-cover shadow mb-4"
              />
              <h3 className="text-lg text-black font-semibold">
                Kallo Holding
              </h3>
              <p className="text-black text-lg text-center">
                L'élégance africaine sur la scène mondiale
              </p>
            </div>
            <div className="p-6 flex flex-col items-center border-1 border-gray-200 rounded shadow hover:shadow-lg transition">
              {/* L'image ici est un placeholder. Remplacez-la par l'URL de votre image. */}
              <img
                src="/icone/Dafy.png"
                alt="Dafy Couture"
                className="rounded-full h-32 w-32 object-cover shadow mb-4"
              />
              <h3 className="text-lg text-black font-semibold">Dafy Couture</h3>
              <p className="text-black text-lg text-center">
                L'excellence africaine de la coupe sur-mesure
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* Section Contact */}
      <section
        id="contact"
        ref={contactRef}
        className="relative bg-gray-100 py-16"
      >
        {/* L'image ici est un placeholder. Remplacez-la par l'URL de votre image. */}
        <img
          src="/image/contact.jpg"
          className="absolute inset-0 w-full h-full object-cover"
          alt="Image de contact"
        />
        <div className="relative z-10 flex flex-col items-center justify-center text-center text-white px-4">
          {/* L'image ici est un placeholder. Remplacez-la par l'URL de votre image. */}
          <img
            src="/image/appelle.png"
            alt="Icône d'appel"
            className="w-24 h-24 md:w-32 md:h-32 rounded-full mb-4 shadow-lg"
          />
          <h3 className="text-2xl font-bold">Vous Pouvez Nous Joindre</h3>
          <a
            href="https://wa.me/224660039534"
            className="mt-4 text-lg font-bold flex items-center space-x-2"
          >
            <i className="fab fa-whatsapp"></i>
            <span>+224 660 03 95 34</span>
          </a>
          <a
            href="mailto:Contact@SuperCouture.app"
            className="mt-2 text-lg font-bold flex items-center space-x-2"
          >
            <i className="fa fa-envelope"></i>
            <span>Contact@SuperCouture.app</span>
          </a>
        </div>
      </section>
    </>
  );
};

export default SuperCouturePage;
