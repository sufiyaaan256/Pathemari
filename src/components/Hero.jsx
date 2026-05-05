import LocationPicker from './LocationPicker';

export default function Hero({ setLocation }) {
  return (
    <div className="mb-12 sm:mb-20">
      <div className="mb-8 sm:mb-12">
        <h2 className="text-[clamp(1.5rem,8.5vw,6rem)] font-black mb-4 leading-[1.1] tracking-tight animate-fade-in-up delay-200">
          <span className="whitespace-nowrap tracking-tighter inline-block">Swagatham,</span> <br className="sm:hidden" /> <span className="text-brand">Pravasi!</span>
        </h2>
        <p className="opacity-low font-bold text-[clamp(0.875rem,3.5vw,1.875rem)] tracking-tight max-w-4xl leading-relaxed animate-fade-in-up delay-300">
          Your essential daily pulse, bridging the distance from <span className="text-brand underline decoration-brand/20 underline-offset-8">global horizons</span> to the heart of <span className="text-brand underline decoration-brand/20 underline-offset-8">God's Own Country.</span>
        </p>
      </div>
      <div className="relative z-[400] animate-fade-in-up delay-400">
        <LocationPicker onLocationChange={setLocation} />
      </div>
    </div>
  );
}
