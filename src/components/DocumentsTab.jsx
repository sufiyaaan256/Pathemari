import { useState, useRef, useEffect } from 'react';
import { 
  Shield, 
  Lock, 
  Unlock, 
  Eye, 
  EyeOff, 
  Edit3, 
  Check, 
  X, 
  AlertCircle, 
  BookOpen, 
  IdCard, 
  FileCheck, 
  Car, 
  Home, 
  CreditCard,
  Plus,
  Trash2
} from 'lucide-react';
import { useDocuments } from '../hooks/useDocuments';
import { useLanguage } from '../context/LanguageContext';

const getDaysRemaining = (expiryDate) => {
  if (!expiryDate) return null;
  const today = new Date();
  const expiry = new Date(expiryDate);
  const diffTime = expiry - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
};

const getStatusColor = (days) => {
  if (days === null) return 'slate';
  if (days < 0) return 'red-900';
  if (days < 30) return 'red-500';
  if (days < 90) return 'amber-500';
  return 'emerald-500';
};

export default function DocumentsTab({ country }) {
  const { t } = useLanguage();
  const { documents, updateDocument } = useDocuments(country.id);
  const [isLocked, setIsLocked] = useState(true);
  const [isViewed, setIsViewed] = useState(false);
  const [editingKey, setEditingKey] = useState(null);
  const [tempData, setTempData] = useState({});
  const scrollContainerRef = useRef(null);

  useEffect(() => {
    if (editingKey && scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({
        left: 0,
        behavior: 'smooth'
      });
    }
  }, [editingKey]);

  const startEditing = (key) => {
    setIsViewed(true);
    setEditingKey(key);
    setTempData(documents[key]);
  };

  const saveEdit = (key) => {
    updateDocument(key, tempData);
    setEditingKey(null);
  };

  const cancelEdit = () => {
    setEditingKey(null);
  };

  const getDocConfig = () => {
    const countryId = country.id.toLowerCase();
    const config = [
      { id: 'passport', name: 'Passport', icon: BookOpen, type: 'standard' },
    ];

    if (countryId === 'uae') {
      config.push({ id: 'emiratesId', name: 'Emirates ID', icon: IdCard, type: 'standard' });
      config.push({ id: 'residenceVisa', name: 'Residence Visa', icon: FileCheck, type: 'standard' });
    } else if (countryId === 'bahrain') {
      config.push({ id: 'cpr', name: 'CPR (ID Card)', icon: IdCard, type: 'standard' });
    } else if (countryId === 'saudi') {
      config.push({ id: 'iqama', name: 'Iqama', icon: IdCard, type: 'standard' });
    } else if (countryId === 'qatar') {
      config.push({ id: 'qid', name: 'Qatar ID (QID)', icon: IdCard, type: 'standard' });
    } else if (countryId === 'kuwait') {
      config.push({ id: 'civilId', name: 'Civil ID', icon: IdCard, type: 'standard' });
    } else if (countryId === 'oman') {
      config.push({ id: 'residenceCard', name: 'Residence Card', icon: IdCard, type: 'standard' });
    }

    // Optional ones
    config.push({ id: 'gulfDrivingLicence', name: 'Driving Licence', icon: CreditCard, type: 'standard' });
    config.push({ id: 'vehicleRegistration', name: 'Vehicle Registration', icon: Car, type: 'vehicle' });
    config.push({ id: 'tenancyContract', name: 'Tenancy Contract', icon: Home, type: 'date-only' });

    return config;
  };

  const [showAddMenu, setShowAddMenu] = useState(false);

  const isDocActive = (docId) => {
    const doc = documents[docId];
    return doc?.expiry || doc?.number || doc?.plate || editingKey === docId;
  };

  const docConfigs = getDocConfig();
  const activeDocs = docConfigs.filter(doc => isDocActive(doc.id));
  const sortedActiveDocs = [...activeDocs].sort((a, b) => {
    if (a.id === editingKey) return -1;
    if (b.id === editingKey) return 1;
    return 0;
  });

  const hasCritical = docConfigs.some(doc => {
    const days = getDaysRemaining(documents[doc.id].expiry);
    return days !== null && days < 30;
  });

  const availableToAdd = docConfigs.filter(doc => !isDocActive(doc.id));

  if (activeDocs.length === 0 && !editingKey) {
    return (
      <div className="glass p-8 sm:p-12 text-center flex flex-col items-center gap-6">
        <div className="bg-brand/10 p-6 rounded-full">
          <Shield className="w-12 h-12 text-brand" />
        </div>
        <div>
          <h2 className="text-2xl font-black mb-2">My Documents</h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-md">
            Keep track of your important document expiry dates in one place. All data is stored locally on your device for maximum privacy.
          </p>
        </div>
        <div className="relative">
          <button 
            onClick={() => setShowAddMenu(!showAddMenu)}
            className="bg-brand text-white px-8 py-4 rounded-2xl font-black flex items-center gap-2 hover:scale-105 transition-transform shadow-xl shadow-brand/20"
          >
            <Plus className="w-5 h-5" />
            Add First Document
          </button>
          
          {showAddMenu && (
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 w-64 bg-white/95 dark:bg-slate-900/95 backdrop-blur-3xl shadow-[0_20px_70px_rgba(0,0,0,0.3)] z-[1000] p-2 animate-fade-in-up border border-white/20 rounded-2xl">
              {availableToAdd.map(doc => {
                const Icon = doc.icon;
                return (
                  <button
                    key={doc.id}
                    onClick={() => {
                      startEditing(doc.id);
                      setShowAddMenu(false);
                    }}
                    className="w-full flex items-center gap-3 p-3 hover:bg-brand/5 rounded-xl transition-colors text-left"
                  >
                    <Icon className="w-4 h-4 text-brand" />
                    <span className="text-sm font-bold">{doc.name}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-4">
          Stored locally on your device only
        </span>
      </div>
    );
  }

  return (
    <div className="glass h-full flex flex-col group overflow-hidden relative min-h-[400px]">
      {/* Background Decorative Glow */}
      <div className="absolute -right-12 -top-12 w-64 h-64 bg-brand/5 rounded-full blur-3xl group-hover:bg-brand/10 transition-colors duration-700 pointer-events-none" />
      
      <div className="p-6 sm:p-8 relative z-10 flex flex-col gap-8 h-full">
        {/* Status & Controls Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="bg-brand/10 p-3 rounded-2xl group-hover:scale-110 transition-transform duration-500">
              <Shield className="w-7 h-7 text-brand" />
            </div>
            <div>
              <h2 className="text-sm font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                Private Storage
              </h2>
              <div className="flex items-center gap-3 mt-1">
                <h3 className="text-2xl font-black text-slate-800 dark:text-white tracking-tight">My Documents</h3>
                <div className="flex gap-1.5">
                  {docConfigs.map(doc => {
                    const days = getDaysRemaining(documents[doc.id].expiry);
                    const color = getStatusColor(days);
                    return (
                      <div 
                        key={doc.id} 
                        className={`w-2 h-2 rounded-full bg-${color} shadow-sm border border-white/20`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsViewed(!isViewed)}
              className={`flex items-center gap-2.5 px-6 py-3 rounded-2xl font-black text-[10px] tracking-widest transition-all shadow-sm ${
                isViewed 
                  ? 'bg-emerald-500 text-white shadow-emerald-500/20' 
                  : 'bg-slate-100 text-slate-500 dark:bg-white/5 dark:text-slate-400'
              }`}
            >
              {isViewed ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
              {isViewed ? 'HIDE' : 'VIEW'}
            </button>

            <button 
              onClick={() => {
                const nextLocked = !isLocked;
                setIsLocked(nextLocked);
                if (!nextLocked) setIsViewed(true);
              }}
              className={`flex items-center gap-2.5 px-6 py-3 rounded-2xl font-black text-[10px] tracking-widest transition-all shadow-sm ${
                !isLocked 
                  ? 'bg-brand text-white shadow-brand/20' 
                  : 'bg-slate-100 text-slate-500 dark:bg-white/5 dark:text-slate-400'
              }`}
            >
              <Edit3 className="w-4 h-4" />
              {!isLocked ? 'DONE' : 'EDIT'}
            </button>

            <div className="relative">
              <button 
                disabled={isLocked}
                onClick={() => setShowAddMenu(!showAddMenu)}
                className="p-3 bg-brand text-white rounded-2xl hover:scale-105 disabled:opacity-30 transition-all shadow-xl shadow-brand/20 border border-brand/50"
              >
                <Plus className="w-6 h-6" />
              </button>
              
              {showAddMenu && !isLocked && (
                <div className="absolute bottom-full right-0 mb-4 w-72 bg-white/95 dark:bg-slate-900/95 backdrop-blur-3xl shadow-[0_20px_70px_rgba(0,0,0,0.3)] z-[1000] p-3 animate-fade-in-up border border-brand/20 rounded-[2rem]">
                  <div className="p-3 mb-2 border-b border-brand/5">
                     <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Select Document</p>
                  </div>
                  <div className="max-h-[300px] overflow-y-auto no-scrollbar">
                    {availableToAdd.map(doc => {
                      const Icon = doc.icon;
                      return (
                        <button
                          key={doc.id}
                          onClick={() => {
                            startEditing(doc.id);
                            setShowAddMenu(false);
                            setIsViewed(true);
                          }}
                          className="w-full flex items-center gap-4 p-4 hover:bg-brand/10 rounded-2xl transition-all text-left group/item"
                        >
                          <div className="p-2 bg-brand/5 rounded-xl group-hover/item:bg-white/10 transition-colors">
                            <Icon className="w-4 h-4 text-brand" />
                          </div>
                          <span className="text-sm font-bold">{doc.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex-1 bg-brand/5 rounded-[2.5rem] border border-brand/10 p-3 sm:p-10 backdrop-blur-sm flex flex-col relative overflow-hidden min-h-[300px]">
          {!isViewed && activeDocs.length > 0 && !editingKey && (
            <div className="absolute inset-0 z-[100] flex flex-col items-center justify-center bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-[2.5rem] animate-fade-in shadow-2xl border border-white/20 p-6 text-center">
               <div className="bg-white/20 p-5 rounded-full mb-6 border border-white/30 backdrop-blur-md">
                 <Shield className="w-8 h-8 sm:w-12 sm:h-12 text-white" />
               </div>
               <h4 className="text-xl sm:text-2xl font-black text-white uppercase tracking-widest mb-2 px-4">
                 Privacy Mode
               </h4>
               <p className="text-[9px] font-bold text-emerald-50/60 uppercase tracking-[0.3em] mb-8">
                 Locked for your security
               </p>
               <button 
                onClick={() => setIsViewed(true)}
                className="w-full max-w-[240px] py-4 bg-white text-emerald-600 rounded-2xl font-black text-xs tracking-widest shadow-2xl hover:scale-105 transition-all active:scale-95 border border-white"
               >
                 VIEW DOCUMENTS
               </button>
            </div>
          )}

          <div 
            ref={scrollContainerRef}
            className="grid grid-flow-col auto-cols-[75vw] lg:auto-cols-auto lg:grid-cols-2 gap-5 overflow-x-auto lg:overflow-y-auto no-scrollbar pb-6 lg:pb-0 snap-x snap-mandatory"
          >
            {sortedActiveDocs.map(doc => {
              const isEditing = editingKey === doc.id;
              const docData = isEditing ? tempData : documents[doc.id];
              const days = getDaysRemaining(docData.expiry);
              const color = getStatusColor(days);
              const Icon = doc.icon;

              return (
                <div key={doc.id} className="w-full bg-white/40 dark:bg-white/5 rounded-[2.5rem] p-6 sm:p-8 border border-white dark:border-white/5 backdrop-blur-md relative group/card snap-center overflow-hidden flex flex-col h-full">
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-4">
                      <div className={`p-3 rounded-2xl bg-${color}/10 text-${color}`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="font-black tracking-tight text-slate-800 dark:text-white">{doc.name}</h3>
                        {days !== null && isViewed && (
                          <span className={`text-[10px] font-black uppercase tracking-widest text-${color}`}>
                            {days < 0 ? 'Expired' : `${days} days left`}
                          </span>
                        )}
                      </div>
                    </div>

                    {!isEditing && (
                      <div className="flex items-center gap-1.5">
                        <button 
                          disabled={isLocked}
                          onClick={() => {
                            if (window.confirm(`Delete this document?`)) {
                              updateDocument(doc.id, { number: '', plate: '', expiry: '' });
                            }
                          }}
                          className="p-2 text-slate-400 hover:text-red-500 disabled:opacity-0 transition-all"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                        <button 
                          disabled={isLocked}
                          onClick={() => {
                            setIsViewed(true);
                            startEditing(doc.id);
                          }}
                          className="p-2 text-slate-400 hover:text-brand disabled:opacity-0 transition-all"
                        >
                          <Edit3 className="w-5 h-5" />
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col gap-5 min-w-0">
                    <div className="flex flex-col gap-2 min-w-0">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                        {doc.type === 'vehicle' ? 'Plate Number' : 'ID Number'}
                      </label>
                        <div className="relative min-w-0">
                          {isEditing ? (
                            <input 
                              type="text"
                              value={doc.type === 'vehicle' ? tempData.plate : tempData.number}
                              onChange={(e) => {
                                const val = e.target.value;
                                if (doc.type === 'vehicle') setTempData(prev => ({ ...prev, plate: val }));
                                else setTempData(prev => ({ ...prev, number: val }));
                              }}
                              className="w-full max-w-full bg-gradient-to-r from-emerald-600 to-emerald-500 border border-emerald-400/30 rounded-2xl px-4 py-3.5 sm:px-5 sm:py-4 font-black text-sm sm:text-base text-white outline-none focus:ring-2 focus:ring-emerald-300 transition-all shadow-lg shadow-emerald-900/10 box-border min-w-0"
                            />
                          ) : (
                            <div className={`w-full max-w-full bg-gradient-to-r from-emerald-600/90 to-emerald-500/90 border border-white/20 rounded-2xl px-4 py-3.5 sm:px-5 sm:py-4 font-black text-sm sm:text-base text-white flex items-center justify-between shadow-lg shadow-emerald-900/5 ${!isViewed ? 'blur-md' : ''} box-border min-w-0`}>
                              <span>{isViewed ? (doc.type === 'vehicle' ? docData.plate : docData.number) : '••••••••••••'}</span>
                            </div>
                          )}
                        </div>
                    </div>

                    <div className="flex flex-col gap-2 min-w-0">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Expiry Date</label>
                      {isEditing ? (
                        <input 
                          type="date"
                          value={tempData.expiry}
                          onChange={(e) => setTempData(prev => ({ ...prev, expiry: e.target.value }))}
                          className="w-full max-w-full bg-gradient-to-r from-emerald-600 to-emerald-500 border border-emerald-400/30 rounded-2xl px-4 py-3.5 sm:px-5 sm:py-4 font-black text-sm sm:text-base text-white outline-none focus:ring-2 focus:ring-emerald-300 transition-all shadow-lg shadow-emerald-900/10 box-border min-w-0 appearance-none"
                        />
                      ) : (
                        <div className={`w-full max-w-full bg-gradient-to-r from-emerald-600/90 to-emerald-500/90 border border-white/20 rounded-2xl px-4 py-3.5 sm:px-5 sm:py-4 font-black text-sm sm:text-base text-white flex items-center justify-between shadow-lg shadow-emerald-900/5 ${!isViewed ? 'blur-md' : ''} box-border min-w-0`}>
                          {isViewed ? (docData.expiry || 'NOT SET') : '••••••••••••'}
                        </div>
                      )}
                    </div>

                    {isEditing && (
                      <div className="flex gap-3 mt-2 min-w-0">
                        <button 
                          onClick={() => saveEdit(doc.id)}
                          className="flex-1 bg-white text-emerald-600 py-3.5 sm:py-4 rounded-2xl font-black text-xs flex items-center justify-center gap-3 hover:bg-emerald-50 transition-all shadow-xl shadow-emerald-900/10 border border-emerald-100 min-w-0"
                        >
                          <Check className="w-5 h-5" /> SAVE
                        </button>
                        <button 
                          onClick={cancelEdit}
                          className="px-5 sm:px-6 py-3.5 sm:py-4 bg-emerald-500/10 text-white rounded-2xl font-black text-xs hover:bg-emerald-500/20 transition-colors border border-white/20"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {activeDocs.length > 1 && (
            <div className="flex items-center justify-center gap-3 mt-6 lg:hidden animate-fade-in">
              <div className="h-[1px] w-8 bg-gradient-to-r from-transparent to-brand/30" />
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2">
                Swipe for more
              </p>
              <div className="h-[1px] w-8 bg-gradient-to-l from-transparent to-brand/30" />
            </div>
          )}
      </div>

        <div className="flex items-center justify-center gap-3 py-2 opacity-30">
          <Shield className="w-5 h-5 text-brand" />
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">
            Saved privately on your device
          </p>
        </div>
      </div>
    </div>
  );
}
