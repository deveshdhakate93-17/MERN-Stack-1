export default function EmptyState({ onAddClick, hasFilters }) {
  return (
    <div
      className="glass animate-fade-slide-up"
      style={{
        gridColumn: '1 / -1',
        padding: '4rem 2rem',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '1.25rem',
      }}
    >
      {/* Animated SVG illustration */}
      <div className="animate-float" style={{ marginBottom: '0.5rem' }}>
        <svg
          width="120"
          height="120"
          viewBox="0 0 120 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            x="20"
            y="30"
            width="80"
            height="60"
            rx="8"
            stroke="var(--color-border)"
            strokeWidth="2"
            strokeDasharray="6 4"
            opacity="0.5"
          />
          <rect
            x="30"
            y="42"
            width="28"
            height="4"
            rx="2"
            fill="var(--color-primary)"
            opacity="0.35"
          />
          <rect
            x="30"
            y="52"
            width="60"
            height="3"
            rx="1.5"
            fill="var(--color-border)"
            opacity="0.25"
          />
          <rect
            x="30"
            y="60"
            width="44"
            height="3"
            rx="1.5"
            fill="var(--color-border)"
            opacity="0.2"
          />
          <rect
            x="30"
            y="72"
            width="20"
            height="8"
            rx="4"
            fill="var(--color-accent)"
            opacity="0.25"
          />
          <circle
            cx="85"
            cy="30"
            r="18"
            fill="var(--color-surface-tinted)"
            stroke="var(--color-primary)"
            strokeWidth="2"
            opacity="0.8"
          />
          <path
            d="M80 30h10M85 25v10"
            stroke="var(--color-primary)"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <h3
        style={{
          fontSize: '1.25rem',
          fontWeight: 700,
          color: 'var(--color-heading)',
        }}
      >
        {hasFilters ? 'No matching products' : 'No products yet'}
      </h3>

      <p
        style={{
          fontSize: '0.875rem',
          color: 'var(--color-body)',
          maxWidth: '320px',
          lineHeight: 1.6,
          opacity: 0.75,
        }}
      >
        {hasFilters
          ? 'Try adjusting your search or filter criteria to find what you\'re looking for.'
          : 'Get started by adding your first product to the inventory. Click the button below to begin.'}
      </p>

      {!hasFilters && (
        <button
          className="btn-primary"
          onClick={onAddClick}
          id="empty-state-add"
          style={{
            marginTop: '0.5rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path
              d="M8 3v10M3 8h10"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          Add First Product
        </button>
      )}
    </div>
  );
}
