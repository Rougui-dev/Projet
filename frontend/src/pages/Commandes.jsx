import { useState, useEffect } from "react";
import { commandesAPI, clientsAPI } from "../utils/api";

export default function CommandesPage() {
  const [commandes, setCommandes] = useState([]);
  const [clientsList, setClientsList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [step, setStep] = useState(1);
  const [showNewClientInput, setShowNewClientInput] = useState(false);
  const [newClientName, setNewClientName] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [nouvelleCommande, setNouvelleCommande] = useState({
    client: "",
    modele: null,
    tissu: null,
    montant: "",
    avance: "",
    reste: 0,
    debut: "",
    livraison: "",
    statut: "En cours",
    description: "",
  });

  // Charger les données au montage du composant
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Charger les commandes
      const commandesData = await commandesAPI.getAll();
      setCommandes(commandesData);

      // Charger les clients
      const clientsData = await clientsAPI.getAll();
      const clientNames = clientsData.map(
        (client) => client.nom + " " + client.prenom
      );
      setClientsList(clientNames);
    } catch (err) {
      setError(err.message);
      console.error("Erreur lors du chargement des données:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNouvelleCommande((prev) => {
      const updatedCommande = { ...prev, [name]: value };

      if (name === "montant" || name === "avance") {
        const montant = parseFloat(updatedCommande.montant) || 0;
        const avance = parseFloat(updatedCommande.avance) || 0;
        updatedCommande.reste = montant - avance;
      }
      return updatedCommande;
    });
  };

  const handleNewClientChange = (e) => {
    setNewClientName(e.target.value);
  };

  const handleAddNewClient = async () => {
    if (
      newClientName.trim() !== "" &&
      !clientsList.includes(newClientName.trim())
    ) {
      try {
        // Créer le client dans la base de données
        const [nom, prenom] = newClientName.trim().split(" ");
        await clientsAPI.create({
          nom: nom || newClientName.trim(),
          prenom: prenom || "",
          email: "",
          telephone: "",
          adresse: "",
          taille: "",
          description: "",
        });

        // Mettre à jour la liste locale
        setClientsList([...clientsList, newClientName.trim()]);
        setNouvelleCommande((prev) => ({
          ...prev,
          client: newClientName.trim(),
        }));
        setNewClientName("");
        setShowNewClientInput(false);
      } catch (err) {
        setError("Erreur lors de la création du client: " + err.message);
      }
    }
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    if (files.length > 0) {
      setNouvelleCommande((prev) => ({
        ...prev,
        [name]: files[0],
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);

      // Préparer les données pour l'API
      const commandeData = {
        client: nouvelleCommande.client,
        montant: nouvelleCommande.montant,
        avance: nouvelleCommande.avance,
        debut: nouvelleCommande.debut,
        livraison: nouvelleCommande.livraison,
        statut: nouvelleCommande.statut,
        description: nouvelleCommande.description,
      };

      // Préparer les fichiers
      const files = {};
      if (nouvelleCommande.modele) files.modele = nouvelleCommande.modele;
      if (nouvelleCommande.tissu) files.tissu = nouvelleCommande.tissu;

      // Créer la commande via l'API
      const newCommande = await commandesAPI.create(commandeData, files);

      // Mettre à jour la liste locale
      setCommandes([...commandes, newCommande]);

      // Réinitialiser le formulaire
      setShowModal(false);
      setStep(1);
      setNouvelleCommande({
        client: "",
        modele: null,
        tissu: null,
        montant: "",
        avance: "",
        reste: 0,
        debut: "",
        livraison: "",
        statut: "En cours",
        description: "",
      });
    } catch (err) {
        console.log(err)
      setError("Erreur lors de la création de la commande: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleNext = () => {
    if (nouvelleCommande.client) {
      setStep((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    setStep((prev) => prev - 1);
  };

  const handleExportToExcel = () => {
    if (commandes.length === 0) {
      alert("Aucune commande à exporter.");
      return;
    }

    const headers = [
      "Client",
      "Montant",
      "Avance",
      "Reste",
      "Début",
      "Livraison",
      "Statut",
    ];
    const rows = commandes.map((cmd) => [
      `"${cmd.client}"`,
      cmd.montant,
      cmd.avance,
      cmd.reste,
      cmd.debut,
      cmd.livraison,
      `"${cmd.statut}"`,
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((e) => e.join(",")),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "commandes.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePaiementReste = async (cmdId) => {
    try {
      await commandesAPI.payerReste(cmdId);

      // Mettre à jour la liste locale
      setCommandes((prevCommandes) =>
        prevCommandes.map((cmd) =>
          cmd._id === cmdId
            ? { ...cmd, avance: cmd.montant, reste: 0, statut: "Payé" }
            : cmd
        )
      );
    } catch (err) {
      setError("Erreur lors du paiement: " + err.message);
    }
  };

  const handleAnnulerCommande = async (cmdId) => {
    try {
      await commandesAPI.delete(cmdId);

      // Mettre à jour la liste locale
      setCommandes((prevCommandes) =>
        prevCommandes.filter((cmd) => cmd._id !== cmdId)
      );
    } catch (err) {
      setError("Erreur lors de la suppression: " + err.message);
    }
  };

  const handleModifierCommande = async (cmdId) => {
    try {
      await commandesAPI.update(cmdId, { statut: "Annulé" });

      // Mettre à jour la liste locale
      setCommandes((prevCommandes) =>
        prevCommandes.map((cmd) =>
          cmd._id === cmdId ? { ...cmd, statut: "Annulé" } : cmd
        )
      );
    } catch (err) {
      setError("Erreur lors de la modification: " + err.message);
    }
  };

  // Filtrer les commandes selon le terme de recherche
  const filteredCommandes = commandes.filter((cmd) =>
    cmd.client.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading && commandes.length === 0) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="text-lg">Chargement...</div>
      </div>
    );
  }

  return (
    <div className=" bg-[url(./image/image2.png)] bg-cover relative min-h-screen font-sans">
      <div class="absolute inset-0 bg-black opacity-40 flex items-center justify-center"></div>
      <div className="absolute p-6 z-5 w-full h-full">
        {/* Header */}
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-amber-50 text-center flex-1">
            Gestion de vos commandes
          </h1>
          <a href="#" className="hover:text-gray-800">
            <i className="far fa-bell text-2xl text-yellow-600"></i>
          </a>
        </div>

        {/* Affichage des erreurs */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
            <button onClick={() => setError(null)} className="float-right ml-4">
              ×
            </button>
          </div>
        )}

        {/* Search + Add button */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 mt-10 space-y-3 sm:space-y-0">
          <div className="flex items-center bg-white  rounded-lg w-full sm:w-1/2">
            <input
              type="text"
              placeholder="Rechercher ..."
              className="flex-1 px-3 py-2 rounded-l-lg focus:outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button className="px-3 py-2" onClick={() => {}}>
              <i className="fa fa-search"></i>
            </button>
          </div>

          <button
            onClick={() => setShowModal(true)}
            className="bg-yellow-600 text-white font-semibold px-4 py-2 rounded-lg hover:bg-yellow-700"
            disabled={loading}
          >
            <i className="fa fa-plus mr-2"></i> Nouvelle commande
          </button>
        </div>

        {filteredCommandes.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredCommandes.map((cmd) => {
              const joursRestants = Math.ceil(
                (new Date(cmd.livraison) - new Date()) / (1000 * 60 * 60 * 24)
              );
              return (
                <div
                  key={cmd._id}
                  className="bg-white rounded-2xl shadow-xl p-6 mt-10 border border-gray-200 hover:shadow-2xl transition duration-300"
                >
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-4">
                    {cmd.modele && (
                      <img
                        src={`http://localhost:5000${cmd.modele}`}
                        alt="modèle"
                        className="w-20 h-20 rounded-xl object-cover shadow-md"
                      />
                    )}
                    {cmd.tissu && (
                      <img
                        src={`http://localhost:5000${cmd.tissu}`}
                        alt="tissu"
                        className="w-20 h-20 rounded-xl object-cover shadow-md"
                      />
                    )}
                    <div className="flex-1">
                      <h2 className="font-bold text-xl text-black">
                        {cmd.client}
                      </h2>
                      <p className="text-sm text-black">
                        Début :{" "}
                        {cmd.debut
                          ? new Date(cmd.debut).toLocaleDateString("fr-FR")
                          : "N/A"}{" "}
                        <br />
                        Livraison :{" "}
                        {new Date(cmd.livraison).toLocaleDateString("fr-FR")}
                      </p>
                    </div>
                  </div>
                  <div className="space-y-2 text-black">
                    <p>
                      <span className="font-semibold ">
                        {" "}
                        <i className="fas fa-coins text-yellow-500"></i> Total :
                      </span>{" "}
                      {parseFloat(cmd.montant).toLocaleString("fr-FR")} GNF
                    </p>
                    <p>
                      <span className="font-semibold">
                        {" "}
                        <i className="fas fa-hand-holding-usd text-[#1A2E47]"></i>{" "}
                        Avance :
                      </span>{" "}
                      {parseFloat(cmd.avance).toLocaleString("fr-FR")} GNF
                    </p>
                    <p className="flex items-center justify-between">
                      <span>
                        <span className="font-semibold">
                          {" "}
                          <i className="fas fa-wallet text-[#1A2E47]"></i> Reste
                          :
                        </span>{" "}
                        {parseFloat(cmd.reste).toLocaleString("fr-FR")} GNF
                      </span>
                      {cmd.reste > 0 && (
                        <button
                          onClick={() => handlePaiementReste(cmd._id)}
                          className="bg-yellow-500 text-white px-2 py-1 text-sm rounded-full hover:bg-green-600 transition-colors duration-200"
                          title="Marquer le reste comme payé"
                          disabled={loading}
                        >
                          <i className="fa fa-check"></i>
                        </button>
                      )}
                    </p>
                    <p>
                      <span className="font-semibold">
                        {" "}
                        <i className="fas fa-clock text-[#1A2E47]"></i> Jours
                        restants :
                      </span>{" "}
                      {joursRestants >= 0
                        ? `${joursRestants} jours`
                        : "Livraison dépassée"}
                    </p>
                  </div>
                  <div className="mt-4">
                    <p className="text-sm font-medium">
                      <span className="font-semibold">Statut :</span>{" "}
                      <span
                        className={`px-3 py-1 rounded-full text-white text-xs font-semibold ${
                          cmd.statut === "En cours"
                            ? "bg-yellow-500"
                            : cmd.statut === "Livré"
                            ? "bg-green-600"
                            : cmd.statut === "Annulé"
                            ? "bg-red-600"
                            : cmd.statut === "Payé"
                            ? "bg-green-400"
                            : "bg-gray-500"
                        }`}
                      >
                        {cmd.statut}
                      </span>
                    </p>
                    <div className="mt-4 flex space-x-2">
                      <button
                        onClick={() => handleModifierCommande(cmd._id)}
                        className="bg-[#1A2E47] text-white px-2 py-1 text-sm rounded-full hover:bg-blue-600 transition-colors duration-200"
                        title="Modifier la commande"
                        disabled={loading}
                      >
                        <i className="fa fa-edit"></i>
                      </button>
                      <button
                        onClick={() => handleAnnulerCommande(cmd._id)}
                        className="bg-black text-white px-2 py-1 text-sm rounded-full hover:bg-red-600 transition-colors duration-200"
                        title="Annuler la commande"
                        disabled={loading}
                      >
                        <i className="fa fa-times"></i>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-[calc(100vh-200px)] text-white">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-24 w-24 mb-4 text-yellow-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
              />
            </svg>
            <p className="text-2xl font-bold text-amber-50">
              Aucune commande pour le moment.
            </p>
            <p className="text-xl font-bold text-amber-50">
              Cliquez sur "+ Nouvelle commande" pour commencer.
            </p>
          </div>
        )}

        {showModal && (
          <div className="fixed inset-0 bg-gray-900/50 flex justify-center items-center p-4 z-50">
            <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-lg transform scale-100 transition-transform duration-300">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">
                  {step === 1 ? "Détails de la commande" : "Ajouter les images"}
                </h2>
                <button
                  onClick={() => {
                    setShowModal(false);
                    setStep(1);
                  }}
                  className="text-gray-400 hover:text-gray-700 transition duration-200"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {step === 1 && (
                  <div className="flex flex-col space-y-4">
                    {" "}
                    {/* Conteneur principal avec espacement vertical */}
                    {/* Ligne 1: Client */}
                    <div className="flex space-x-2 items-center">
                      <select
                        name="client"
                        value={nouvelleCommande.client}
                        onChange={handleChange}
                        className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 outline-none"
                      >
                        <option value="" disabled>
                          Sélectionner un client
                        </option>
                        {clientsList.map((clientName, index) => (
                          <option key={index} value={clientName}>
                            {clientName}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={() => setShowNewClientInput(true)}
                        className="flex items-center justify-center bg-yellow-500 text-white p-3 rounded-lg shadow-sm hover:bg-yellow-600 transition duration-200"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-5 w-5"
                          viewBox="0 0 20 20"
                          fill="currentColor"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </button>
                    </div>
                    {showNewClientInput && (
                      <div className="flex space-x-2 items-center">
                        <input
                          type="text"
                          placeholder="Nouveau nom du client"
                          value={newClientName}
                          onChange={handleNewClientChange}
                          className="flex-1 p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-yellow-500 outline-none"
                        />
                        <button
                          type="button"
                          onClick={handleAddNewClient}
                          className="flex items-center justify-center bg-[#1A2E47] text-white p-3 rounded-lg shadow-sm hover:bg-[#2C3E50] transition duration-200"
                        >
                          Créer
                        </button>
                      </div>
                    )}
                    {/* Ligne 2: Montant et Avance */}
                    <div className="flex space-x-4">
                      <input
                        type="number"
                        name="montant"
                        placeholder="Montant total (GNF)"
                        value={nouvelleCommande.montant}
                        onChange={handleChange}
                        className="flex-1 p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-yellow-500 outline-none"
                        required
                      />
                      <input
                        type="number"
                        name="avance"
                        placeholder="Avance (GNF)"
                        value={nouvelleCommande.avance}
                        onChange={handleChange}
                        className="flex-1 p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-yellow-500 outline-none"
                      />
                    </div>
                    {/* Ligne 3: Dates */}
                    <div className="flex space-x-4">
                      <input
                        type="date"
                        name="debut"
                        value={nouvelleCommande.debut}
                        onChange={handleChange}
                        className="flex-1 p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-yellow-500 outline-none"
                      />
                      <input
                        type="date"
                        name="livraison"
                        value={nouvelleCommande.livraison}
                        onChange={handleChange}
                        className="flex-1 p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-yellow-500 outline-none"
                      />
                    </div>
                    {/* Ligne 4: Description et Statut */}
                    <div className="flex space-x-4 items-end">
                      <textarea
                        name="description"
                        placeholder="Description de la commande (détails, mesures, etc.)"
                        value={nouvelleCommande.description}
                        onChange={handleChange}
                        className="flex-1 p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-yellow-500 outline-none resize-none"
                        rows="2"
                      />
                      <select
                        name="statut"
                        value={nouvelleCommande.statut}
                        onChange={handleChange}
                        className="flex-1 p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-yellow-500 outline-none"
                      >
                        <option>En cours</option>
                        <option>En attente</option>
                        <option>Livré</option>
                        <option>Annulé</option>
                      </select>
                    </div>
                    {/* Bouton Suivant */}
                    <button
                      type="button"
                      onClick={handleNext}
                      disabled={
                        !nouvelleCommande.client || !nouvelleCommande.montant
                      }
                      className="w-full bg-yellow-600 text-white p-3 rounded-full shadow-lg hover:bg-yellow-700 transition duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Suivant
                    </button>
                  </div>
                )}
                {step === 2 && (
                  <>
                    <div className="flex flex-col sm:flex-row items-center space-y-4">
                      <div className="flex flex-col items-center w-full">
                        <label className="text-lg font-medium text-gray-700 mb-2">
                          Modèle
                        </label>
                        {nouvelleCommande.modele ? (
                          <img
                            src={URL.createObjectURL(nouvelleCommande.modele)}
                            alt="Aperçu du modèle"
                            className="w-48 h-48 rounded-lg object-cover shadow-inner"
                          />
                        ) : (
                          <div className="w-48 h-48 bg-gray-200 rounded-lg flex items-center justify-center text-gray-500">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              className="h-16 w-16"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={1}
                                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                              />
                            </svg>
                          </div>
                        )}
                        <input
                          type="file"
                          name="modele"
                          id="file-modele"
                          onChange={handleFileChange}
                          accept="image/*"
                          className="hidden"
                        />
                        <label
                          htmlFor="file-modele"
                          className="mt-2 flex items-center justify-center p-3 w-full border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition duration-200"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-6 w-6 text-gray-600 mr-2"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.808-1.212A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.808 1.212A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                            />
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
                            />
                          </svg>
                          <span className="text-black">
                            Choisir une image de modèle
                          </span>
                        </label>
                      </div>
                      <div className="flex flex-col items-center w-full">
                        <label className="text-lg font-medium text-gray-700 mb-2">
                          Tissu
                        </label>
                        {nouvelleCommande.tissu ? (
                          <img
                            src={URL.createObjectURL(nouvelleCommande.tissu)}
                            alt="Aperçu du tissu"
                            className="w-48 h-48 rounded-lg object-cover shadow-inner"
                          />
                        ) : (
                          <div className="w-48 h-48 bg-gray-200 rounded-lg flex items-center justify-center text-gray-500">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              className="h-16 w-16"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={1}
                                d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.5"
                              />
                            </svg>
                          </div>
                        )}
                        <input
                          type="file"
                          name="tissu"
                          id="file-tissu"
                          onChange={handleFileChange}
                          accept="image/*"
                          className="hidden"
                        />
                        <label
                          htmlFor="file-tissu"
                          className="mt-2 flex items-center justify-center p-3 w-full border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition duration-200"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-6 w-6 text-gray-600 mr-2"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                            />
                          </svg>
                          <span className="text-black">
                            Choisir une image de tissu
                          </span>
                        </label>
                      </div>
                    </div>
                    <div className="flex space-x-4 mt-4">
                      <button
                        type="button"
                        onClick={handlePrev}
                        className="flex-1 bg-[#1A2E47] text-white p-3 rounded-full shadow-lg hover:bg-[#0a1a2e] transition duration-300 transform hover:scale-105"
                      >
                        Précédent
                      </button>
                      <button
                        type="submit"
                        className="flex-1 bg-yellow-600 text-white p-3 rounded-full shadow-lg hover:bg-yellow-700 transition duration-300 transform hover:scale-105"
                        disabled={loading}
                      >
                        {loading ? "Enregistrement..." : "Enregistrer"}
                      </button>
                    </div>
                  </>
                )}
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
