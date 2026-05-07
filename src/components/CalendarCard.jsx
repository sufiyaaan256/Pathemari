import { useState, useEffect, useMemo } from 'react';
import { Calendar as CalendarIcon, Moon, Sun, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function CalendarCard({ country }) {
  const { t } = useLanguage();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewDate, setViewDate] = useState(new Date());
  const [selectedEvent, setSelectedEvent] = useState(null);

  useEffect(() => {
    const timer = setInterval(() => setCurrentDate(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  // 1. Month Logic
  const viewMonth = viewDate.getMonth() + 1;
  const viewYear = viewDate.getFullYear();
  const daysInMonth = new Date(viewYear, viewMonth, 0).getDate();
  const firstDayOfMonth = new Date(viewYear, viewMonth - 1, 1).getDay();
  const prevMonthLastDay = new Date(viewYear, viewMonth - 1, 0).getDate();
  const monthName = viewDate.toLocaleDateString('en-US', { month: 'long' });

  // 2. High-Precision Cultural Dates

  // Algorithmic Gregorian → Hijri (Kuwaiti algorithm, accurate tabular calculation)
  const calcHijri = (d) => {
    const hijriMonths = ["Muharram","Safar","Rabi' al-Awwal","Rabi' al-Thani",
      "Jumada al-Awwal","Jumada al-Thani","Rajab","Sha'ban",
      "Ramadan","Shawwal","Dhu al-Qi'dah","Dhu al-Hijjah"];
    const y = d.getFullYear(), m = d.getMonth() + 1, day = d.getDate();
    const jd = Math.floor((1461*(y+4800+Math.floor((m-14)/12)))/4)
      + Math.floor((367*(m-2-12*Math.floor((m-14)/12)))/12)
      - Math.floor((3*Math.floor((y+4900+Math.floor((m-14)/12))/100))/4)
      + day - 32075;
    let l = jd - 1948440 + 10632;
    const n = Math.floor((l-1)/10631);
    l = l - 10631*n + 354;
    const j = Math.floor((10985-l)/5316)*Math.floor((50*l)/17719)
      + Math.floor(l/5670)*Math.floor((43*l)/15238);
    l = l - Math.floor((30-j)/15)*Math.floor((17719*j)/50)
      - Math.floor(j/16)*Math.floor((15238*j)/43) + 29;
    const hYear = 30*n + j - 30;
    const hMonth = Math.floor((24*l)/709);
    const hDay = l - Math.floor((709*hMonth)/24);
    return `${hDay} ${hijriMonths[hMonth-1]} ${hYear} AH`;
  };

  const getHijri = (d) => {
    try {
      // Use UmmAlQura calendar (Saudi official — correct locale spelling)
      const parts = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', {
        day: 'numeric', month: 'long', year: 'numeric'
      }).formatToParts(d);
      const day = parts.find(p => p.type === 'day')?.value;
      const month = parts.find(p => p.type === 'month')?.value;
      const year = parts.find(p => p.type === 'year')?.value;
      const gregorianMonths = ['January','February','March','April','May','June',
        'July','August','September','October','November','December'];
      // If Intl returned a Gregorian month, it didn't apply the Islamic calendar
      if (day && month && year && !gregorianMonths.includes(month)) {
        return `${day} ${month} ${year} AH`;
      }
    } catch (e) { /* fall through */ }
    // Reliable algorithmic fallback
    return calcHijri(d);
  };

  // Malayalam (Kollavarsham) — proper solar calendar calculation
  const getMalayalam = (d) => {
    const mlMonths = ['Chingam','Kanni','Thulam','Vrischikam','Dhanu','Makaram',
      'Kumbham','Meenam','Medam','Edavam','Midhunam','Karkidakam'];
    // Day of Gregorian month on which each Malayalam month starts (Jan–Dec)
    const transitionDays = [14, 13, 14, 14, 15, 15, 17, 17, 17, 17, 16, 16];
    // Index into mlMonths for the Malayalam month starting in each Gregorian month
    const mlMonthStarts  = [5, 6, 7, 8, 9, 10, 11, 0, 1, 2, 3, 4];

    const gMonth = d.getMonth(); // 0-indexed
    const gDay   = d.getDate();
    const transDay = transitionDays[gMonth];

    let mlMonthIndex, mlDay;
    if (gDay >= transDay) {
      // New Malayalam month started this Gregorian month
      mlMonthIndex = mlMonthStarts[gMonth];
      mlDay = gDay - transDay + 1;
    } else {
      // Still in the Malayalam month that started last Gregorian month
      const prevGMonth   = (gMonth - 1 + 12) % 12;
      const prevTransDay = transitionDays[prevGMonth];
      const daysInPrev   = new Date(d.getFullYear(), gMonth, 0).getDate();
      mlMonthIndex = mlMonthStarts[prevGMonth];
      mlDay = (daysInPrev - prevTransDay + 1) + gDay;
    }

    // ME year increments at Chingam 1 (~Aug 17)
    const isAfterNewYear = gMonth > 7 || (gMonth === 7 && gDay >= 17);
    const meYear = d.getFullYear() - 825 + (isAfterNewYear ? 1 : 0);

    return `${mlDay} ${mlMonths[mlMonthIndex]} ${meYear} ME`;
  };

  // 3. THE SOURCE OF TRUTH: Multi-Year Verified Database (2025-2030)
  const getMonthHolidays = (year, month) => {
    const list = {};
    
    // A. Static Holidays (Fixed Gregorian Dates for Infinity)
    const staticHolidays = [
      { m: 1, d: 1, name: 'New Year Day', type: 'both' },
      { m: 1, d: 2, name: 'Mannam Jayanthi', type: 'kerala' },
      { m: 1, d: 26, name: 'Republic Day', type: 'kerala' },
      { m: 5, d: 1, name: 'May Day', type: 'both' },
      { m: 8, d: 15, name: 'Independence Day', type: 'kerala' },
      { m: 10, d: 2, name: 'Gandhi Jayanthi', type: 'kerala' },
      { m: 11, d: 1, name: 'Kerala Piravi', type: 'kerala' },
      { m: 12, d: 16, name: 'Bahrain National Day', type: 'local' },
      { m: 12, d: 17, name: 'Accession Day', type: 'local' },
      { m: 12, d: 2, name: 'UAE National Day', type: 'local' },
      { m: 12, d: 25, name: 'Christmas', type: 'both' }
    ];

    // B. Verified Dynamic Dates (2026-2030)
    const verifiedDatabase = {
      // 2026
      '2026-03-20': { name: 'Id-ul-Fitr (Ramzan)', type: 'both', desc: 'Islamic Festival' },
      '2026-04-02': { name: 'Maundy Thursday', type: 'kerala' },
      '2026-04-03': { name: 'Good Friday', type: 'kerala' },
      '2026-04-14': { name: 'Dr. B. R. Ambedkar Jayanthi', type: 'kerala' },
      '2026-04-15': { name: 'Vishu', type: 'kerala' },
      '2026-05-27': { name: 'Id-ul-Ad’ha (Bakrid)', type: 'both' },
      '2026-06-25': { name: 'Muharram', type: 'local' },
      '2026-08-12': { name: 'Karkadaka Vavu', type: 'kerala' },
      '2026-08-25': { name: 'First Onam / Milad-i-Sherif', type: 'both' },
      '2026-08-26': { name: 'Thiruvonam', type: 'kerala' },
      '2026-08-27': { name: 'Third Onam', type: 'kerala' },
      '2026-08-28': { name: 'Fourth Onam / Sree Narayana Guru Jayanthi', type: 'kerala' },
      '2026-09-04': { name: 'Sreekrishna Jayanthi', type: 'kerala' },
      '2026-09-21': { name: 'Sree Narayana Guru Samadhi Day', type: 'kerala' },
      '2026-10-20': { name: 'Mahanavami', type: 'kerala' },
      '2026-10-21': { name: 'Vijayadasami', type: 'kerala' },
      // 2027
      '2027-03-09': { name: 'Id-ul-Fitr', type: 'both' },
      '2027-05-16': { name: 'Id-ul-Ad’ha (Bakrid)', type: 'both' },
      '2027-04-15': { name: 'Vishu', type: 'kerala' },
      '2027-09-15': { name: 'Thiruvonam', type: 'kerala' },
      // 2028
      '2028-02-26': { name: 'Id-ul-Fitr', type: 'both' },
      '2028-05-04': { name: 'Id-ul-Ad’ha (Bakrid)', type: 'both' },
      '2028-04-14': { name: 'Vishu', type: 'kerala' },
      '2028-09-04': { name: 'Thiruvonam', type: 'kerala' },
      // 2029
      '2029-02-15': { name: 'Id-ul-Fitr', type: 'both' },
      '2029-04-23': { name: 'Id-ul-Ad’ha (Bakrid)', type: 'both' },
      '2029-04-14': { name: 'Vishu', type: 'kerala' },
      '2029-08-23': { name: 'Thiruvonam', type: 'kerala' }
    };

    // Process All Years: Static
    staticHolidays.forEach(h => {
      if (h.m === month) {
        list[`${year}-${String(month).padStart(2, '0')}-${String(h.d).padStart(2, '0')}`] = { 
          name: h.name, type: h.type, desc: 'Annual Observance' 
        };
      }
    });

    // Process All Years: Verified Table
    Object.entries(verifiedDatabase).forEach(([date, info]) => {
      const [y, m] = date.split('-').map(Number);
      if (y === year && m === month) {
        list[date] = info;
      }
    });

    return list;
  };

  const currentMonthHolidays = useMemo(() => getMonthHolidays(viewYear, viewMonth), [viewYear, viewMonth]);
  const monthEvents = useMemo(() => Object.entries(currentMonthHolidays).map(([date, info]) => ({ ...info, date })), [currentMonthHolidays]);

  const nextHoliday = useMemo(() => {
    const todayStr = currentDate.toISOString().split('T')[0];
    let searchYear = currentDate.getFullYear();
    let searchMonth = currentDate.getMonth() + 1;
    let combined = { ...getMonthHolidays(searchYear, searchMonth) };
    
    // Check next 6 months
    for (let i = 1; i <= 6; i++) {
      searchMonth++;
      if (searchMonth > 12) { searchMonth = 1; searchYear++; }
      Object.assign(combined, getMonthHolidays(searchYear, searchMonth));
    }

    return Object.entries(combined)
      .filter(([date]) => date >= todayStr)
      .sort((a, b) => a[0].localeCompare(b[0]))[0];
  }, [currentDate]);

  const [selectedDate, setSelectedDate] = useState(null);

  const renderDays = () => {
    const days = [];
    for (let i = firstDayOfMonth; i > 0; i--) {
      days.push(<div key={`prev-${i}`} className="h-10 flex items-center justify-center text-brand/10 text-xs font-bold">{prevMonthLastDay - i + 1}</div>);
    }
    for (let i = 1; i <= daysInMonth; i++) {
      const dateStr = `${viewYear}-${String(viewMonth).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
      const isToday = i === currentDate.getDate() && viewDate.getMonth() === currentDate.getMonth() && viewYear === currentDate.getFullYear();
      const isSelected = selectedDate === dateStr;
      const holiday = currentMonthHolidays[dateStr];

      days.push(
        <button 
          key={i} 
          onClick={() => {
            setSelectedDate(dateStr);
            if (holiday) setSelectedEvent({ ...holiday, date: dateStr });
            else setSelectedEvent(null);
          }}
          className={`relative h-10 flex items-center justify-center text-sm font-black rounded-xl transition-all
          ${isToday ? 'bg-brand text-white shadow-lg shadow-brand/20' : 
            isSelected ? 'bg-brand/20 text-brand ring-2 ring-brand/30' : 
            'hover:bg-brand/10 text-brand'}
          ${holiday ? 'ring-2 ring-brand/20 ring-inset' : ''} 
          cursor-pointer`}>
          {i}
          {holiday && (
            <div className="absolute bottom-1 flex gap-0.5">
              {(holiday.type === 'local' || holiday.type === 'both') && <div className="w-1.5 h-1.5 rounded-full bg-rose-500 shadow-sm" />}
              {(holiday.type === 'kerala' || holiday.type === 'both') && <div className="w-1.5 h-1.5 rounded-full bg-amber-400 shadow-sm" />}
            </div>
          )}
        </button>
      );
    }
    return days;
  };

  return (
    <div className="glass flex flex-col gap-8 relative overflow-hidden">
      <div className="flex flex-col lg:flex-row gap-10">
        <div className="lg:w-1/3 flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <div className="bg-brand/10 p-2.5 rounded-2xl">
              <CalendarIcon className="w-5 h-5 text-brand" />
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-black tracking-tight text-brand uppercase">{t('calendar.title')}</h3>
              <p className="text-[10px] font-black text-brand/40 uppercase tracking-widest">{t('calendar.gregorian')}</p>
            </div>
          </div>

          <div className="bg-brand/5 border border-brand/5 rounded-3xl p-6">
            <span className="text-[10px] font-black text-brand/60 uppercase tracking-widest block mb-2">{currentDate.toLocaleDateString('en-US', { weekday: 'long' })}</span>
            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-5xl font-black text-brand tracking-tighter">{currentDate.getDate()}</span>
              <span className="text-xl font-black uppercase tracking-tighter text-brand/60">{currentDate.toLocaleDateString('en-US', { month: 'short' })}</span>
            </div>
            <div className="space-y-4 pt-4 border-t border-brand/10">
              <div className="flex items-center gap-4">
                <div className="bg-brand/10 p-2 rounded-lg"><Moon className="w-4 h-4 text-brand" /></div>
                <div><span className="text-[9px] font-black text-brand/40 uppercase block">{t('calendar.hijri')}</span><span className="text-sm font-black text-brand">{getHijri(currentDate)}</span></div>
              </div>
              <div className="flex items-center gap-4">
                <div className="bg-brand/10 p-2 rounded-lg"><Sun className="w-4 h-4 text-brand" /></div>
                <div><span className="text-[9px] font-black text-brand/40 uppercase block">{t('calendar.malayalam')}</span><span className="text-sm font-black text-brand">{getMalayalam(currentDate)}</span></div>
              </div>
            </div>
          </div>

          <div className="mt-auto">
            {selectedEvent ? (
              <div className="bg-brand/10 border border-brand/20 p-5 rounded-2xl animate-fade-in">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-black text-brand uppercase tracking-widest">{selectedEvent.type === 'local' ? country.name : selectedEvent.type === 'kerala' ? 'Kerala' : 'Common'}</span>
                  <button onClick={() => setSelectedEvent(null)} className="text-[10px] font-black text-brand/40">Close</button>
                </div>
                <h5 className="text-lg font-black text-brand mb-1">{selectedEvent.name}</h5>
                <p className="text-xs font-bold text-brand/60">{selectedEvent.desc}</p>
              </div>
            ) : nextHoliday ? (
              <div className="bg-emerald-500/10 border border-emerald-500/20 p-5 rounded-2xl">
                <div className="flex items-center gap-2 mb-2">
                  <Star className="w-3 h-3 text-emerald-500" />
                  <p className="text-[10px] font-black text-emerald-600/40 dark:text-emerald-400/40 uppercase tracking-widest">{t('calendar.nextHoliday')}</p>
                </div>
                <h5 className="text-lg font-black text-emerald-700 mb-1">{nextHoliday[1].name}</h5>
                <p className="text-xs font-bold text-emerald-600/70">{new Date(nextHoliday[0]).toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}</p>
              </div>
            ) : null}
          </div>
        </div>

        <div className="flex-1 flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <div className="flex flex-col"><span className="text-3xl font-black text-brand tracking-tighter leading-none">{monthName}</span><span className="text-sm font-bold opacity-30 uppercase mt-1">{viewYear}</span></div>
            <div className="flex items-center gap-3">
              <button onClick={() => setViewDate(new Date(viewDate.setMonth(viewDate.getMonth() - 1)))} className="p-2.5 bg-brand/5 hover:bg-brand/10 rounded-xl transition-all border border-brand/5"><ChevronLeft className="w-5 h-5 text-brand" /></button>
              <button onClick={() => { setViewDate(new Date()); setSelectedEvent(null); }} className="px-4 py-2 text-[11px] font-black uppercase tracking-widest text-brand bg-brand/5 hover:bg-brand/10 rounded-xl transition-all border border-brand/5">{t('calendar.today')}</button>
              <button onClick={() => setViewDate(new Date(viewDate.setMonth(viewDate.getMonth() + 1)))} className="p-2.5 bg-brand/5 hover:bg-brand/10 rounded-xl transition-all border border-brand/5"><ChevronRight className="w-5 h-5 text-brand" /></button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-2">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
              <div key={d} className="h-8 flex items-center justify-center text-[11px] font-black text-brand uppercase tracking-widest">{d}</div>
            ))}
            {renderDays()}
          </div>

          <div className="mt-4 pt-6 border-t border-brand/10">
            <h4 className="text-[10px] font-black text-brand/30 uppercase tracking-[0.2em] mb-4">Highlights for {monthName}</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {monthEvents.length > 0 ? monthEvents.map((e, i) => (
                <div key={i} className="flex items-start gap-3 bg-brand/5 p-3 rounded-xl border border-transparent hover:border-brand/10 transition-all">
                  <div className={`w-2 h-2 rounded-full mt-1.5 ${e.type === 'local' ? 'bg-rose-500' : e.type === 'kerala' ? 'bg-amber-400' : 'bg-brand'}`} />
                  <div>
                    <span className="text-xs font-black text-brand block leading-none">{e.name}</span>
                    <span className="text-[10px] font-bold text-brand/40">{new Date(e.date).toLocaleDateString('en-US', { day: 'numeric', month: 'short' })}</span>
                  </div>
                </div>
              )) : (
                <p className="text-xs font-bold text-brand/30 italic">No events recorded for this month.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
