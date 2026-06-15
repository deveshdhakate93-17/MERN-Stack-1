export default function MetricCard({ icon, label, value, trend, color = 'blue' }) {
  const colorStyles = {
    blue: {
      iconBg: 'rgba(24, 95, 165, 0.1)',
      iconColor: 'var(--color-primary)',
      gradient: 'linear-gradient(135deg, rgba(24, 95, 165, 0.06), rgba(55, 138, 221, 0.04))',
    },
    emerald: {
      iconBg: 'rgba(46, 204, 113, 0.12)',
      iconColor: 'var(--color-status-ok)',
      gradient: 'linear-gradient(135deg, rgba(46, 204, 113, 0.08), rgba(46, 204, 113, 0.04))',
    },
    rose: {
      iconBg: 'rgba(231, 76, 110, 0.12)',
      iconColor: 'var(--color-status-alert)',
      gradient: 'linear-gradient(135deg, rgba(231, 76, 110, 0.08), rgba(231, 76, 110, 0.04))',
    },
    amber: {
      iconBg: 'rgba(230, 168, 23, 0.12)',
      iconColor: '#e6a817',
      gradient: 'linear-gradient(135deg, rgba(230, 168, 23, 0.08), rgba(230, 168, 23, 0.04))',
    },
  };

  const styles = colorStyles[color] || colorStyles.blue;

  return (
    <div
      className="glass glass-hover"
      style={{
        padding: '1.5rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Subtle gradient overlay */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: '50%',
          height: '100%',
          background: styles.gradient,
          borderRadius: '1rem',
          pointerEvents: 'none',
        }}
      />

      <div style={{ position: 'relative', zIndex: 1 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '1rem',
          }}
        >
          <div
            style={{
              width: '2.75rem',
              height: '2.75rem',
              borderRadius: '0.75rem',
              background: styles.iconBg,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: styles.iconColor,
            }}
          >
            {icon}
          </div>
          {trend !== undefined && (
            <span
              style={{
                fontSize: '0.75rem',
                fontWeight: 600,
                color: trend >= 0 ? 'var(--color-status-ok)' : 'var(--color-status-alert)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.25rem',
              }}
            >
              {trend >= 0 ? '↑' : '↓'} {Math.abs(trend)}%
            </span>
          )}
        </div>

        <div
          style={{
            fontSize: '2rem',
            fontWeight: 800,
            lineHeight: 1.2,
            letterSpacing: '-0.02em',
            color: 'var(--color-heading)',
            marginBottom: '0.25rem',
          }}
        >
          {value}
        </div>

        <div
          style={{
            fontSize: '0.8125rem',
            fontWeight: 500,
            color: 'var(--color-accent)',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
          }}
        >
          {label}
        </div>
      </div>
    </div>
  );
}
