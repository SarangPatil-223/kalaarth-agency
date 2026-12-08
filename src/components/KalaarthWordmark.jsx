/**
 * Faithful vector linocut recreation of the uploaded ~ कलार्थ wordmark
 * with the signature brown circle behind "र्थ" and cream stroke halo.
 */
export default function KalaarthWordmark({
  size = 'lg',
  showSubline = true,
  className = '',
  light = false,
}) {
  const isLg = size === 'lg';
  const isSm = size === 'sm';

  return (
    <div className={`inline-flex flex-col items-start select-none ${className}`}>
      <div className="relative inline-flex items-center">
        {/* Brown circle behind the right side of कलार्थ matching logo */}
        <span
          aria-hidden="true"
          className={`absolute rounded-full ${
            isSm
              ? 'w-8 h-8 -right-1.5 -top-0.5'
              : isLg
              ? 'w-16 h-16 sm:w-20 sm:h-20 -right-3 -top-2'
              : 'w-12 h-12 -right-2 -top-1'
          }`}
          style={{ backgroundColor: light ? '#6B4A45' : '#56413C' }}
        />
        <span
          className={`font-devanagari relative z-10 font-bold leading-none tracking-tight ${
            isSm
              ? 'text-2xl'
              : isLg
              ? 'text-5xl sm:text-6xl md:text-7xl'
              : 'text-3xl sm:text-4xl'
          }`}
          style={{
            color: light ? '#F0928F' : '#B07A7A',
            textShadow: light
              ? '1.5px 1.5px 0 #2A2A2A, -1px -1px 0 #2A2A2A'
              : '2px 2px 0 #F4EDE0, -1px -1px 0 #F4EDE0',
          }}
        >
          <span className="opacity-90 mr-1">~</span>कलार्थ
        </span>
      </div>

      {showSubline && (
        <span
          className={`font-display tracking-[0.18em] uppercase mt-1 ${
            isSm ? 'text-[10px]' : 'text-xs sm:text-sm'
          }`}
          style={{ color: light ? '#D9CFBB' : '#6B4A45' }}
        >
          SEEING THE UNSEEN <span className="mx-1 opacity-60">|</span> TELLING THE UNTOLD
        </span>
      )}
    </div>
  );
}
