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

export const useDocuments = (countryId) => {
  // Lazy initialize state from localStorage to prevent flash of empty data
  const [documents, setDocuments] = useState(() => {
    if (typeof window === 'undefined') return INITIAL_DATA;
    const key = `pathemari_documents_${countryId?.toLowerCase() || 'global'}`;
    const saved = localStorage.getItem(key);
    try {
      return saved ? JSON.parse(saved) : INITIAL_DATA;
    } catch {
      return INITIAL_DATA;
    }
  });

  // Track which countryId the current state belongs to
  const [currentSyncId, setCurrentSyncId] = useState(countryId);

  // Load data when countryId changes
  useEffect(() => {
    if (countryId !== currentSyncId) {
      const loadData = async () => {
        const key = `pathemari_documents_${countryId?.toLowerCase() || 'global'}`;
        const saved = localStorage.getItem(key);
        try {
          await Promise.resolve();
          setDocuments(saved ? JSON.parse(saved) : INITIAL_DATA);
        } catch {
          setDocuments(INITIAL_DATA);
        }
        setCurrentSyncId(countryId);
      };
      loadData();
    }
  }, [countryId, currentSyncId]);

  // Save data whenever documents change, but only if they match the current country
  useEffect(() => {
    if (!countryId || countryId !== currentSyncId) return;
    const key = `pathemari_documents_${countryId.toLowerCase()}`;
    localStorage.setItem(key, JSON.stringify(documents));
  }, [documents, countryId, currentSyncId]);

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
