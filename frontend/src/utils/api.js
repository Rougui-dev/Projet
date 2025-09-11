const API_BASE_URL = '/api';

// Fonction utilitaire pour obtenir le token d'authentification
const getAuthToken = () => {
  return localStorage.getItem('token');
};

// Fonction utilitaire pour les headers avec authentification
const getAuthHeaders = () => {
  const token = getAuthToken();
  return {
    'Content-Type': 'application/json',
    ...(token && { 'Authorization': `Bearer ${token}` })
  };
};

// Fonction utilitaire pour gérer les erreurs
const handleApiError = (error) => {
  if (error.response) {
    // Erreur de réponse du serveur
    const message = error.response.data?.message || 'Une erreur est survenue';
    throw new Error(message);
  } else if (error.request) {
    // Erreur de réseau
    throw new Error('Erreur de connexion réseau');
  } else {
    // Autre erreur
    throw new Error(error.message || 'Une erreur inattendue est survenue');
  }
};

// API pour les commandes
export const commandesAPI = {
  // Récupérer toutes les commandes
  getAll: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/commandes`, {
        method: 'GET',
        headers: getAuthHeaders()
      });

      if (!response.ok) {
        throw new Error(`Erreur HTTP: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      handleApiError(error);
    }
  },

  // Récupérer une commande par ID
  getById: async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/commandes/${id}`, {
        method: 'GET',
        headers: getAuthHeaders()
      });

      if (!response.ok) {
        throw new Error(`Erreur HTTP: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      handleApiError(error);
    }
  },

// Créer une nouvelle commande
create: async (data) => {
  try {
    const token = getAuthToken();
    let headers = {};
    
    // Ajouter seulement le token d'authentification
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    
    let body;

    if (data instanceof FormData) {
      // Pour FormData, NE PAS définir Content-Type, le navigateur le fera automatiquement
      body = data;
    } else {
      // Pour JSON, définir le Content-Type
      headers['Content-Type'] = 'application/json';
      body = JSON.stringify(data);
    }

    const response = await fetch(`${API_BASE_URL}/commandes`, {
      method: 'POST',
      headers: headers,
      body: body
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Erreur HTTP: ${response.status} - ${errorText}`);
    }

    return await response.json();
  } catch (error) {
    handleApiError(error);
  }
},

// Mettre à jour une commande
update: async (id, data) => {
  try {
    const token = getAuthToken();
    let headers = {};
    
    // Ajouter seulement le token d'authentification
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    
    let body;

    if (data instanceof FormData) {
      // Pour FormData, NE PAS définir Content-Type
      body = data;
    } else {
      // Pour JSON, définir le Content-Type
      headers['Content-Type'] = 'application/json';
      body = JSON.stringify(data);
    }

    const response = await fetch(`${API_BASE_URL}/commandes/${id}`, {
      method: 'PUT',
      headers: headers,
      body: body
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Erreur HTTP: ${response.status} - ${errorText}`);
    }

    return await response.json();
  } catch (error) {
    handleApiError(error);
  }
},

  // Supprimer une commande
  delete: async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/commandes/${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders()
      });

      if (!response.ok) {
        throw new Error(`Erreur HTTP: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      handleApiError(error);
    }
  },

  // Marquer le reste comme payé
  payerReste: async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/commandes/${id}/payer-reste`, {
        method: 'PUT',
        headers: getAuthHeaders()
      });

      if (!response.ok) {
        throw new Error(`Erreur HTTP: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      handleApiError(error);
    }
  }
};

// API pour les clients
export const clientsAPI = {
  // Récupérer tous les clients
  getAll: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/clients`, {
        method: 'GET',
        headers: getAuthHeaders()
      });

      if (!response.ok) {
        throw new Error(`Erreur HTTP: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      handleApiError(error);
    }
  },

  // Créer un nouveau client
  create: async (clientData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/clients`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(clientData)
      });

      if (!response.ok) {
        throw new Error(`Erreur HTTP: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      handleApiError(error);
    }
  }
};



// Fonction utilitaire générique pour les requêtes API
const apiRequest = async (url, options = {}) => {
  const token = getAuthToken();
  const defaultHeaders = {
    'Content-Type': 'application/json',
    ...(token && { 'Authorization': `Bearer ${token}` })
  };

  const config = {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers
    }
  };

  try {
    const response = await fetch(url, config);

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `Erreur HTTP: ${response.status}`);
    }

    return response;
  } catch (error) {
    handleApiError(error);
  }
};

export default apiRequest;
