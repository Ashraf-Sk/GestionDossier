import AsyncStorage from '@react-native-async-storage/async-storage';

const API_BASE_URL = 'http://localhost:8000'; // Changez selon votre configuration

// Types
export interface Document {
  idFichier: string;
  NomFichier: string;
}

export interface Dossier {
  id: string;
  status: string;
  temps: string;
  documents: Document[];
  cin: string;
  typeAutorization: string;
  motif: string | null;
  titre?: string;
  date?: string;
  progression?: number;
}

export interface DossierDetail {
  id: string;
  cin: string;
  date: string;
  documents: Document[];
  status: string;
  typeAuthorization: string;
  motif: string | null;
  nomCommune: string | null;
  titre?: string;
  description?: string;
  adresse?: string;
  surface?: number;
  etages?: number;
}

export interface DemandeRequest {
  typeAutorization: string;
  titre: string;
  description: string;
  adresse: string;
  surface: number;
  etages: number;
  documents: any[];
}

// Helper pour obtenir les headers avec le token
const getAuthHeaders = async (): Promise<{ [key: string]: string }> => {
  const headers: { [key: string]: string } = {
    'Content-Type': 'application/json',
  };
  
  const token = await AsyncStorage.getItem('token');
  if (token && token.trim() !== '') {
    headers['Authorization'] = `Bearer ${token.trim()}`;
  }
  
  return headers;
};

// Gestion des erreurs
const handleResponse = async (response: Response) => {
  if (!response.ok) {
    if (response.status === 401) {
      await AsyncStorage.removeItem('token');
      throw new Error('Session expirée. Veuillez vous reconnecter.');
    }
    if (response.status === 403) {
      throw new Error('Accès refusé.');
    }
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `Erreur ${response.status}: ${response.statusText}`);
  }
  return response.json();
};

// Obtenir les dossiers de l'utilisateur
export const getMesDossiers = async (): Promise<Dossier[]> => {
  const headers = await getAuthHeaders();
  
  const response = await fetch(`${API_BASE_URL}/demande/mes-demandes`, {
    method: 'GET',
    headers: headers,
  });

  return handleResponse(response);
};

// Obtenir les détails d'un dossier
export const getDossierDetail = async (id: string): Promise<DossierDetail> => {
  const headers = await getAuthHeaders();
  
  const response = await fetch(`${API_BASE_URL}/demande/${id}`, {
    method: 'GET',
    headers: headers,
  });

  return handleResponse(response);
};

// Créer une nouvelle demande
export const creerDemande = async (demande: DemandeRequest): Promise<Dossier> => {
  const headers = await getAuthHeaders();
  
  const formData = new FormData();
  formData.append('typeAutorization', demande.typeAutorization);
  formData.append('titre', demande.titre);
  formData.append('description', demande.description);
  formData.append('adresse', demande.adresse);
  formData.append('surface', demande.surface.toString());
  formData.append('etages', demande.etages.toString());
  
  demande.documents.forEach((doc, index) => {
    formData.append('documents', doc);
  });

  // Retirer Content-Type pour FormData
  delete headers['Content-Type'];
  
  const response = await fetch(`${API_BASE_URL}/demande/creer`, {
    method: 'POST',
    headers: {
      ...headers,
    },
    body: formData,
  });

  return handleResponse(response);
};

// Télécharger un document
export const downloadDocument = async (idFichier: string): Promise<Blob> => {
  const headers = await getAuthHeaders();
  
  const response = await fetch(`${API_BASE_URL}/demande/document/${idFichier}`, {
    method: 'GET',
    headers: headers,
  });

  if (!response.ok) {
    throw new Error('Erreur lors du téléchargement');
  }

  return response.blob();
};

