export default function ProductCard({ product, onEdit, onDelete }) {
  const isInStock = product.status === 'In Stock';

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <div
      className="glass glass-hover"
      style={{
        padding: '1.5rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.875rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Decorative gradient corner */}
      <div
        style={{
          position: 'absolute',
          top: '-30px',
          right: '-30px',
          width: '80px',
          height: '80px',
          borderRadius: '50%',
          background: isInStock
            ? 'radial-gradient(circle, rgba(46, 204, 113, 0.12), transparent)'
            : 'radial-gradient(circle, rgba(231, 76, 110, 0.12), transparent)',
          pointerEvents: 'none',
        }}
      />

      {/* Top row: Category + Status */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <span className="badge badge-category">{product.category}</span>
        <span className={`badge ${isInStock ? 'badge-success' : 'badge-danger'}`}>
          <span
            style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              background: 'currentColor',
              display: 'inline-block',
            }}
          />
          {product.status}
        </span>
      </div>

      {/* Product name */}
      <h3
        style={{
          fontSize: '1.125rem',
          fontWeight: 700,
          color: 'var(--color-heading)',
          lineHeight: 1.3,
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
        }}
      >
        {product.name}
      </h3>

      {/* Description */}
      <p
        style={{
          fontSize: '0.8125rem',
          color: 'var(--color-body)',
          lineHeight: 1.5,
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          minHeight: '2.4rem',
          opacity: 0.75,
        }}
      >
        {product.description}
      </p>

      {/* Price + Date */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
        }}
      >
        <span
          className="gradient-text"
          style={{
            fontSize: '1.375rem',
            fontWeight: 800,
            letterSpacing: '-0.02em',
          }}
        >
          {formatPrice(product.price)}
        </span>
        <span
          style={{
            fontSize: '0.6875rem',
            color: 'var(--color-accent)',
          }}
        >
          {formatDate(product.createdAt)}
        </span>
      </div>

      {/* Action buttons */}
      <div
        style={{
          display: 'flex',
          gap: '0.5rem',
          marginTop: '0.25rem',
          paddingTop: '0.875rem',
          borderTop: '1px solid var(--color-border)',
        }}
      >
        <button
          className="btn-secondary"
          onClick={() => onEdit(product)}
          style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.375rem', padding: '0.5rem' }}
          id={`edit-${product._id}`}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M9.5 2.5l2 2M1 13l1-4L10.5 .5l2 2L4 11l-4 1 1 1z" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Edit
        </button>
        <button
          className="btn-secondary"
          onClick={() => onDelete(product)}
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.375rem',
            padding: '0.5rem',
            color: 'var(--color-status-alert)',
            borderColor: 'rgba(231, 76, 110, 0.25)',
          }}
          id={`delete-${product._id}`}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'var(--color-status-alert-bg)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'transparent';
          }}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M1.5 3.5h11M5.5 6v4M8.5 6v4M2.5 3.5l.5 8a1 1 0 001 1h6a1 1 0 001-1l.5-8M4.5 3.5v-2a.5.5 0 01.5-.5h4a.5.5 0 01.5.5v2" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Delete
        </button>
      </div>
    </div>
  );
}
