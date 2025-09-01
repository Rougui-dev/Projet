import { useState } from "react";

export default function Clients() {
  const [showClientForm, setShowClientForm] = useState(false);
  const [showMesureForm, setShowMesureForm] = useState(false);
  const [mesures, setMesures] = useState([{ type: "", valeur: "" }]);

  const handleAddMesure = () => {
    setMesures([...mesures, { type: "", valeur: "" }]);
  };

  const handleRemoveMesure = (index) => {
    const newMesures = mesures.filter((_, i) => i !== index);
    setMesures(newMesures);
  };

  const handleChange = (index, field, value) => {
    const newMesures = [...mesures];
    newMesures[index][field] = value;
    setMesures(newMesures);
  };

  return (
    <div className="flex-1 p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-center flex-1">
          Gestion de vos clients
        </h1>
        <a href="#" className="hover:text-gray-800">
          <i className="far fa-bell text-2xl text-yellow-600"></i>
        </a>
      </div>

      {/* Search + Add button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mt-6 space-y-3 sm:space-y-0">
        <div className="flex items-center border rounded-lg w-full sm:w-1/2">
          <input
            type="text"
            placeholder="Rechercher ..."
            className="flex-1 px-3 py-2 rounded-l-lg focus:outline-none"
          />
          <button className="px-3 py-2">
            <i className="fa fa-search"></i>
          </button>
        </div>

        <button
          onClick={() => setShowClientForm(true)}
          className="bg-yellow-600 text-white px-4 py-2 rounded-lg hover:bg-yellow-700"
        >
          <i className="fa fa-plus mr-2"></i> Ajouter un client
        </button>
      </div>

      {/* Table */}
      <div className="mt-6 overflow-x-auto">
        <table className="w-full border border-gray-200 text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2 border">Prénom</th>
              <th className="px-4 py-2 border">Nom</th>
              <th className="px-4 py-2 border">Téléphone</th>
              <th className="px-4 py-2 border">Taille</th>
              <th className="px-4 py-2 border">Nombre de commande</th>
              <th className="px-4 py-2 border">Description</th>
              <th className="px-4 py-2 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {[...Array(5)].map((_, i) => (
              <tr key={i} className="hover:bg-gray-50">
                <td className="px-4 py-2 border">-</td>
                <td className="px-4 py-2 border">-</td>
                <td className="px-4 py-2 border">-</td>
                <td className="px-4 py-2 border">-</td>
                <td className="px-4 py-2 border">-</td>
                <td className="px-4 py-2 border">-</td>
                <td className="px-4 py-2 border flex justify-center space-x-2">
                  <button className="text-black hover:text-blue-800">
                    <i className="fa fa-edit"></i>
                  </button>
                  <button className="text-black hover:text-red-800">
                    <i className="fa fa-trash"></i>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Popup Informations client */}
      {showClientForm && (
        <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">
          <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-md relative">
            <button
              onClick={() => setShowClientForm(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-black"
            >
              ✕
            </button>

            <h2 className="text-lg font-bold">Enregistrer un client</h2>
            <p className="text-black mb-4">
              Ajouter ou modifier les informations de votre client
            </p>

            {/* Onglets */}
            <div className="flex border rounded border-bg[#2C466B] bg-[#2C466B]  mb-6">
              <button
                onClick={() => {
                  setShowClientForm(true);
                  setShowMesureForm(false);
                }}
                className="px-4 py-2 bg-white  text-black font-bold rounded-l"
              >
                Informations client
              </button>
              <button
                className="px-4 py-2 bg-[#2C466B] text-white rounded-r"
                onClick={() => {
                  setShowClientForm(false);
                  setShowMesureForm(true);
                }}
              >
                Mesures
              </button>
            </div>

            <form className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex-1">
                  <label className="block text-md font-semibold text-black">
                    Prénom
                  </label>
                  <input
                    type="text"
                    placeholder="Prénom"
                    className="w-full border rounded px-3 py-2 "
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-md font-semibold text-black">
                    Nom
                  </label>
                  <input
                    type="text"
                    placeholder="Nom"
                    className="w-full border rounded px-3 py-2"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex-1">
                  <label className="block text-md font-semibold text-black">
                    Téléphone
                  </label>

                  <input
                    type="text"
                    placeholder="Téléphone"
                    className="w-full border rounded px-3 py-2"
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-md font-semibold text-black">
                    Taille
                  </label>
                  <select
                    className="w-full border text-sm rounded px-3 py-2"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Sélectionner une taille
                    </option>
                    <option value="S">S</option>
                    <option value="M">M</option>
                    <option value="L">L</option>
                    <option value="XL">XL</option>
                  </select>
                </div>
              </div>
              <div className="flex-1">
                <label className="block text-md font-semibold text-black">
                  Description
                </label>
                <textarea
                  placeholder="Description"
                  className="w-full border rounded px-3 py-2"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-yellow-600 text-white py-2 rounded-lg font-bold hover:bg-yellow-700"
              >
                Enregistrer
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Popup Mesures */}
      {showMesureForm && (
        <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">
          <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-md relative">
            <button
              onClick={() => setShowMesureForm(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-black"
            >
              ✕
            </button>

            <h2 className="text-lg font-bold">Enregistrer un client</h2>
            <p className="text-black mb-4">
              Ajouter ou modifier les informations de votre client
            </p>

            {/* Onglets */}
            <div className="flex mb-6 border rounded border-bg-[#2C466B]  bg-[#2C466B] ">
              <button
                onClick={() => {
                  setShowClientForm(true);
                  setShowMesureForm(false);
                }}
                className="px-4 py-2 w-50 bg-[#2C466B] text-white font-bold rounded-l"
              >
                Informations client
              </button>
              <button
                className="px-4 py-2 w-50 bg-white  text-black font-bold rounded-l"
                onClick={() => {
                  setShowClientForm(false);
                  setShowMesureForm(true);
                }}
              >
                Mesures
              </button>
            </div>

            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-bold mb-2">Mesures du client</h2>
              <button
                type="button"
                onClick={handleAddMesure}
                className="text-md border-2 px-2 py-1 mb-2 rounded-md text-black"
              >
                + Ajouter
              </button>
            </div>
            <form className="space-y-4">
              {mesures.map((mesure, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 border-b pb-2"
                >
                  <div className="flex-1">
                    <label className="block text-sm font-semibold">Type</label>
                    <input
                      type="text"
                      value={mesure.type}
                      onChange={(e) =>
                        handleChange(index, "type", e.target.value)
                      }
                      placeholder="Ex: Epaule"
                      className="border rounded px-3 py-2 w-full"
                    />
                  </div>

                  <div className="flex-1">
                    <label className="block text-sm font-semibold">
                      Valeur
                    </label>
                    <input
                      type="text"
                      value={mesure.valeur}
                      onChange={(e) =>
                        handleChange(index, "valeur", e.target.value)
                      }
                      placeholder="Ex: 19cm"
                      className="border rounded px-3 py-2 w-full"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => handleRemoveMesure(index)}
                    className="text-red-600 border mt-5 border-black bg-[#2C466B] rounded-md px-4 py-2 font-bold text-xl"
                  >
                    −
                  </button>
                </div>
              ))}
              <button
                type="submit"
                className="w-full bg-yellow-600 text-white py-2 rounded-lg font-bold hover:bg-yellow-700"
              >
                Enregistrer
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
