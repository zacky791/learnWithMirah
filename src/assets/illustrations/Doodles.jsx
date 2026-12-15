/* Decorative SVG doodles matching the reference design */

export function YellowUnderline({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 220 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M4 10C40 4 80 14 110 8C140 2 180 12 216 6"
        stroke="#FFC94D"
        strokeWidth="6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CrownDoodle({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M8 36L14 14L28 28L36 8L48 28L56 14L60 36H8Z"
        fill="#FFC94D"
        stroke="#17243F"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <circle cx="14" cy="12" r="3" fill="#FFC94D" stroke="#17243F" strokeWidth="2" />
      <circle cx="36" cy="6" r="3.5" fill="#FFC94D" stroke="#17243F" strokeWidth="2" />
      <circle cx="56" cy="12" r="3" fill="#FFC94D" stroke="#17243F" strokeWidth="2" />
    </svg>
  );
}

export function StarDoodle({ className = '', color = '#FFC94D' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M16 2L18.5 12.5L29 15L18.5 17.5L16 28L13.5 17.5L3 15L13.5 12.5L16 2Z"
        fill={color}
        stroke="#17243F"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SquiggleLines({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 50"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M8 8C18 6 28 14 32 10" stroke="#5B8DEF" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M6 22C16 20 26 28 30 24" stroke="#5B8DEF" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M4 36C14 34 24 42 28 38" stroke="#5B8DEF" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function SmileyDoodle({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="20" cy="20" r="16" fill="#FFC94D" stroke="#17243F" strokeWidth="2" />
      <circle cx="14" cy="16" r="2.5" fill="#17243F" />
      <circle cx="26" cy="16" r="2.5" fill="#17243F" />
      <path
        d="M12 24C14 28 26 28 28 24"
        stroke="#17243F"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function KidsIllustration({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 280 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Open book */}
      <ellipse cx="140" cy="130" rx="110" ry="22" fill="#D4DBF5" />
      <path
        d="M40 110C70 90 110 95 140 100C170 95 210 90 240 110V130C210 115 170 120 140 125C110 120 70 115 40 130V110Z"
        fill="#FFF8E7"
        stroke="#17243F"
        strokeWidth="2.5"
      />
      <path d="M140 100V125" stroke="#17243F" strokeWidth="2" />
      <path d="M60 112C80 105 100 108 120 112" stroke="#C9D0EA" strokeWidth="2" strokeLinecap="round" />
      <path d="M160 112C180 108 200 105 220 112" stroke="#C9D0EA" strokeWidth="2" strokeLinecap="round" />

      {/* Left child */}
      <circle cx="95" cy="58" r="22" fill="#F5C6A0" stroke="#17243F" strokeWidth="2" />
      <path
        d="M78 50C82 38 108 36 112 52"
        fill="#3D2B1F"
        stroke="#17243F"
        strokeWidth="2"
      />
      <circle cx="88" cy="56" r="2" fill="#17243F" />
      <circle cx="102" cy="56" r="2" fill="#17243F" />
      <path d="M90 66C94 70 100 70 104 66" stroke="#17243F" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M72 82C78 76 112 76 118 84C120 100 115 118 95 120C75 118 70 100 72 82Z"
        fill="#5B8DEF"
        stroke="#17243F"
        strokeWidth="2"
      />
      {/* Arms raised */}
      <path d="M72 90C55 70 48 58 52 50" stroke="#F5C6A0" strokeWidth="8" strokeLinecap="round" />
      <path d="M72 90C55 70 48 58 52 50" stroke="#17243F" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <circle cx="52" cy="48" r="5" fill="#F5C6A0" stroke="#17243F" strokeWidth="2" />

      {/* Right child */}
      <circle cx="185" cy="55" r="22" fill="#E8B896" stroke="#17243F" strokeWidth="2" />
      <path
        d="M168 48C175 34 200 34 204 50"
        fill="#5C3A21"
        stroke="#17243F"
        strokeWidth="2"
      />
      <circle cx="178" cy="53" r="2" fill="#17243F" />
      <circle cx="192" cy="53" r="2" fill="#17243F" />
      <path d="M180 63C184 67 190 67 194 63" stroke="#17243F" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M162 80C168 74 202 74 208 82C210 100 205 118 185 120C165 118 160 100 162 80Z"
        fill="#FF8A9B"
        stroke="#17243F"
        strokeWidth="2"
      />
      <path d="M208 88C222 70 230 58 226 50" stroke="#E8B896" strokeWidth="8" strokeLinecap="round" />
      <path d="M208 88C222 70 230 58 226 50" stroke="#17243F" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <circle cx="226" cy="48" r="5" fill="#E8B896" stroke="#17243F" strokeWidth="2" />

      {/* Stars */}
      <path d="M140 28L142 35L149 37L142 39L140 46L138 39L131 37L138 35Z" fill="#FFC94D" stroke="#17243F" strokeWidth="1" />
      <path d="M55 40L56.5 45L61.5 46.5L56.5 48L55 53L53.5 48L48.5 46.5L53.5 45Z" fill="#5B8DEF" stroke="#17243F" strokeWidth="1" />
      <path d="M230 35L231.5 40L236.5 41.5L231.5 43L230 48L228.5 43L223.5 41.5L228.5 40Z" fill="#FFC94D" stroke="#17243F" strokeWidth="1" />
    </svg>
  );
}

export function BooksIllustration({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 220 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Desk surface shadow */}
      <ellipse cx="110" cy="165" rx="90" ry="10" fill="#E0E4F0" />

      {/* Book stack */}
      <rect x="30" y="120" width="100" height="22" rx="3" fill="#5B8DEF" stroke="#17243F" strokeWidth="2" />
      <rect x="35" y="100" width="95" height="22" rx="3" fill="#FF8A9B" stroke="#17243F" strokeWidth="2" />
      <rect x="40" y="80" width="90" height="22" rx="3" fill="#FFC94D" stroke="#17243F" strokeWidth="2" />
      <rect x="45" y="60" width="85" height="22" rx="3" fill="#7ED9A5" stroke="#17243F" strokeWidth="2" />

      {/* Book lines */}
      <line x1="55" y1="71" x2="110" y2="71" stroke="#17243F" strokeWidth="1.5" opacity="0.3" />
      <line x1="50" y1="91" x2="115" y2="91" stroke="#17243F" strokeWidth="1.5" opacity="0.3" />
      <line x1="45" y1="111" x2="115" y2="111" stroke="#17243F" strokeWidth="1.5" opacity="0.3" />

      {/* Apple */}
      <ellipse cx="160" cy="115" rx="18" ry="20" fill="#E74C3C" stroke="#17243F" strokeWidth="2" />
      <path d="M160 95C160 95 165 85 172 88" stroke="#2D6A4F" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="168" cy="105" rx="4" ry="6" fill="#FF8A80" opacity="0.5" />

      {/* Pencil cup */}
      <rect x="175" y="100" width="32" height="42" rx="4" fill="#E9EDFF" stroke="#17243F" strokeWidth="2" />
      {/* Pencils */}
      <rect x="180" y="70" width="6" height="40" rx="2" fill="#FFC94D" stroke="#17243F" strokeWidth="1.5" transform="rotate(-8 183 90)" />
      <rect x="190" y="65" width="6" height="45" rx="2" fill="#5B8DEF" stroke="#17243F" strokeWidth="1.5" />
      <rect x="198" y="72" width="6" height="38" rx="2" fill="#FF8A9B" stroke="#17243F" strokeWidth="1.5" transform="rotate(6 201 91)" />
      {/* Pencil tips */}
      <path d="M178 68L183 58L188 68" fill="#F5C6A0" stroke="#17243F" strokeWidth="1" />
      <path d="M190 65L193 54L196 65" fill="#F5C6A0" stroke="#17243F" strokeWidth="1" />

      {/* Small star */}
      <path d="M155 55L157 61L163 63L157 65L155 71L153 65L147 63L153 61Z" fill="#FFC94D" stroke="#17243F" strokeWidth="1" />
    </svg>
  );
}

export function LightbulbIcon({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="32" cy="28" r="16" fill="#FFE08A" stroke="#17243F" strokeWidth="2.5" />
      <path d="M24 42H40" stroke="#17243F" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M26 48H38" stroke="#17243F" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M28 54H36" stroke="#17243F" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M32 12V8" stroke="#FFC94D" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M48 28H52" stroke="#FFC94D" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M12 28H16" stroke="#FFC94D" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M44 16L47 13" stroke="#FFC94D" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M20 16L17 13" stroke="#FFC94D" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M28 24C28 24 30 20 36 22" stroke="#17243F" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function ChartIcon({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="10" y="36" width="10" height="18" rx="2" fill="#A8C5FF" stroke="#17243F" strokeWidth="2" />
      <rect x="27" y="26" width="10" height="28" rx="2" fill="#5B8DEF" stroke="#17243F" strokeWidth="2" />
      <rect x="44" y="14" width="10" height="40" rx="2" fill="#FFC94D" stroke="#17243F" strokeWidth="2" />
      <path d="M14 32L32 18L50 10" stroke="#36B76A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M44 10H52V18" stroke="#36B76A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function HeartIcon({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path
        d="M32 52C32 52 10 38 10 24C10 16 16 12 22 12C27 12 30 15 32 18C34 15 37 12 42 12C48 12 54 16 54 24C54 38 32 52 32 52Z"
        fill="#FF8A9B"
        stroke="#17243F"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M20 24C20 20 23 18 26 20" stroke="#FFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}

export function TrophyIcon({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path
        d="M20 14H44V28C44 36 38 42 32 42C26 42 20 36 20 28V14Z"
        fill="#FFC94D"
        stroke="#17243F"
        strokeWidth="2.5"
      />
      <path d="M20 18H14C12 18 10 20 10 24C10 30 14 34 20 34" stroke="#17243F" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M44 18H50C52 18 54 20 54 24C54 30 50 34 44 34" stroke="#17243F" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="28" y="42" width="8" height="6" fill="#E8A838" stroke="#17243F" strokeWidth="2" />
      <rect x="22" y="48" width="20" height="6" rx="2" fill="#FFC94D" stroke="#17243F" strokeWidth="2" />
      <circle cx="32" cy="26" r="5" fill="#FFE08A" stroke="#17243F" strokeWidth="1.5" />
    </svg>
  );
}
