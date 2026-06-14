import { useState, useEffect } from 'react';

const CATEGORIES = ['Electronics', 'Apparel', 'SaaS Services', 'Hardware'];
const STATUSES = ['In Stock', 'Out of Stock'];

const initialForm = {
  name: '',
  description: '',
  category: '',
  price: '',
  status: 'In Stock',
};

export default function ProductForm({ isOpen, onClose, onSubmit, editProduct }) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const isEditing = !!editProduct;

  useEffect(() => {
    if (editProduct) {
      setForm({
        name: editProduct.name || '',
        description: editProduct.description || '',
        category: editProduct.category || '',
        price: editProduct.price?.toString() || '',
        status: editProduct.status || 'In Stock',
      });
    } else {
      setForm(initialForm);
    }
    setErrors({});
  }, [editProduct, isOpen]);

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Product name is required';
    else if (form.name.trim().length < 3) errs.name = 'Name must be at least 3 characters';
    if (!form.description.trim()) errs.description = 'Description is required';
    else if (form.description.length > 500) errs.description = 'Max 500 characters';
    if (!form.category) errs.category = 'Category is required';
    if (!form.price) errs.price = 'Price is required';
    else if (isNaN(form.price) || Number(form.price) < 0)
      errs.price = 'Price must be a positive number';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      await onSubmit({
        ...form,
        price: Number(form.price),
      });
      setForm(initialForm);
      setErrors({});
    } catch {
      // Error handled by parent via toast
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="animate-fade-in"
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1000,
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
          maxWidth: '520px',
          maxHeight: '90vh',
          overflowY: 'auto',
          padding: '2rem',
          background: 'var(--color-surface)',
        }}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '1.75rem',
          }}
        >
          <h2
            style={{
              fontSize: '1.375rem',
              fontWeight: 700,
              color: 'var(--color-text-primary)',
            }}
          >
            {isEditing ? 'Edit Product' : 'Add New Product'}
          </h2>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--color-muted)',
              cursor: 'pointer',
              padding: '0.375rem',
              borderRadius: '0.5rem',
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => {
              e.target.style.color = 'var(--color-text-primary)';
              e.target.style.background = 'var(--color-card)';
            }}
            onMouseLeave={(e) => {
              e.target.style.color = 'var(--color-muted)';
              e.target.style.background = 'none';
            }}
            aria-label="Close form"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M5 5l10 10M15 5l-10 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* Name */}
          <FormField label="Product Name" error={errors.name}>
            <input
              id="input-name"
              className="input-base"
              type="text"
              placeholder="Enter product name"
              value={form.name}
              onChange={(e) => handleChange('name', e.target.value)}
            />
          </FormField>

          {/* Description */}
          <FormField label="Description" error={errors.description}>
            <textarea
              id="input-description"
              className="input-base"
              placeholder="Describe the product..."
              rows="3"
              value={form.description}
              onChange={(e) => handleChange('description', e.target.value)}
              style={{ resize: 'vertical', minHeight: '5rem' }}
            />
            <span
              style={{
                fontSize: '0.6875rem',
                color:
                  form.description.length > 450
                    ? 'var(--color-status-alert)'
                    : 'var(--color-muted)',
                alignSelf: 'flex-end',
                marginTop: '0.25rem',
              }}
            >
              {form.description.length}/500
            </span>
          </FormField>

          {/* Category + Price row */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <FormField label="Category" error={errors.category}>
              <select
                id="input-category"
                className="input-base"
                value={form.category}
                onChange={(e) => handleChange('category', e.target.value)}
                style={{
                  cursor: 'pointer',
                  appearance: 'none',
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='12' height='8' viewBox='0 0 12 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1.5L6 6.5L11 1.5' stroke='%238b87c0' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`,
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: 'right 0.875rem center',
                  paddingRight: '2.5rem',
                }}
              >
                <option value="" disabled>
                  Select category
                </option>
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </FormField>

            <FormField label="Price (USD)" error={errors.price}>
              <div style={{ position: 'relative' }}>
                <span
                  style={{
                    position: 'absolute',
                    left: '0.875rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--color-muted)',
                    fontSize: '0.875rem',
                    fontWeight: 600,
                    pointerEvents: 'none',
                  }}
                >
                  $
                </span>
                <input
                  id="input-price"
                  className="input-base"
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="0.00"
                  value={form.price}
                  onChange={(e) => handleChange('price', e.target.value)}
                  style={{ paddingLeft: '1.75rem' }}
                />
              </div>
            </FormField>
          </div>

          {/* Status */}
          <FormField label="Status">
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              {STATUSES.map((s) => (
                <button
                  key={s}
                  type="button"
                  id={`status-${s.toLowerCase().replace(/\s+/g, '-')}`}
                  onClick={() => handleChange('status', s)}
                  style={{
                    flex: 1,
                    padding: '0.625rem',
                    borderRadius: '0.75rem',
                    fontSize: '0.8125rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    border: '1px solid',
                    borderColor:
                      form.status === s
                        ? s === 'In Stock'
                          ? 'var(--color-status-ok)'
                          : 'var(--color-status-alert)'
                        : 'var(--color-border)',
                    background:
                      form.status === s
                        ? s === 'In Stock'
                          ? 'var(--color-status-ok-bg)'
                          : 'var(--color-status-alert-bg)'
                        : 'transparent',
                    color:
                      form.status === s
                        ? s === 'In Stock'
                          ? 'var(--color-status-ok)'
                          : 'var(--color-status-alert)'
                        : 'var(--color-text-secondary)',
                  }}
                >
                  {s === 'In Stock' ? '● ' : '○ '}
                  {s}
                </button>
              ))}
            </div>
          </FormField>

          {/* Submit */}
          <div
            style={{
              display: 'flex',
              gap: '0.75rem',
              marginTop: '0.5rem',
              paddingTop: '0.75rem',
              borderTop: '1px solid var(--color-border)',
            }}
          >
            <button
              type="button"
              className="btn-secondary"
              onClick={onClose}
              style={{ flex: 1 }}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary"
              disabled={submitting}
              id="submit-product"
              style={{
                flex: 1,
                opacity: submitting ? 0.6 : 1,
                cursor: submitting ? 'not-allowed' : 'pointer',
              }}
            >
              {submitting
                ? 'Saving...'
                : isEditing
                ? 'Update Product'
                : 'Create Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function FormField({ label, error, children }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
      <label
        style={{
          fontSize: '0.8125rem',
          fontWeight: 600,
          color: 'var(--color-text-secondary)',
          letterSpacing: '0.025em',
        }}
      >
        {label}
      </label>
      {children}
      {error && (
        <span
          className="animate-fade-slide-up"
          style={{
            fontSize: '0.75rem',
            color: 'var(--color-status-alert)',
            fontWeight: 500,
          }}
        >
          {error}
        </span>
      )}
    </div>
  );
}
