const API_BASE = '/api/v1/products';

/**
 * Centralized API service for all product CRUD operations
 */
const api = {
  /**
   * Fetch all products with optional filters
   * @param {Object} params - { category, sort, search }
   */
  async getAll(params = {}) {
    const query = new URLSearchParams();
    if (params.category) query.set('category', params.category);
    if (params.sort) query.set('sort', params.sort);
    if (params.search) query.set('search', params.search);

    const url = query.toString() ? `${API_BASE}?${query}` : API_BASE;
    const res = await fetch(url);
    const data = await res.json();

    if (!res.ok) throw new Error(data.error || 'Failed to fetch products');
    return data;
  },

  /**
   * Fetch a single product by ID
   */
  async getById(id) {
    const res = await fetch(`${API_BASE}/${id}`);
    const data = await res.json();

    if (!res.ok) throw new Error(data.error || 'Failed to fetch product');
    return data;
  },

  /**
   * Create a new product
   */
  async create(product) {
    const res = await fetch(API_BASE, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(product),
    });
    const data = await res.json();

    if (!res.ok) throw new Error(data.error || 'Failed to create product');
    return data;
  },

  /**
   * Update a product by ID
   */
  async update(id, product) {
    const res = await fetch(`${API_BASE}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(product),
    });
    const data = await res.json();

    if (!res.ok) throw new Error(data.error || 'Failed to update product');
    return data;
  },

  /**
   * Delete a product by ID
   */
  async delete(id) {
    const res = await fetch(`${API_BASE}/${id}`, {
      method: 'DELETE',
    });
    const data = await res.json();

    if (!res.ok) throw new Error(data.error || 'Failed to delete product');
    return data;
  },
};

export default api;
