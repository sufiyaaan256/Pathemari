import { useState, useEffect, useCallback } from 'react';
import { TrendingUp, ArrowRightLeft, RefreshCw, Loader2, CheckCircle2 } from 'lucide-react';

export default function RateCard({ country }) {
  const [amount, setAmount] = useState(1);
  const [rate, setRate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [isReverse, setIsReverse] = useState(false);

  const fetchRate = useCallback(async () => {
    setLoading(true);
    try {
      // Coinbase API — closest match to Google's mid-market rate
      const response = await fetch(`https://api.coinbase.com/v2/exchange-rates?currency=${country.currency}`);
      const data = await response.json();

      const r = parseFloat(data?.data?.rates?.INR);
      if (isNaN(r) || r <= 0) throw new Error('Invalid rate');

      setRate(r);

      // Show local time of the selected country
      setLastUpdated(new Date().toLocaleTimeString('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
        timeZone: country.timezone,
      }));
    } catch (error) {
      console.error('Rate fetch failed:', error);
      const fallbacks = {
        'AED': 25.78, 'SAR': 25.04, 'QAR': 25.81,
        'KWD': 305.80, 'OMR': 244.74, 'BHD': 249.32
      };
      setRate(fallbacks[country.currency] || 22.45);
    } finally {
      setLoading(false);
    }
  }, [country.currency, country.timezone]);

  useEffect(() => {
    fetchRate();
  }, [fetchRate]);

  // Gulf → INR: 2 decimals | INR → Gulf: 3 decimals
  const decimals = isReverse ? 3 : 2;
  const convertedValue = rate
    ? (isReverse ? (amount / rate) : (amount * rate)).toLocaleString('en-IN', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })
    : '—';

  // Country's timezone abbreviation (e.g. "GST", "AST")
  const tzLabel = new Intl.DateTimeFormat('en', {
    timeZoneName: 'short',
    timeZone: country.timezone,
  }).formatToParts(new Date()).find(p => p.type === 'timeZoneName')?.value ?? '';

  return (
    <div className="glass h-full">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="bg-brand/10 p-2.5 rounded-2xl">
            <TrendingUp className="w-6 h-6 text-brand" />
          </div>
          <div>
            <h3 className="text-xl font-black leading-tight">Market Rate</h3>
            <div className="flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 text-brand" />
              <p className="text-muted">Real-time</p>
            </div>
          </div>
        </div>
        <button
          onClick={fetchRate}
          className="p-2 hover:bg-brand/5 rounded-full transition-colors text-brand"
        >
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <RefreshCw className="w-5 h-5" />}
        </button>
      </div>

      <div className="flex-1 flex flex-col gap-6">
        <div className="p-6 bg-brand/5 rounded-3xl border border-brand/5">
          <div className="text-muted mb-2">1 {country.currencyName} equals</div>
          <div className="flex items-baseline gap-2">
            <span className="text-5xl font-black tracking-tighter">
              {rate ? rate.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '...'}
            </span>
            <span className="text-xl font-bold opacity-40">INR</span>
          </div>
          <p className="text-[10px] font-medium opacity-40 mt-4 italic">
            {lastUpdated ? `${lastUpdated} ${tzLabel} · Mid-market rate` : 'Fetching...'}
          </p>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between mb-2 block ml-1">
            <label className="text-muted">Converter</label>
            <button
              onClick={() => setIsReverse(!isReverse)}
              className="text-[10px] font-black uppercase tracking-widest text-brand bg-brand/10 px-2 py-1 rounded-md hover:bg-brand hover:text-white transition-all"
            >
              Flip Direction
            </button>
          </div>

          <div className="space-y-2">
            <div className="relative">
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="input-field !text-xl"
                placeholder="0.00"
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2 bg-brand/10 px-3 py-1.5 rounded-xl border border-brand/10">
                <span className="text-lg">{isReverse ? '🇮🇳' : country.flag}</span>
                <span className="font-black text-brand text-sm">{isReverse ? 'INR' : country.currency}</span>
              </div>
            </div>

            <div className="flex justify-center -my-2 relative z-10">
              <button
                onClick={() => setIsReverse(!isReverse)}
                className="bg-white dark:bg-emerald-900 border border-brand/10 p-2 rounded-full shadow-md text-brand hover:bg-brand hover:text-white transition-all active:scale-90"
              >
                <ArrowRightLeft className="w-4 h-4 rotate-90" />
              </button>
            </div>

            <div className="w-full bg-brand/5 border border-brand/20 rounded-2xl px-5 py-4 flex items-center justify-between">
              <span className="text-2xl font-black tracking-tight">
                {convertedValue}
              </span>
              <div className="flex items-center gap-2 bg-white dark:bg-brand/10 px-3 py-1.5 rounded-xl border border-brand/10">
                <span className="text-lg">{isReverse ? country.flag : '🇮🇳'}</span>
                <span className="font-black text-brand text-sm">{isReverse ? country.currency : 'INR'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
