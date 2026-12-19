'use client';

export function HeroPrescriptionShieldIllustration() {
  return (
    <div className="relative w-full max-w-[490px] mx-auto select-none">
      <svg
        viewBox="0 0 520 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full max-w-full h-auto drop-shadow-[0_18px_36px_rgba(23,50,77,0.08)]"
        role="img"
        aria-label="Digital prescription protected by a medical verification shield and encrypted QR code"
      >
        {/* Soft medical backdrop */}
        <circle cx="270" cy="210" r="172" fill="#EAF4FC" />
        <circle cx="385" cy="115" r="72" fill="#DFF5EE" fillOpacity="0.8" />
        <circle cx="145" cy="305" r="56" fill="#EAF4FC" stroke="#DCE7EF" strokeWidth="1.5" />

        {/* Subtle clinical grid dots */}
        <g fill="#2563B8" fillOpacity="0.14">
          <circle cx="96" cy="86" r="2.5" />
          <circle cx="116" cy="86" r="2.5" />
          <circle cx="136" cy="86" r="2.5" />
          <circle cx="96" cy="106" r="2.5" />
          <circle cx="116" cy="106" r="2.5" />
          <circle cx="408" cy="316" r="2.5" />
          <circle cx="428" cy="316" r="2.5" />
          <circle cx="428" cy="336" r="2.5" />
        </g>

        {/* Main Digital Prescription Sheet */}
        <rect x="78" y="48" width="296" height="328" rx="18" fill="#FFFFFF" stroke="#DCE7EF" strokeWidth="2" />
        <path d="M78 66C78 56.0589 86.0589 48 96 48H356C365.941 48 374 56.0589 374 66V102H78V66Z" fill="#EAF4FC" />
        <line x1="78" y1="102" x2="374" y2="102" stroke="#DCE7EF" strokeWidth="1.5" />

        {/* Rx Emblem & Header lines */}
        <rect x="102" y="63" width="32" height="26" rx="7" fill="#2563B8" />
        <text x="118" y="81" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="700" fontFamily="system-ui, sans-serif">
          Rx
        </text>
        <rect x="146" y="66" width="116" height="8" rx="4" fill="#17324D" fillOpacity="0.85" />
        <rect x="146" y="81" width="84" height="6" rx="3" fill="#64748B" fillOpacity="0.55" />

        {/* Verified Doctor Badge inside sheet */}
        <rect x="278" y="65" width="76" height="22" rx="11" fill="#DFF5EE" />
        <circle cx="290" cy="76" r="5" fill="#16A34A" />
        <path d="M287.8 76L289.4 77.6L292.4 74.4" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="300" y="73" width="44" height="6" rx="3" fill="#16A34A" fillOpacity="0.7" />

        {/* Patient & Clinical Metadata Rows */}
        <rect x="102" y="122" width="120" height="44" rx="10" fill="#F5F9FC" stroke="#DCE7EF" strokeWidth="1" />
        <rect x="114" y="133" width="52" height="5" rx="2.5" fill="#64748B" fillOpacity="0.5" />
        <rect x="114" y="145" width="88" height="7" rx="3.5" fill="#17324D" fillOpacity="0.75" />

        <rect x="232" y="122" width="118" height="44" rx="10" fill="#F5F9FC" stroke="#DCE7EF" strokeWidth="1" />
        <rect x="244" y="133" width="48" height="5" rx="2.5" fill="#64748B" fillOpacity="0.5" />
        <rect x="244" y="145" width="82" height="7" rx="3.5" fill="#0891B2" fillOpacity="0.85" />

        {/* Medication Rows */}
        <rect x="102" y="184" width="248" height="38" rx="9" fill="#FFFFFF" stroke="#DCE7EF" strokeWidth="1.2" />
        <circle cx="120" cy="203" r="8" fill="#EAF4FC" />
        <circle cx="120" cy="203" r="3.5" fill="#2563B8" />
        <rect x="138" y="196" width="112" height="6" rx="3" fill="#17324D" fillOpacity="0.8" />
        <rect x="138" y="207" width="76" height="5" rx="2.5" fill="#64748B" fillOpacity="0.55" />
        <rect x="292" y="198" width="44" height="10" rx="5" fill="#DFF5EE" />

        <rect x="102" y="232" width="248" height="38" rx="9" fill="#FFFFFF" stroke="#DCE7EF" strokeWidth="1.2" />
        <circle cx="120" cy="251" r="8" fill="#EAF4FC" />
        <circle cx="120" cy="251" r="3.5" fill="#0891B2" />
        <rect x="138" y="244" width="96" height="6" rx="3" fill="#17324D" fillOpacity="0.8" />
        <rect x="138" y="255" width="84" height="5" rx="2.5" fill="#64748B" fillOpacity="0.55" />
        <rect x="292" y="246" width="44" height="10" rx="5" fill="#DFF5EE" />

        {/* Encrypted QR Module inside Rx footer */}
        <rect x="102" y="286" width="154" height="66" rx="10" fill="#F5F9FC" stroke="#DCE7EF" strokeWidth="1" />
        <g transform="translate(114, 296)">
          <rect width="44" height="44" rx="6" fill="#FFFFFF" stroke="#DCE7EF" strokeWidth="1" />
          <rect x="6" y="6" width="11" height="11" rx="2" stroke="#17324D" strokeWidth="2.2" />
          <rect x="9.5" y="9.5" width="4" height="4" fill="#2563B8" />
          <rect x="27" y="6" width="11" height="11" rx="2" stroke="#17324D" strokeWidth="2.2" />
          <rect x="30.5" y="9.5" width="4" height="4" fill="#2563B8" />
          <rect x="6" y="27" width="11" height="11" rx="2" stroke="#17324D" strokeWidth="2.2" />
          <rect x="9.5" y="30.5" width="4" height="4" fill="#2563B8" />
          <rect x="21" y="21" width="5" height="5" fill="#17324D" />
          <rect x="29" y="21" width="4" height="4" fill="#0891B2" />
          <rect x="21" y="29" width="4" height="4" fill="#0891B2" />
          <rect x="28" y="28" width="9" height="9" rx="1.5" fill="#17324D" />
        </g>
        <rect x="170" y="305" width="66" height="6" rx="3" fill="#17324D" fillOpacity="0.78" />
        <rect x="170" y="317" width="54" height="5" rx="2.5" fill="#0891B2" fillOpacity="0.7" />
        <rect x="170" y="328" width="44" height="5" rx="2.5" fill="#64748B" fillOpacity="0.5" />

        {/* Overlapping Protective Medical Shield */}
        <g transform="translate(292, 178)">
          <path
            d="M78 10L16 35.5V86.5C16 127.8 42.3 165.6 78 177.2C113.7 165.6 140 127.8 140 86.5V35.5L78 10Z"
            fill="#2563B8"
            stroke="#FFFFFF"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <path
            d="M78 24L29 44.2V85.5C29 119.5 50.6 150.7 78 160.8C105.4 150.7 127 119.5 127 85.5V44.2L78 24Z"
            fill="#1D4FA0"
          />
          {/* Inner verification badge */}
          <circle cx="78" cy="90" r="30" fill="#FFFFFF" fillOpacity="0.14" stroke="#DFF5EE" strokeWidth="2" />
          <path
            d="M64 90.5L73.5 100L93.5 79.5"
            stroke="#DFF5EE"
            strokeWidth="5.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* Floating Authenticity Pill */}
        <g transform="translate(302, 46)">
          <rect width="154" height="44" rx="12" fill="#FFFFFF" stroke="#DCE7EF" strokeWidth="1.5" />
          <circle cx="24" cy="22" r="11" fill="#DFF5EE" />
          <path d="M19.5 22L22.5 25L28.5 19" stroke="#16A34A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="44" y="14" width="90" height="6" rx="3" fill="#17324D" />
          <rect x="44" y="25" width="66" height="5" rx="2.5" fill="#16A34A" fillOpacity="0.75" />
        </g>
      </svg>
    </div>
  );
}

export function AuthMedicalIllustration({
  role,
}: {
  role: 'doctor' | 'patient' | 'pharmacist';
}) {
  const accent = role === 'pharmacist' ? '#0891B2' : '#2563B8';
  const badgeBg = role === 'patient' ? '#DFF5EE' : '#EAF4FC';

  return (
    <svg
      viewBox="0 0 220 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full max-w-[210px] h-auto mx-auto"
      aria-hidden="true"
    >
      <rect x="14" y="12" width="192" height="96" rx="16" fill={badgeBg} stroke="#DCE7EF" strokeWidth="1.5" />
      <rect x="28" y="26" width="102" height="68" rx="10" fill="#FFFFFF" stroke="#DCE7EF" strokeWidth="1.2" />
      <rect x="38" y="38" width="24" height="18" rx="5" fill={accent} />
      <text x="50" y="51" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700" fontFamily="system-ui, sans-serif">
        Rx
      </text>
      <rect x="68" y="40" width="50" height="5" rx="2.5" fill="#17324D" fillOpacity="0.8" />
      <rect x="68" y="49" width="36" height="4" rx="2" fill="#64748B" fillOpacity="0.5" />
      <rect x="38" y="65" width="78" height="5" rx="2.5" fill="#DCE7EF" />
      <rect x="38" y="75" width="60" height="5" rx="2.5" fill="#DCE7EF" />

      {/* Medical Shield */}
      <g transform="translate(138, 28)">
        <path
          d="M28 4L6 13.2V31.5C6 46.4 15.5 60 28 64.2C40.5 60 50 46.4 50 31.5V13.2L28 4Z"
          fill={accent}
          stroke="#FFFFFF"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path
          d="M20.5 34L25.5 39L36 28"
          stroke="#DFF5EE"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}
