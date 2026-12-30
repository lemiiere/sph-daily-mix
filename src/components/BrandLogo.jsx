export function BrandLogo({ compact = false }) {
  return (
    <div className="brand-logo" aria-label="SPH Daily Mix">
      <div className="brand-mark" aria-hidden="true">
        DM
      </div>
      <div className="brand-wordmark">
        {!compact && <span className="brand-wordmark-top">SPH × Google Proto</span>}
        <span className="brand-wordmark-main">Daily Mix</span>
      </div>
    </div>
  );
}
