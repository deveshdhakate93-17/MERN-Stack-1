import { useState, useEffect, useCallback } from 'react';
import api from '../services/api';
import { useToast } from './Toast';
import MetricCard from './MetricCard';
import SearchFilter from './SearchFilter';
import ProductCard from './ProductCard';
import ProductForm from './ProductForm';
import ConfirmDialog from './ConfirmDialog';
import EmptyState from './EmptyState';
import SkeletonCard from './SkeletonCard';

export default function Dashboard() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ search: '', category: '', sort: 'createdAt:desc' });
  const [formOpen, setFormOpen] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const { addToast } = useToast();

  // ─── Fetch products ────────────────────────────────────
  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const data = await api.getAll(filters);
      setProducts(data.data);
    } catch (err) {
      addToast(err.message || 'Failed to load products', 'error');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // ─── CRUD handlers ────────────────────────────────────
  const handleCreate = async (product) => {
    const data = await api.create(product);
    addToast(`"${data.data.name}" created successfully!`, 'success');
    setFormOpen(false);
    fetchProducts();
  };

  const handleUpdate = async (product) => {
    const data = await api.update(editProduct._id, product);
    addToast(`"${data.data.name}" updated successfully!`, 'success');
    setEditProduct(null);
    setFormOpen(false);
    fetchProducts();
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(id);
      addToast('Product deleted successfully', 'info');
      setDeleteTarget(null);
      fetchProducts();
    } catch (err) {
      addToast(err.message || 'Failed to delete product', 'error');
    }
  };

  const openEdit = (product) => {
    setEditProduct(product);
    setFormOpen(true);
  };

  const openCreate = () => {
    setEditProduct(null);
    setFormOpen(true);
  };

  const closeForm = () => {
    setFormOpen(false);
    setEditProduct(null);
  };

  // ─── Compute metrics ──────────────────────────────────
  const totalItems = products.length;
  const inStockCount = products.filter((p) => p.status === 'In Stock').length;
  const outOfStockCount = products.filter((p) => p.status === 'Out of Stock').length;
  const totalValue = products.reduce((sum, p) => sum + p.price, 0);

  const hasFilters = !!(filters.search || filters.category);

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'var(--color-page-bg)',
      }}
    >
      {/* Background decorative elements */}
      <div
        style={{
          position: 'fixed',
          top: '-20%',
          left: '-10%',
          width: '40%',
          height: '40%',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(83, 74, 183, 0.08), transparent 70%)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: 'fixed',
          bottom: '-20%',
          right: '-10%',
          width: '50%',
          height: '50%',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(212, 83, 126, 0.06), transparent 70%)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      {/* Main content */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '2rem 1.5rem',
        }}
      >
        {/* ─── Header ─────────────────────────────────────── */}
        <header
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '2rem',
            flexWrap: 'wrap',
            gap: '1rem',
          }}
        >
          <div>
            <h1
              style={{
                fontSize: 'clamp(1.5rem, 3vw, 2rem)',
                fontWeight: 800,
                letterSpacing: '-0.03em',
                lineHeight: 1.2,
                marginBottom: '0.25rem',
              }}
            >
              <span className="gradient-text">Inventory</span>{' '}
              <span style={{ color: 'var(--color-text-primary)' }}>Dashboard</span>
            </h1>
            <p
              style={{
                fontSize: '0.875rem',
                color: 'var(--color-text-secondary)',
              }}
            >
              Manage your product inventory with ease
            </p>
          </div>

          <button
            className="btn-primary"
            onClick={openCreate}
            id="add-product-btn"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.75rem 1.75rem',
            }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            Add Product
          </button>
        </header>

        {/* ─── Metric Cards ───────────────────────────────── */}
        <div
          className="stagger-children"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '1rem',
            marginBottom: '1.5rem',
          }}
        >
          <MetricCard
            icon={
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                <rect x="2" y="2" width="8" height="8" rx="2" stroke="currentColor" strokeWidth="1.5" />
                <rect x="12" y="2" width="8" height="8" rx="2" stroke="currentColor" strokeWidth="1.5" />
                <rect x="2" y="12" width="8" height="8" rx="2" stroke="currentColor" strokeWidth="1.5" />
                <rect x="12" y="12" width="8" height="8" rx="2" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            }
            label="Total Products"
            value={totalItems}
            color="blue"
          />
          <MetricCard
            icon={
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                <path d="M9 11l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="11" cy="11" r="9" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            }
            label="In Stock"
            value={inStockCount}
            color="emerald"
          />
          <MetricCard
            icon={
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                <path d="M8 8l6 6M14 8l-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                <circle cx="11" cy="11" r="9" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            }
            label="Out of Stock"
            value={outOfStockCount}
            color="rose"
          />
          <MetricCard
            icon={
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                <path d="M11 2v4M11 16v4M2 11h4M16 11h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                <circle cx="11" cy="11" r="4" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            }
            label="Portfolio Value"
            value={`$${totalValue.toLocaleString('en-US', { minimumFractionDigits: 0 })}`}
            color="amber"
          />
        </div>

        {/* ─── Search & Filters ───────────────────────────── */}
        <div style={{ marginBottom: '1.5rem' }}>
          <SearchFilter onFilterChange={setFilters} activeFilters={filters} />
        </div>

        {/* ─── Product Grid ───────────────────────────────── */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '1rem',
          }}
        >
          {loading ? (
            // Skeleton loading state
            Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
          ) : products.length === 0 ? (
            <EmptyState onAddClick={openCreate} hasFilters={hasFilters} />
          ) : (
            products.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                onEdit={openEdit}
                onDelete={setDeleteTarget}
              />
            ))
          )}
        </div>

        {/* Results count */}
        {!loading && products.length > 0 && (
          <div
            style={{
              textAlign: 'center',
              marginTop: '1.5rem',
              fontSize: '0.8125rem',
              color: 'var(--color-muted)',
            }}
          >
            Showing {products.length} product{products.length !== 1 ? 's' : ''}
            {hasFilters && ' (filtered)'}
          </div>
        )}
      </div>

      {/* ─── Modals ─────────────────────────────────────── */}
      <ProductForm
        isOpen={formOpen}
        onClose={closeForm}
        onSubmit={editProduct ? handleUpdate : handleCreate}
        editProduct={editProduct}
      />

      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        product={deleteTarget}
      />
    </div>
  );
}
