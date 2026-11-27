import React from 'react';

interface BrandLogoProps {
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ className = 'w-10 h-10' }) => {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="LedgerCraft US Logo"
    >
      <defs>
        <linearGradient id="lc-bg" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#312E81" />
          <stop offset="50%" stopColor="#4338CA" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
        <linearGradient id="lc-gold" x1="10" y1="12" x2="38" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="100%" stopColor="#818CF8" />
        </linearGradient>
      </defs>

      {/* Outer Shield / Ledger Frame */}
      <rect x="2" y="2" width="44" height="44" rx="12" fill="url(#lc-bg)" stroke="#6366F1" strokeWidth="1.5" strokeOpacity="0.6" />

      {/* Precision Balance Beam (Debits = Credits) */}
      <path
        d="M12 16H36"
        stroke="url(#lc-gold)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Fulcrum Pillar */}
      <path
        d="M24 11V35"
        stroke="#E0E7FF"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Base Pedestal */}
      <path
        d="M16 35H32"
        stroke="#818CF8"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Left Column: Debit Ledger Bar */}
      <rect x="11" y="20" width="7" height="10" rx="2" fill="#818CF8" fillOpacity="0.25" stroke="#818CF8" strokeWidth="1.5" />
      <path d="M13 23.5H16" stroke="#C7D2FE" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M13 26.5H16" stroke="#C7D2FE" strokeWidth="1.5" strokeLinecap="round" />

      {/* Right Column: Credit Ledger Bar */}
      <rect x="30" y="20" width="7" height="10" rx="2" fill="#34D399" fillOpacity="0.2" stroke="#34D399" strokeWidth="1.5" />
      <path d="M32 23.5H35" stroke="#A7F3D0" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M32 26.5H35" stroke="#A7F3D0" strokeWidth="1.5" strokeLinecap="round" />

      {/* Center Fulcrum Node */}
      <circle cx="24" cy="16" r="3" fill="#34D399" stroke="#0F172A" strokeWidth="1.5" />
    </svg>
  );
};
