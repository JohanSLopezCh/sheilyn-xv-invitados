export function Ornamento({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 60" className={className} aria-hidden="true" fill="none">
      <defs>
        <linearGradient id="oro-orn" x1="0" x2="1">
          <stop offset="0" stopColor="oklch(60% 0.1 70)" />
          <stop offset="0.35" stopColor="oklch(88% 0.1 90)" />
          <stop offset="0.6" stopColor="oklch(70% 0.12 75)" />
          <stop offset="1" stopColor="oklch(60% 0.1 70)" />
        </linearGradient>
      </defs>
      <g stroke="url(#oro-orn)" strokeWidth="1.3" strokeLinecap="round">
        <path d="M10 32 C 40 32, 60 22, 88 30" />
        <path d="M230 32 C 200 32, 180 22, 152 30" />
        <path d="M40 31 c 4 -9 12 -10 16 -6 c -6 1 -11 3 -16 6z" fill="url(#oro-orn)" fillOpacity="0.35" />
        <path d="M60 27 c 3 8 11 10 15 6 c -6 -1 -10 -3 -15 -6z" fill="url(#oro-orn)" fillOpacity="0.35" />
        <path d="M200 31 c -4 -9 -12 -10 -16 -6 c 6 1 11 3 16 6z" fill="url(#oro-orn)" fillOpacity="0.35" />
        <path d="M180 27 c -3 8 -11 10 -15 6 c 6 -1 10 -3 15 -6z" fill="url(#oro-orn)" fillOpacity="0.35" />
        <circle cx="94" cy="30" r="2" fill="url(#oro-orn)" />
        <circle cx="146" cy="30" r="2" fill="url(#oro-orn)" />
        {/* mariposa */}
        <path d="M120 18 v24" />
        <path d="M120 24 C 108 8, 96 14, 102 26 C 106 32, 114 30, 120 26z" fill="url(#oro-orn)" fillOpacity="0.45" />
        <path d="M120 24 C 132 8, 144 14, 138 26 C 134 32, 126 30, 120 26z" fill="url(#oro-orn)" fillOpacity="0.45" />
        <path d="M120 28 C 110 32, 106 42, 114 44 C 118 44, 120 38, 120 32z" fill="url(#oro-orn)" fillOpacity="0.3" />
        <path d="M120 28 C 130 32, 134 42, 126 44 C 122 44, 120 38, 120 32z" fill="url(#oro-orn)" fillOpacity="0.3" />
        <path d="M120 18 c -2 -5 -5 -7 -8 -8 M120 18 c 2 -5 5 -7 8 -8" />
      </g>
    </svg>
  );
}

export function Encabezado({ titulo }: { titulo: string }) {
  return (
    <header className="text-center">
      <Ornamento className="mx-auto w-48 sm:w-60" />
      <p className="mt-3 text-[0.65rem] font-semibold tracking-[0.2em] text-gold-deep uppercase min-[400px]:text-xs min-[400px]:tracking-[0.35em] sm:text-sm">
        {titulo}
      </p>
      <p className="mt-4 font-serif text-lg tracking-[0.4em] text-foreground uppercase sm:text-xl">
        Mis XV años
      </p>
      <h1 className="texto-oro font-script py-2 text-5xl leading-tight min-[400px]:text-6xl sm:text-8xl">Sheilyn Sofía</h1>
      <p className="text-base text-foreground sm:text-lg">
        <span className="whitespace-nowrap">Miércoles 23 de diciembre de 2026</span>{" "}
        <span className="whitespace-nowrap">· 8:30 p. m.</span>
      </p>
      <p className="text-base text-muted-foreground sm:text-lg">Cll 13b #63-14 · Gloria 2</p>
      <Ornamento className="mx-auto mt-4 w-32 rotate-180 opacity-80" />
    </header>
  );
}
