interface LogoProps {
  variant?: 'light' | 'dark';
}

// Christmas logo is shown until the end of 2 Jan 2027 (Nairobi time, UTC+3).
const CHRISTMAS_LOGO_ENDS = new Date('2027-01-03T00:00:00+03:00').getTime();

const isChristmasSeason = () => Date.now() < CHRISTMAS_LOGO_ENDS;

export default function Logo({ variant = 'light' }: LogoProps) {
  const christmas = isChristmasSeason();

  return (
    <div className="flex flex-col items-center">
      {christmas ? (
        <img
          src="/bunifu-christmas-logo.webp"
          alt="Bunifu Youths Kenya Christmas logo"
          width={837}
          height={330}
          className="h-12 sm:h-14 w-auto object-contain"
        />
      ) : (
        <img
          src="/final.webp"
          alt="Bunifu Youths Kenya logo"
          width={886}
          height={283}
          className="h-10 sm:h-12 w-auto object-contain"
        />
      )}
      <span className={`font-bold text-xs sm:text-sm -mt-0.5 ${
        variant === 'light' ? 'text-white' : 'text-brand-dark'
      }`}>
        Youths Kenya
      </span>
    </div>
  );
}
