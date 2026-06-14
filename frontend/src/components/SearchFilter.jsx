import { useState, useEffect, useRef } from 'react';

const CATEGORIES = ['All', 'Electronics', 'Apparel', 'SaaS Services', 'Hardware'];
const SORT_OPTIONS = [
  { label: 'Newest First', value: 'createdAt:desc' },
  { label: 'Oldest First', value: 'createdAt:asc' },
  { label: 'Price: High → Low', value: 'price:desc' },
  { label: 'Price: Low → High', value: 'price:asc' },
  { label: 'Name: A → Z', value: 'name:asc' },
  { label: 'Name: Z → A', value: 'name:desc' },
];

export default function SearchFilter({ onFilterChange, activeFilters }) {
  const [search, setSearch] = useState(activeFilters.search || '');
  const debounceRef = useRef(null);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      onFilterChange({ ...activeFilters, search });
    }, 350);
    return () => clearTimeout(debounceRef.current);
  }, [search]);

  const handleCategoryChange = (category) => {
    onFilterChange({
      ...activeFilters,
      category: category === 'All' ? '' : category,
    });
  };

  const handleSortChange = (e) => {
    onFilterChange({ ...activeFilters, sort: e.target.value });
  };

  return (
    <div
      className="glass"
      style={{
        padding: '1.25rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
        background: 'var(--color-surface)',
      }}
    >
      {/* Search + Sort row */}
      <div
        style={{
          display: 'flex',
          gap: '0.75rem',
          flexWrap: 'wrap',
        }}
      >
        {/* Search input */}
        <div style={{ flex: '1 1 280px', position: 'relative' }}>
          <svg
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
            style={{
              position: 'absolute',
              left: '0.875rem',
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--color-muted)',
              pointerEvents: 'none',
            }}
          >
            <circle cx="7.5" cy="7.5" r="5.5" stroke="currentColor" strokeWidth="1.5" />
            <path d="M12 12l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <input
            id="search-input"
            type="text"
            className="input-base"
            placeholder="Search products by name or description..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ paddingLeft: '2.75rem' }}
          />
        </div>

        {/* Sort dropdown */}
        <div style={{ flex: '0 0 auto', minWidth: '200px' }}>
          <select
            id="sort-select"
            className="input-base"
            value={activeFilters.sort || 'createdAt:desc'}
            onChange={handleSortChange}
            style={{
              cursor: 'pointer',
              appearance: 'none',
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='12' height='8' viewBox='0 0 12 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1.5L6 6.5L11 1.5' stroke='%238b87c0' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`,
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'right 0.875rem center',
              paddingRight: '2.5rem',
            }}
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Category pills */}
      <div
        style={{
          display: 'flex',
          gap: '0.5rem',
          flexWrap: 'wrap',
        }}
      >
        {CATEGORIES.map((cat) => {
          const isActive =
            (cat === 'All' && !activeFilters.category) ||
            activeFilters.category === cat;

          return (
            <button
              key={cat}
              id={`filter-${cat.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => handleCategoryChange(cat)}
              style={{
                padding: '0.375rem 1rem',
                borderRadius: '9999px',
                fontSize: '0.8125rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                border: '1px solid',
                borderColor: isActive
                  ? 'var(--color-primary)'
                  : 'var(--color-border)',
                background: isActive
                  ? 'rgba(83, 74, 183, 0.12)'
                  : 'transparent',
                color: isActive
                  ? 'var(--color-primary)'
                  : 'var(--color-text-secondary)',
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.target.style.borderColor = 'rgba(83, 74, 183, 0.3)';
                  e.target.style.color = 'var(--color-text-primary)';
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.target.style.borderColor = 'var(--color-border)';
                  e.target.style.color = 'var(--color-text-secondary)';
                }
              }}
            >
              {cat}
            </button>
          );
        })}
      </div>
    </div>
  );
}
