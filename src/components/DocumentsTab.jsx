import { useState } from 'react';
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
  Plus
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
  const { documents, updateDocument } = useDocuments();
  const [isLocked, setIsLocked] = useState(true);
  const [editingKey, setEditingKey] = useState(null);
  const [tempData, setTempData] = useState({});
  const [revealedKeys, setRevealedKeys] = useState({});

  const toggleReveal = (key) => {
    setRevealedKeys(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const startEditing = (key) => {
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

  const docConfigs = getDocConfig();
  const activeDocs = docConfigs.filter(doc => documents[doc.id].expiry || editingKey === doc.id);
  const hasCritical = docConfigs.some(doc => {
    const days = getDaysRemaining(documents[doc.id].expiry);
    return days !== null && days < 30;
  });

  const availableToAdd = docConfigs.filter(doc => !documents[doc.id].expiry && editingKey !== doc.id);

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
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-64 glass shadow-2xl z-[100] p-2 animate-fade-in-up">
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
    <div className="flex flex-col gap-6">
      {/* Status & Controls Header */}
      <div className="glass p-4 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 relative">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-black uppercase tracking-tight">Documents</h2>
            <div className="flex gap-1.5">
              {docConfigs.map(doc => {
                const days = getDaysRemaining(documents[doc.id].expiry);
                const color = getStatusColor(days);
                return (
                  <div 
                    key={doc.id} 
                    className={`w-3 h-3 rounded-full bg-${color} shadow-sm border border-white/20`}
                    title={`${doc.name}: ${days !== null ? (days < 0 ? 'Expired' : `${days} days left`) : 'Not set'}`}
                  />
                );
              })}
            </div>
          </div>
          {hasCritical && (
            <div className="flex items-center gap-2 text-red-500 animate-pulse">
              <AlertCircle className="w-4 h-4" />
              <span className="text-xs font-black uppercase tracking-widest">One or more documents need attention</span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-3 relative">
          <button 
            onClick={() => setIsLocked(!isLocked)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl font-black text-sm transition-all ${
              isLocked 
                ? 'bg-red-500/10 text-red-500 border border-red-500/20' 
                : 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'
            }`}
          >
            {isLocked ? <Lock className="w-4 h-4" /> : <Unlock className="w-4 h-4" />}
            {isLocked ? 'LOCKED' : 'UNLOCKED'}
          </button>
          <div className="relative">
            <button 
              disabled={isLocked}
              onClick={() => setShowAddMenu(!showAddMenu)}
              className="p-2.5 bg-brand/10 text-brand rounded-xl hover:bg-brand/20 disabled:opacity-50 transition-all"
            >
              <Plus className="w-5 h-5" />
            </button>
            
            {showAddMenu && !isLocked && (
              <div className="absolute top-full right-0 mt-4 w-64 glass shadow-2xl z-[100] p-2 animate-fade-in-up border border-brand/10">
                <div className="p-2 mb-1 border-b border-brand/5">
                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Select Document</p>
                </div>
                <div className="max-height-[300px] overflow-y-auto no-scrollbar">
                  {availableToAdd.map(doc => {
                    const Icon = doc.icon;
                    return (
                      <button
                        key={doc.id}
                        onClick={() => {
                          startEditing(doc.id);
                          setShowAddMenu(false);
                        }}
                        className="w-full flex items-center gap-3 p-3 hover:bg-brand/10 rounded-xl transition-colors text-left group"
                      >
                        <Icon className="w-4 h-4 text-brand/60 group-hover:text-brand" />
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

      {/* Documents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {docConfigs.filter(doc => documents[doc.id].expiry || editingKey === doc.id).map(doc => {
          const isEditing = editingKey === doc.id;
          const docData = isEditing ? tempData : documents[doc.id];
          const days = getDaysRemaining(docData.expiry);
          const color = getStatusColor(days);
          const isRevealed = revealedKeys[doc.id];
          const Icon = doc.icon;

          return (
            <div key={doc.id} className="glass group hover:border-brand/30 transition-colors p-5 sm:p-6 relative overflow-hidden">
              {/* Status Indicator Bar */}
              <div className={`absolute top-0 left-0 right-0 h-1.5 bg-${color} opacity-30`} />
              
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-xl bg-${color}/10 text-${color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-black tracking-tight">{doc.name}</h3>
                    <div className="flex items-center gap-2">
                      {days !== null ? (
                        <span className={`text-[10px] font-black uppercase tracking-widest text-${color}`}>
                          {days < 0 ? 'EXPIRED' : `${days} DAYS LEFT`}
                        </span>
                      ) : (
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">NOT SET</span>
                      )}
                      {days !== null && days < 0 && <AlertCircle className="w-3 h-3 text-red-600 animate-bounce" />}
                    </div>
                  </div>
                </div>

                {!isEditing && (
                  <button 
                    disabled={isLocked}
                    onClick={() => startEditing(doc.id)}
                    className="p-2 text-slate-400 hover:text-brand disabled:opacity-0 transition-all"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="flex flex-col gap-4">
                {/* ID Number / Plate Number */}
                {doc.type !== 'date-only' && (
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                      {doc.type === 'vehicle' ? 'Plate Number' : 'ID Number'}
                    </label>
                    <div className="relative flex items-center">
                      {isEditing ? (
                        <input 
                          type="text"
                          value={doc.type === 'vehicle' ? tempData.plate : tempData.number}
                          onChange={(e) => {
                            const val = e.target.value;
                            if (doc.type === 'vehicle') setTempData(prev => ({ ...prev, plate: val }));
                            else setTempData(prev => ({ ...prev, number: val }));
                          }}
                          placeholder="Enter number..."
                          className="w-full bg-white dark:bg-slate-900/50 border border-brand/20 dark:border-brand/10 rounded-xl px-4 py-3 font-bold text-sm outline-none focus:border-brand/50 transition-all text-slate-700 dark:text-slate-300"
                        />
                      ) : (
                        <div className={`w-full bg-white dark:bg-slate-900/50 border border-brand/20 dark:border-brand/10 rounded-xl px-4 py-3 font-bold text-sm text-slate-700 dark:text-slate-300 flex items-center justify-between ${!isRevealed ? 'tracking-widest' : ''}`}>
                          <span>{isRevealed ? (doc.type === 'vehicle' ? docData.plate : docData.number) : '••••••••••••'}</span>
                          <button 
                            onClick={() => toggleReveal(doc.id)}
                            className="p-1.5 text-slate-400 hover:text-brand transition-colors"
                          >
                            {isRevealed ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Expiry Date */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Expiry Date</label>
                  {isEditing ? (
                    <input 
                      type="date"
                      value={tempData.expiry}
                      onChange={(e) => setTempData(prev => ({ ...prev, expiry: e.target.value }))}
                      className="w-full bg-white dark:bg-slate-900/50 border border-brand/20 dark:border-brand/10 rounded-xl px-4 py-3 font-bold text-sm outline-none focus:border-brand/50 transition-all text-slate-700 dark:text-slate-300"
                    />
                  ) : (
                    <div className="w-full bg-white dark:bg-slate-900/50 border border-brand/20 dark:border-brand/10 rounded-xl px-4 py-3 font-bold text-sm text-slate-700 dark:text-slate-300">
                      {docData.expiry || 'Not set'}
                    </div>
                  )}
                </div>

                {isEditing && (
                  <div className="flex gap-2 mt-2">
                    <button 
                      onClick={() => saveEdit(doc.id)}
                      className="flex-1 bg-brand text-white py-3 rounded-xl font-black text-sm flex items-center justify-center gap-2 hover:bg-brand-dark transition-colors"
                    >
                      <Check className="w-4 h-4" /> SAVE
                    </button>
                    <button 
                      onClick={cancelEdit}
                      className="px-4 py-3 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-xl font-black text-sm hover:bg-slate-200 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="text-center mt-4">
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center justify-center gap-2">
          <Shield className="w-3 h-3" />
          Stored locally on your device only
        </p>
      </div>
    </div>
  );
}
