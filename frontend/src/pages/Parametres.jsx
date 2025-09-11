import { useState } from "react";

export default function ParametresPage() {
  const [formule, setFormule] = useState(null);
  const [numeroOrange, setNumeroOrange] = useState("");

  const handleAbonnement = (plan) => {
    setFormule(plan);
  };

  const handlePaiement = () => {
    if (!formule || !numeroOrange) {
      alert("Veuillez choisir une formule et entrer un numéro Orange Money.");
      return;
    }
    alert(
      `Paiement de la formule ${formule.nom} (${formule.prix}) initié avec le numéro ${numeroOrange}`
    );
    // Ici tu appelles ton backend pour initier le paiement Orange Money
  };

  const formules = [
    {
      nom: "Plan Indépendant",
      cible: "Entrepreneurs",
      prix: "50 000 GNF/mois",
      commandes: "50 Commandes",
      bg: "bg-[#2C466B]",
      text: "text-white",
      bouton: "bg-gray-700 hover:bg-[#43576B] text-white",
    },
    {
      nom: "Plan Croissance",
      cible: "Moyennes Entreprises",
      prix: "100 000 GNF/mois",
      commandes: "100 Commandes",
      bg: "bg-[#EECF86]",
      text: "text-black",
      bouton: "bg-yellow-600 hover:bg-yellow-500 text-white",
    },
    {
      nom: "Plan Excellence",
      cible: "Grandes Entreprises",
      prix: "200 000 GNF/mois",
      commandes: "200 Commandes",
      bg: "bg-[#43576B]",
      text: "text-white",
      bouton: "bg-[#214579] hover:bg-[#2e4566] text-white",
    },
  ];

  return (
    <div className="bg-gray-100 min-h-screen py-12 px-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-black"> Gestion de vos paramètres</h1>
             <a href="#" className="hover:text-gray-800">
            <i className="far fa-bell text-2xl text-yellow-600"></i>
          </a>
        </div>


      {/* Section Abonnement */}
      <section className="py-10 text-center">
        <h2 className="text-xl md:text-2xl text-black font-bold mb-4">
          Abonnement
        </h2>
        <p className="mb-10 text-lg text-black">
          Choisissez la formule qui correspond le mieux à votre activité.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-9 lg:gap-16 max-w-5xl mx-auto">
          {formules.map((plan, index) => (
            <div
              key={index}
              className={`p-6 rounded shadow-gray-500 hover:scale-105 transition shadow-xl ${plan.bg} ${plan.text} flex flex-col items-center text-center`}
            >
              <h3 className="text-xl font-semibold mb-2">{plan.nom}</h3>
              <p className="mb-2 text-lg">{plan.cible}</p>
              <p className="font-bold text-3xl md:text-4xl my-4">
                {plan.prix}
              </p>
              <p className="mb-2 text-lg">• Formule avec</p>
              <p className="mb-4 text-lg">{plan.commandes}</p>
              <button
                onClick={() => handleAbonnement(plan)}
                className={`${plan.bouton} font-semibold px-6 py-3 rounded-full mt-auto`}
              >
                S’abonner
              </button>
            </div>
          ))}
        </div>

        {/* Paiement Orange Money */}
        {formule && (
          <div className="mt-10 max-w-lg mx-auto bg-white shadow p-6 rounded-lg">
            <h3 className="text-lg font-bold mb-4">
              Paiement - {formule.nom}
            </h3>
            <input
              type="text"
              placeholder="Votre numéro Orange Money"
              value={numeroOrange}
              onChange={(e) => setNumeroOrange(e.target.value)}
              className="w-full border rounded px-3 py-2 mb-4"
            />
            <button
              onClick={handlePaiement}
              className="bg-yellow-600 hover:bg-yellow-700 text-white font-semibold px-4 py-2 rounded-lg w-full"
            >
              <i className="fa fa-mobile-alt mr-2"></i> Payer avec Orange Money
            </button>
          </div>
        )}
      </section>

      {/* Section Notifications */}
      <section className="mt-12 bg-white p-6 rounded-xl shadow max-w-3xl mx-auto">
        <h2 className="text-lg font-bold mb-4">Notifications</h2>
        <p className="text-gray-600 mb-4">
          Activez les rappels pour les commandes dont la livraison approche.
        </p>
        <label className="flex items-center space-x-3">
          <input
            type="checkbox"
            defaultChecked
            className="w-5 h-5 text-yellow-600"
          />
          <span>
            Activer les notifications de rappel (3 jours avant livraison)
          </span>
        </label>
      </section>
    </div>
  );
}
