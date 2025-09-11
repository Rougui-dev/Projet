import { useState, useEffect } from "react";
import { commandesAPI } from "../utils/api";

export default function ComptabilitePage() {
  const [commandes, setCommandes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const commandesData = await commandesAPI.getAll();
      setCommandes(commandesData);
    } catch (err) {
      setError("Erreur lors du chargement: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  // Filtrer les commandes selon client/statut
  const filteredCommandes = commandes.filter(
    (cmd) =>
      cmd.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cmd.statut.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Calculs de bilans
  const totalMontant = commandes.reduce((sum, cmd) => sum + parseFloat(cmd.montant || 0), 0);
  const totalAvance = commandes.reduce((sum, cmd) => sum + parseFloat(cmd.avance || 0), 0);
  const totalReste = commandes.reduce((sum, cmd) => sum + parseFloat(cmd.reste || 0), 0);
  const totalDepense = commandes.reduce((sum, cmd) => sum + parseFloat(cmd.depense || 0), 0);

  const handleExportToExcel = () => {
    if (commandes.length === 0) {
      alert("Aucune donnée à exporter.");
      return;
    }

    const headers = ["Client", "Produit", "Montant", "Avance", "Reste", "Depense","Statut", "Livraison"];
    const rows = commandes.map((cmd) => [
      cmd.client,
      cmd.produit,
      cmd.montant,
      cmd.avance,
      cmd.reste,
      cmd.depense,
      cmd.statut,
      cmd.livraison ? new Date(cmd.livraison).toLocaleDateString("fr-FR") : "N/A",
    ]);

    const csvContent = [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "comptabilite.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-lg">Chargement...</div>
    );
  }

  return (
    <div className="bg-[url(./image/rectangle.png)]  bg-fixed bg-cover relative h-full overflow-auto   font-sans">
      <div className="absolute inset-0 bg-black opacity-40 h-auto   flex items-center justify-center"
      style={{ height: "130vh" }}
></div>
      <div className="absolute p-6 z-10 w-full h-full text-white">
        {/* Header */}
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-amber-50">Tableau de Comptabilité</h1>
             <a href="#" className="hover:text-gray-800">
            <i className="far fa-bell text-2xl text-yellow-600"></i>
          </a>
        </div>
                {/* Search */}
        <div className="flex items-center bg-white rounded-lg w-full sm:w-1/2 mt-6">
          <input
            type="text"
            placeholder="Rechercher par client ou statut..."
            className="flex-1 px-3 py-2 rounded-l-lg focus:outline-none text-black"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button className="px-3 py-2">
            <i className="fa fa-search text-black"></i>
          </button>
        </div>

         <button
            onClick={handleExportToExcel}
            className="bg-yellow-600 text-white mt-6 px-4 py-2 rounded-lg hover:bg-yellow-700"
          >
            <i className="fa fa-file-export mr-2"></i> Exporter
         </button>


        {/* Erreurs */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded my-4">
            {error}
            <button onClick={() => setError(null)} className="float-right ml-4">
              ×
            </button>
          </div>
        )}

        {/* Stats globales */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6 my-6 text-black">
          <div className="bg-yellow-100 rounded-2xl p-6 shadow-lg">
            <h3 className="font-bold">Total Commandes</h3>
            <p className="text-xl text-yellow-600">{totalMontant.toLocaleString("fr-FR")} GNF</p>
          </div>
          <div className="bg-green-100 rounded-2xl p-6 shadow-lg">
            <h3 className="font-bold">Total Encaissé</h3>
            <p className="text-xl text-green-600">{totalAvance.toLocaleString("fr-FR")} GNF</p>
          </div>
          <div className="bg-red-100 rounded-2xl p-6 shadow-lg">
            <h3 className="font-bold">Total Restant</h3>
            <p className="text-xl text-red-600">{totalReste.toLocaleString("fr-FR")} GNF</p>
          </div>
          <div className="bg-blue-100 rounded-2xl p-6 shadow-lg">
            <h3 className="font-bold">Total Dépensé</h3>
            <p className="text-xl text-blue-600">{totalDepense.toLocaleString("fr-FR")} GNF</p>
          </div>
          <div className="bg-purple-100 rounded-2xl p-6 shadow-lg">
            <h3 className="font-bold">Caisse (Bénéfice)</h3>
            <p className="text-xl text-purple-600">{(totalMontant - totalDepense).toLocaleString("fr-FR")} GNF</p>
          </div>
        </div>


        {/* Tableau */}
        {filteredCommandes.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-2xl shadow-lg text-black">
              <thead className="bg-yellow-600 text-white">
                <tr>
                  <th className="p-3 text-left">Client</th>
                  <th className="p-3 text-left">Produit</th>
                  <th className="p-3 text-left">Montant</th>
                  <th className="p-3 text-left">Avance</th>
                  <th className="p-3 text-left">Reste</th>
                  <th className="p-3 text-left">Dépense</th>
                  <th className="p-3 text-left">Statut</th>
                  <th className="p-3 text-left">Livraison</th>
                </tr>
              </thead>
              <tbody>
                {filteredCommandes.map((cmd) => (
                  <tr key={cmd._id} className="border-b hover:bg-gray-100">
                    <td className="p-3">{cmd.client}</td>
                    <td className="p-3">{cmd.produit || "N/A"}</td>
                    <td className="p-3">{parseFloat(cmd.montant).toLocaleString("fr-FR")} GNF</td>
                    <td className="p-3 text-green-600">{parseFloat(cmd.avance).toLocaleString("fr-FR")} GNF</td>
                    <td className="p-3 text-red-600">{parseFloat(cmd.reste).toLocaleString("fr-FR")} GNF</td>
                    <td className="p-3">{parseFloat(cmd.depense || 0).toLocaleString("fr-FR")} GNF</td>
                    <td className="p-3">{cmd.statut}</td>
                    <td className="p-3">
                      {cmd.livraison
                        ? new Date(cmd.livraison).toLocaleDateString("fr-FR")
                        : "N/A"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-center text-lg mt-10">Aucune donnée trouvée.</p>
        )}
      </div>
    </div>
  );
}
