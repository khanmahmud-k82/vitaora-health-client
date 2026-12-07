const BrandMark = ({ className = "" }) => (
  <span className={`brand-mark ${className}`.trim()}>
    <span className="brand-mark__icon-wrap" aria-hidden="true">
      <svg
        className="brand-mark__icon"
        viewBox="0 0 48 48"
        fill="none"
        focusable="false"
      >
        <path
          d="M6 25h10l5-11 8 21 5-10h8"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
    <span className="brand-mark__copy">
      <span className="brand-mark__name">Vitaora</span>
      <span className="brand-mark__descriptor">HEALTH</span>
    </span>
  </span>
);

export default BrandMark;
