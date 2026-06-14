export default function ConfirmDialog({ isOpen, onClose, onConfirm, product }) {
  if (!isOpen || !product) return null;

  return (
    <div
      className="animate-fade-in"
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1100,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'rgba(38, 33, 92, 0.4)',
        padding: '1rem',
      }}
    >
      <div
        className="glass animate-scale-in"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '400px',
          padding: '2rem',
          textAlign: 'center',
          background: 'var(--color-surface)',
        }}
      >
        {/* Warning icon */}
        <div
          style={{
            width: '3.5rem',
            height: '3.5rem',
            borderRadius: '50%',
            background: 'var(--color-status-alert-bg)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1.25rem',
          }}
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            style={{ color: 'var(--color-status-alert)' }}
          >
            <path
              d="M14 8v6M14 18v0"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M12.27 3.64l-9.73 17a2 2 0 001.73 3h19.46a2 2 0 001.73-3l-9.73-17a2 2 0 00-3.46 0z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </svg>
        </div>

        <h3
          style={{
            fontSize: '1.125rem',
            fontWeight: 700,
            color: 'var(--color-text-primary)',
            marginBottom: '0.5rem',
          }}
        >
          Delete Product?
        </h3>

        <p
          style={{
            fontSize: '0.875rem',
            color: 'var(--color-text-secondary)',
            marginBottom: '1.75rem',
            lineHeight: 1.5,
          }}
        >
          Are you sure you want to delete{' '}
          <strong style={{ color: 'var(--color-text-primary)' }}>
            "{product.name}"
          </strong>
          ? This action cannot be undone.
        </p>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button
            className="btn-secondary"
            onClick={onClose}
            style={{ flex: 1 }}
            id="confirm-cancel"
          >
            Cancel
          </button>
          <button
            className="btn-danger"
            onClick={() => onConfirm(product._id)}
            style={{ flex: 1 }}
            id="confirm-delete"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
