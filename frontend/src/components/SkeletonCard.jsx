export default function SkeletonCard() {
  return (
    <div
      className="glass"
      style={{
        padding: '1.5rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
      }}
    >
      {/* Header row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div
          className="animate-shimmer"
          style={{
            width: '5rem',
            height: '1.5rem',
            borderRadius: '9999px',
          }}
        />
        <div
          className="animate-shimmer"
          style={{
            width: '4.5rem',
            height: '1.5rem',
            borderRadius: '9999px',
          }}
        />
      </div>

      {/* Title */}
      <div
        className="animate-shimmer"
        style={{
          width: '75%',
          height: '1.25rem',
          borderRadius: '0.5rem',
        }}
      />

      {/* Description lines */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <div
          className="animate-shimmer"
          style={{
            width: '100%',
            height: '0.875rem',
            borderRadius: '0.375rem',
          }}
        />
        <div
          className="animate-shimmer"
          style={{
            width: '60%',
            height: '0.875rem',
            borderRadius: '0.375rem',
          }}
        />
      </div>

      {/* Price row */}
      <div
        className="animate-shimmer"
        style={{
          width: '6rem',
          height: '1.75rem',
          borderRadius: '0.5rem',
          marginTop: '0.25rem',
        }}
      />

      {/* Action buttons row */}
      <div
        style={{
          display: 'flex',
          gap: '0.5rem',
          marginTop: '0.5rem',
          paddingTop: '1rem',
          borderTop: '1px solid var(--color-border)',
        }}
      >
        <div
          className="animate-shimmer"
          style={{ flex: 1, height: '2.25rem', borderRadius: '0.625rem' }}
        />
        <div
          className="animate-shimmer"
          style={{ flex: 1, height: '2.25rem', borderRadius: '0.625rem' }}
        />
      </div>
    </div>
  );
}
