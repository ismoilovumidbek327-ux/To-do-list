import React from 'react';

export type OrbState = 'idle' | 'connecting' | 'listening' | 'speaking' | 'muted';

interface MentorOrbProps {
  state?: OrbState;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  onClick?: () => void;
  ariaLabel?: string;
}

const SIZE_MAP = {
  sm: 'w-14 h-14',
  md: 'w-28 h-28',
  lg: 'w-44 h-44',
  xl: 'w-56 h-56 md:w-64 md:h-64',
};

export const MentorOrb: React.FC<MentorOrbProps> = ({
  state = 'idle',
  size = 'lg',
  onClick,
  ariaLabel = 'Activate AI Mentor',
}) => {
  const isListening = state === 'listening';
  const isSpeaking = state === 'speaking';
  const isConnecting = state === 'connecting';

  const glowColor = isListening
    ? 'shadow-[0_0_70px_rgba(96,165,250,0.45)]'
    : isSpeaking
      ? 'shadow-[0_0_85px_rgba(212,175,55,0.55)]'
      : isConnecting
        ? 'shadow-[0_0_60px_rgba(139,92,246,0.45)]'
        : 'shadow-[0_0_50px_rgba(212,175,55,0.22)]';

  const ringBorder = isListening
    ? 'border-blue-400/50'
    : isSpeaking
      ? 'border-[#D4AF37]/70'
      : isConnecting
        ? 'border-violet-400/50'
        : 'border-[#D4AF37]/30';

  const inner = (
    <div
      className={`relative ${SIZE_MAP[size]} flex items-center justify-center rounded-full transition-all duration-300 select-none ${glowColor}`}
    >
      {/* Outer reactive wave ring */}
      {(isListening || isSpeaking || isConnecting) && (
        <span
          aria-hidden="true"
          className={`absolute inset-[-10px] rounded-full border ${ringBorder} animate-orb-wave`}
        />
      )}

      {/* Subtle brass orbital ring */}
      <span
        aria-hidden="true"
        className={`absolute inset-[-4px] rounded-full border border-dashed ${ringBorder} animate-orb-spin opacity-60`}
      />

      {/* Core sculptural orb image */}
      <div
        className={`relative w-full h-full rounded-full overflow-hidden border border-[#D4AF37]/35 bg-[#070A12] ${
          isSpeaking || isListening ? 'animate-orb-breathe' : ''
        }`}
      >
        <img
          src="/src/assets/images/mentor_orb_core_1798543344179.jpg"
          alt="LEGACY AI Mentor Orb"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover scale-115 mix-blend-lighten"
        />
        <div
          aria-hidden="true"
          className={`absolute inset-0 rounded-full transition-opacity duration-300 ${
            isListening
              ? 'bg-gradient-to-tr from-blue-600/30 via-transparent to-cyan-300/20 opacity-100'
              : isSpeaking
                ? 'bg-gradient-to-tr from-[#D4AF37]/35 via-transparent to-amber-200/20 opacity-100'
                : isConnecting
                  ? 'bg-gradient-to-tr from-violet-600/35 via-transparent to-blue-400/20 opacity-100'
                  : 'bg-gradient-to-tr from-indigo-950/30 via-transparent to-[#D4AF37]/15 opacity-90'
          }`}
        />
      </div>
    </div>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={ariaLabel}
        className="group relative focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded-full cursor-pointer transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
      >
        {inner}
      </button>
    );
  }

  return inner;
};
