import { useState } from 'react';
import {
  Phone, Mail, Globe, MapPin, Shield, AlertTriangle,
  Building2, HeartHandshake, Siren, ChevronRight, Clock,
  ExternalLink, Users, TreePine, FileCheck, BookUser,
  HelpCircle, Moon, Church, ShieldCheck,
  Stethoscope, BookOpen, Landmark, Car, Flame,
  ShieldAlert, BadgeAlert, Info
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { EMBASSY_DATA, NRI_SERVICES, EMERGENCY_NUMBERS, MALAYALI_ORGS } from '../emergencyData';

// ─── Icon Maps ─────────────────────────────────────────────
const NRI_ICON_MAP = {
  'Norka Roots':                        TreePine,
  'MADAD — Embassy Help':               HelpCircle,
  'eMigration Portal':                  FileCheck,
  'Passport Seva':                      BookUser,
};

const TYPE_ICON_MAP = {
  'Muslim Community':       Moon,
  'Cultural Association':   Landmark,
  'Christian Community':    Church,
  'Welfare Organisation':   ShieldCheck,
  'Professional Association': Stethoscope,
  'Cultural / Literary':    BookOpen,
};

const TYPE_ICON_BG = {
  'Muslim Community':       'bg-emerald-500/10',
  'Cultural Association':   'bg-amber-500/10',
  'Christian Community':    'bg-blue-500/10',
  'Welfare Organisation':   'bg-brand/10',
  'Professional Association': 'bg-purple-500/10',
  'Cultural / Literary':    'bg-rose-500/10',
};

const TYPE_ICON_COLOR = {
  'Muslim Community':       'text-emerald-600 dark:text-emerald-400',
  'Cultural Association':   'text-amber-600 dark:text-amber-400',
  'Christian Community':    'text-blue-600 dark:text-blue-400',
  'Welfare Organisation':   'text-brand',
  'Professional Association': 'text-purple-600 dark:text-purple-400',
  'Cultural / Literary':    'text-rose-600 dark:text-rose-400',
};

const EMERGENCY_ICON_MAP = {
  'Police':                   ShieldAlert,
  'Ambulance':                BadgeAlert,
  'Civil Defence / Fire':     Flame,
  'Traffic Police':           Car,
};

// ─── Pill Tab ──────────────────────────────────────────────
const TabPill = ({ label, active, onClick, icon: Icon }) => (
  <button
    onClick={onClick}
    className={`flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 p-1.5 sm:px-4 sm:py-2 rounded-xl sm:rounded-2xl text-[7px] sm:text-[11px] leading-tight font-black uppercase tracking-widest sm:tracking-widest transition-all duration-300 flex-1 whitespace-nowrap
      ${active
        ? 'bg-brand text-white shadow-lg shadow-brand/25'
        : 'bg-brand/5 text-brand hover:bg-brand/10 border border-brand/10'
      }`}
  >
    <Icon className="w-3.5 h-3.5 sm:w-3.5 sm:h-3.5" />
    <span className="truncate w-full text-center">{label}</span>
  </button>
);

// ─── Tap-to-Call Button ────────────────────────────────────
const CallButton = ({ number, label = 'Call', variant = 'default' }) => (
  <a
    href={`tel:${number.replace(/\s/g, '')}`}
    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-black uppercase tracking-wider transition-all active:scale-95
      ${variant === 'emergency'
        ? 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20 hover:bg-rose-500 hover:text-white'
        : 'bg-brand/10 text-brand border border-brand/10 hover:bg-brand hover:text-white'
      }`}
  >
    <Phone className="w-3 h-3" />
    {label}
  </a>
);

// ─── Website Button ────────────────────────────────────────
const WebButton = ({ url, label = 'Website' }) => (
  <a
    href={url}
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-black uppercase tracking-wider bg-brand/10 text-brand border border-brand/10 hover:bg-brand hover:text-white transition-all active:scale-95"
  >
    <ExternalLink className="w-3 h-3" />
    {label}
  </a>
);

// ─── Section 1: Embassy ────────────────────────────────────
const EmbassySection = ({ country }) => {
  const data = EMBASSY_DATA[country.id];
  if (!data) return (
    <div className="text-center py-12 text-brand/40 text-sm font-bold">
      No embassy data available for this country.
    </div>
  );

  return (
    <div className="space-y-6">
      {data.offices.map((office, i) => (
        <div key={i} className="bg-brand/5 border border-brand/10 rounded-3xl p-5 sm:p-6 space-y-5 hover:border-brand/25 transition-all">

          {/* Header */}
          <div className="flex items-start gap-4">
            <div className="bg-brand/10 p-3 rounded-2xl shrink-0">
              <Building2 className="w-5 h-5 text-brand" />
            </div>
            <div>
              <h4 className="text-base font-black leading-tight">{office.name}</h4>
              <div className="flex items-center gap-1.5 mt-1">
                <Clock className="w-3 h-3 text-brand/50" />
                <span className="text-[10px] font-bold text-brand/50 uppercase tracking-wider">{office.hours}</span>
              </div>
            </div>
          </div>

          {/* Address */}
          <a
            href={office.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-3 group"
          >
            <MapPin className="w-4 h-4 text-brand/50 mt-0.5 shrink-0 group-hover:text-brand transition-colors" />
            <span className="text-xs font-bold text-brand/60 group-hover:text-brand transition-colors leading-relaxed underline-offset-2 group-hover:underline">
              {office.address}
            </span>
          </a>

          {/* Emergency Helpline — Prominent */}
          <div className="bg-rose-500/8 border border-rose-500/20 rounded-2xl p-4 flex items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-1.5 mb-0.5">
                <Siren className="w-3 h-3 text-rose-500" />
                <p className="text-[9px] font-black text-rose-600 dark:text-rose-400 uppercase tracking-widest">
                  Emergency Helpline
                </p>
              </div>
              <p className="text-xl font-black text-rose-600 dark:text-rose-400 tracking-tight">
                {office.emergency}
              </p>
            </div>
            <a
              href={`tel:${office.emergency.replace(/\s/g, '')}`}
              className="flex items-center gap-2 bg-rose-500 text-white px-4 py-2.5 rounded-xl text-[11px] font-black uppercase tracking-wider hover:bg-rose-600 transition-all active:scale-95 shadow-lg shadow-rose-500/25 shrink-0"
            >
              <Phone className="w-3.5 h-3.5" />
              Call Now
            </a>
          </div>

          {/* Contact Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="flex items-center gap-3 bg-white/40 dark:bg-brand/5 rounded-2xl p-3">
              <Phone className="w-4 h-4 text-brand shrink-0" />
              <div className="min-w-0">
                <p className="text-[9px] font-black text-brand/40 uppercase tracking-widest">Main Line</p>
                <a href={`tel:${office.phone.replace(/\s/g, '')}`} className="text-sm font-black hover:text-brand/70 transition-colors truncate block">
                  {office.phone}
                </a>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-white/40 dark:bg-brand/5 rounded-2xl p-3">
              <Mail className="w-4 h-4 text-brand shrink-0" />
              <div className="min-w-0">
                <p className="text-[9px] font-black text-brand/40 uppercase tracking-widest">Email</p>
                <a href={`mailto:${office.email}`} className="text-sm font-black hover:text-brand/70 transition-colors truncate block">
                  {office.email}
                </a>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-white/40 dark:bg-brand/5 rounded-2xl p-3">
              <Globe className="w-4 h-4 text-brand shrink-0" />
              <div className="min-w-0">
                <p className="text-[9px] font-black text-brand/40 uppercase tracking-widest">Website</p>
                <a href={office.website} target="_blank" rel="noopener noreferrer" className="text-sm font-black hover:text-brand/70 transition-colors truncate block">
                  {office.website.replace('https://', '')}
                </a>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

// ─── Section 2: NRI Services ───────────────────────────────
const NriSection = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
    {NRI_SERVICES.map((svc, i) => {
      const Icon = NRI_ICON_MAP[svc.name] || Globe;
      return (
        <div key={i} className="bg-brand/5 border border-brand/10 rounded-3xl p-5 flex flex-col gap-4 hover:border-brand/25 transition-all">
          <div className="flex items-start gap-3">
            <div className="bg-brand/10 p-2.5 rounded-2xl shrink-0">
              <Icon className="w-5 h-5 text-brand" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap mb-1">
                <h4 className="text-sm font-black leading-tight">{svc.name}</h4>
                <span className="text-[9px] font-black uppercase tracking-wider text-brand bg-brand/10 px-2 py-0.5 rounded-full whitespace-nowrap">
                  {svc.tag}
                </span>
              </div>
              <p className="text-[11px] font-bold text-brand/50 leading-relaxed">{svc.description}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            {svc.phone && <CallButton number={svc.phone} label={svc.phone} />}
            {svc.website && <WebButton url={svc.website} />}
          </div>
        </div>
      );
    })}
  </div>
);

// ─── Section 4: Malayali Community Orgs ──────────────────
const CommunitySection = ({ country }) => {
  const orgs = MALAYALI_ORGS[country.id];
  if (!orgs) return (
    <div className="text-center py-12 text-brand/40 text-sm font-bold">
      No community data for this country yet.
    </div>
  );

  const typeColors = {
    'Muslim Community': 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400',
    'Cultural Association': 'bg-amber-500/10 text-amber-700 dark:text-amber-400',
    'Christian Community': 'bg-blue-500/10 text-blue-700 dark:text-blue-400',
    'Welfare Organisation': 'bg-brand/10 text-brand',
    'Professional Association': 'bg-purple-500/10 text-purple-700 dark:text-purple-400',
    'Cultural / Literary': 'bg-rose-500/10 text-rose-700 dark:text-rose-400',
  };

  return (
    <div className="space-y-4">
      <p className="text-[10px] font-bold text-brand/40 uppercase tracking-widest">
        {orgs.length} organisations listed for {country.name} {country.flag}
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {orgs.map((org, i) => {
          const OrgIcon = TYPE_ICON_MAP[org.type] || Users;
          return (
          <div key={i} className="bg-brand/5 border border-brand/10 rounded-3xl p-5 flex flex-col gap-4 hover:border-brand/25 transition-all">
            <div className="flex items-start gap-3">
              <div className={`p-2.5 rounded-2xl shrink-0 ${TYPE_ICON_BG[org.type] || 'bg-brand/10'}`}>
                <OrgIcon className={`w-5 h-5 ${TYPE_ICON_COLOR[org.type] || 'text-brand'}`} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start gap-2 flex-wrap mb-1">
                  <h4 className="text-sm font-black leading-tight">{org.name}</h4>
                  <span className={`text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full whitespace-nowrap ${typeColors[org.type] || 'bg-brand/10 text-brand'}`}>
                    {org.type}
                  </span>
                </div>
                <p className="text-[11px] font-bold text-brand/50 leading-relaxed">{org.description}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              {org.phone && (
                <a
                  href={`tel:${org.phone.replace(/\s/g, '')}`}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-black uppercase tracking-wider bg-brand/10 text-brand border border-brand/10 hover:bg-brand hover:text-white transition-all active:scale-95"
                >
                  <Phone className="w-3 h-3" />
                  {org.phone}
                </a>
              )}
              {org.website && (
                <a
                  href={org.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-black uppercase tracking-wider bg-brand/10 text-brand border border-brand/10 hover:bg-brand hover:text-white transition-all active:scale-95"
                >
                  <ExternalLink className="w-3 h-3" />
                  Website
                </a>
              )}
            </div>
          </div>
          );
        })}
      </div>
      <div className="flex items-center justify-center gap-2 pt-2">
        <Info className="w-3 h-3 text-brand/30" />
        <p className="text-[9px] font-bold text-brand/30 uppercase tracking-widest">
          Verify contact numbers directly before calling — community contacts change periodically
        </p>
      </div>
    </div>
  );
};

// ─── Section 3: Emergency Numbers ─────────────────────────
const EmergencySection = ({ country }) => {
  const numbers = EMERGENCY_NUMBERS[country.id];
  if (!numbers) return null;

  return (
    <div className="space-y-4">
      {/* Warning Banner */}
      <div className="flex items-start gap-3 bg-rose-500/8 border border-rose-500/20 rounded-2xl p-4">
        <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
        <p className="text-[11px] font-bold text-rose-600 dark:text-rose-400 leading-relaxed">
          In life-threatening emergencies, always call local emergency services first. Do not wait.
        </p>
      </div>

      {/* Numbers Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {numbers.map((item, i) => {
          const isCore = ['Police', 'Ambulance', 'Civil Defence / Fire'].includes(item.service);
          return (
            <div
              key={i}
              className={`rounded-3xl p-5 border flex flex-col gap-4 transition-all
                ${isCore
                  ? 'bg-rose-500/8 border-rose-500/20 hover:border-rose-500/40'
                  : 'bg-brand/5 border-brand/10 hover:border-brand/25'
                }`}
            >
              <div className="flex items-center gap-3">
                <div className={`p-2.5 rounded-2xl shrink-0 ${isCore ? 'bg-rose-500/10' : 'bg-brand/10'}`}>
                  {(() => { const EI = EMERGENCY_ICON_MAP[item.service] || Shield; return <EI className={`w-5 h-5 ${isCore ? 'text-rose-500' : 'text-brand'}`} />; })()}
                </div>
                <div>
                  <p className={`text-[9px] font-black uppercase tracking-widest mb-0.5 ${isCore ? 'text-rose-500' : 'text-brand/50'}`}>
                    {item.service}
                  </p>
                  <p className={`text-3xl font-black tracking-tighter leading-none ${isCore ? 'text-rose-600 dark:text-rose-400' : ''}`}>
                    {item.number}
                  </p>
                </div>
              </div>
              <a
                href={`tel:${item.number}`}
                className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-[11px] font-black uppercase tracking-wider transition-all active:scale-95
                  ${isCore
                    ? 'bg-rose-500 text-white hover:bg-rose-600 shadow-lg shadow-rose-500/25'
                    : 'bg-brand/10 text-brand hover:bg-brand hover:text-white border border-brand/10'
                  }`}
              >
                <Phone className="w-3.5 h-3.5" />
                Call {item.number}
              </a>
            </div>
          );
        })}
      </div>

      {/* Country indicator */}
      <p className="text-center text-[10px] font-bold text-brand/30 uppercase tracking-widest mt-2">
        Numbers shown for {country.name} {country.flag}
      </p>
    </div>
  );
};

// ─── Main Component ────────────────────────────────────────
export default function EmergencyTab({ country }) {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('embassy');

  const tabs = [
    { id: 'embassy', label: t('emergency.tab.embassy'), icon: Building2 },
    { id: 'nri', label: t('emergency.tab.nri'), icon: HeartHandshake },
    { id: 'community', label: t('emergency.tab.orgs'), icon: Users },
    { id: 'emergency', label: t('emergency.tab.local'), icon: Siren },
  ];

  return (
    <div className="glass flex flex-col gap-6 relative overflow-hidden">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="bg-brand p-3 rounded-2xl shadow-lg shadow-brand/20">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-2xl font-black tracking-tight uppercase">{t('emergency.title')}</h3>
            <p className="text-[10px] font-black text-brand/50 uppercase tracking-widest mt-0.5">
              {country.flag} {country.name} · {t('emergency.subtitle')}
            </p>
          </div>
        </div>

        {/* Tab Pills */}
        <div className="flex gap-1.5 sm:gap-2 w-full overflow-hidden">
          {tabs.map(tab => (
            <TabPill
              key={tab.id}
              label={tab.label}
              active={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              icon={tab.icon}
            />
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="w-full h-px bg-brand/10" />

      {/* Content */}
      <div className="animate-fade-in-up">
        {activeTab === 'embassy'   && <EmbassySection   country={country} />}
        {activeTab === 'nri'       && <NriSection />}
        {activeTab === 'community' && <CommunitySection country={country} />}
        {activeTab === 'emergency' && <EmergencySection country={country} />}
      </div>

      {/* Footer */}
      <div className="pt-4 border-t border-brand/10 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p className="text-[9px] font-bold text-brand/30 uppercase tracking-widest">
          Last verified May 2026 · Data sourced from MEA & official embassy websites
        </p>
        <div className="flex items-center gap-1.5">
          <ChevronRight className="w-3 h-3 text-brand/30" />
          <a
            href="https://www.mea.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[9px] font-black text-brand/40 uppercase tracking-widest hover:text-brand transition-colors"
          >
            mea.gov.in
          </a>
        </div>
      </div>
    </div>
  );
}
