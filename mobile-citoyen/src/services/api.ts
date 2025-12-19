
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

// Helper pour obtenir les headers (sans authentification pour la version publique)
const getHeaders = (): { [key: string]: string } => {
  return {
    'Content-Type': 'application/json',
  };
};

// Gestion des erreurs
const handleResponse = async (response: Response) => {
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `Erreur ${response.status}: ${response.statusText}`);
  }
  return response.json();
};

// Suivre un dossier par CIN et numéro de demande (public)
export const suivreDossier = async (cin: string, numeroDemande: string): Promise<DossierDetail> => {
  const headers = getHeaders();
  
  const response = await fetch(`${API_BASE_URL}/demande/public/suivre?cin=${cin}&numero=${numeroDemande}`, {
    method: 'GET',
    headers: headers,
  });

  return handleResponse(response);
};

// Obtenir les détails d'un dossier (public)
export const getDossierDetail = async (id: string, cin?: string): Promise<DossierDetail> => {
  const headers = getHeaders();
  
  const url = cin 
    ? `${API_BASE_URL}/demande/public/${id}?cin=${cin}`
    : `${API_BASE_URL}/demande/public/${id}`;
  
  const response = await fetch(url, {
    method: 'GET',
    headers: headers,
  });

  return handleResponse(response);
};

// Créer une nouvelle demande (public, avec CIN)
export const creerDemande = async (demande: DemandeRequest, cin: string): Promise<Dossier> => {
  const formData = new FormData();
  formData.append('cin', cin);
  formData.append('typeAutorization', demande.typeAutorization);
  formData.append('titre', demande.titre);
  formData.append('description', demande.description);
  formData.append('adresse', demande.adresse);
  formData.append('surface', demande.surface.toString());
  formData.append('etages', demande.etages.toString());
  
  demande.documents.forEach((doc, index) => {
    formData.append('documents', doc);
  });
  
  const response = await fetch(`${API_BASE_URL}/demande/public/creer`, {
    method: 'POST',
    headers: {
      // Ne pas définir Content-Type pour FormData, le navigateur le fait automatiquement
    },
    body: formData,
  });

  return handleResponse(response);
};

// Télécharger un document (public)
export const downloadDocument = async (idFichier: string, cin?: string): Promise<Blob> => {
  const url = cin
    ? `${API_BASE_URL}/demande/public/document/${idFichier}?cin=${cin}`
    : `${API_BASE_URL}/demande/public/document/${idFichier}`;
  
  const response = await fetch(url, {
    method: 'GET',
  });

  if (!response.ok) {
    throw new Error('Erreur lors du téléchargement');
  }

  return response.blob();
};

