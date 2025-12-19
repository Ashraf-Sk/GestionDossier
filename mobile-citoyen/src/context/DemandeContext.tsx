import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface DemandeData {
  cin: string;
  typeAutorization: string;
  titre: string;
  description: string;
  adresse: string;
  surface: number;
  etages: number;
  documents: any[];
}

interface DemandeContextType {
  demandeData: DemandeData;
  updateDemandeData: (data: Partial<DemandeData>) => void;
  resetDemandeData: () => void;
}

const initialData: DemandeData = {
  cin: '',
  typeAutorization: '',
  titre: '',
  description: '',
  adresse: '',
  surface: 0,
  etages: 0,
  documents: [],
};

const DemandeContext = createContext<DemandeContextType | undefined>(undefined);

export function DemandeProvider({ children }: { children: ReactNode }) {
  const [demandeData, setDemandeData] = useState<DemandeData>(initialData);

  const updateDemandeData = (data: Partial<DemandeData>) => {
    setDemandeData((prev) => ({ ...prev, ...data }));
  };

  const resetDemandeData = () => {
    setDemandeData(initialData);
  };

  return (
    <DemandeContext.Provider value={{ demandeData, updateDemandeData, resetDemandeData }}>
      {children}
    </DemandeContext.Provider>
  );
}

export function useDemande() {
  const context = useContext(DemandeContext);
  if (context === undefined) {
    throw new Error('useDemande must be used within a DemandeProvider');
  }
  return context;
}

