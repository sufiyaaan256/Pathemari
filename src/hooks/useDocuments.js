import { useState, useEffect } from 'react';

const INITIAL_DATA = {
  passport: { number: '', expiry: '' },
  emiratesId: { number: '', expiry: '' },
  residenceVisa: { number: '', expiry: '' },
  cpr: { number: '', expiry: '' },
  iqama: { number: '', expiry: '' },
  qid: { number: '', expiry: '' },
  civilId: { number: '', expiry: '' },
  residenceCard: { number: '', expiry: '' },
  gulfDrivingLicence: { number: '', expiry: '' },
  vehicleRegistration: { plate: '', expiry: '' },
  tenancyContract: { expiry: '' }
};

export const useDocuments = () => {
  const [documents, setDocuments] = useState(() => {
    const saved = localStorage.getItem('pathemari_documents');
    return saved ? JSON.parse(saved) : INITIAL_DATA;
  });

  useEffect(() => {
    localStorage.setItem('pathemari_documents', JSON.stringify(documents));
  }, [documents]);

  const updateDocument = (key, data) => {
    setDocuments(prev => ({
      ...prev,
      [key]: { ...prev[key], ...data }
    }));
  };

  const clearAll = () => {
    setDocuments(INITIAL_DATA);
  };

  return { documents, updateDocument, clearAll };
};
