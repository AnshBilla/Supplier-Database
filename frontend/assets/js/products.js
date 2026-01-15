// Product management logic

let products = [];
let currentProduct = null;
let currentSupplierId = null;

const loadProducts = async (supplierId, filters = {}) => {
  try {
    currentSupplierId = supplierId;
    showLoading(document.getElementById('products-list'));
    
    let url = API_ENDPOINTS.suppliers.products(supplierId);
    const params = new URLSearchParams();
    if (filters.category) params.append('category', filters.category);
    if (filters.isActive !== undefined) params.append('isActive', filters.isActive);
    if (params.toString()) url += '?' + params.toString();

    const response = await api.get(url);
    products = response.data || [];
    renderProducts();
  } catch (error) {
    showAlert(error.message, 'error');
    document.getElementById('products-list').innerHTML = '<p class="error">Failed to load products</p>';
  }
};

const renderProducts = () => {
  const container = document.getElementById('products-list');
  if (!container) return;

  if (products.length === 0) {
    container.innerHTML = '<p class="empty-state">No products found. <button onclick="showProductForm()" class="btn btn-primary">Add Product</button></p>';
    return;
  }

  container.innerHTML = products.map(product => `
    <div class="product-card" data-id="${product._id}">
      <div class="product-header">
        <h4>${product.name} ${!product.isActive ? '<span class="badge badge-secondary">Inactive</span>' : ''}</h4>
      </div>
      <div class="product-info">
        ${product.sku ? `<p><strong>SKU:</strong> ${product.sku}</p>` : ''}
        ${product.price ? `<p><strong>Price:</strong> ${formatCurrency(product.price)}</p>` : ''}
        ${product.unit ? `<p><strong>Unit:</strong> ${product.unit}</p>` : ''}
        ${product.category ? `<p><strong>Category:</strong> ${product.category}</p>` : ''}
        ${product.description ? `<p>${product.description}</p>` : ''}
      </div>
      <div class="product-actions">
        <button onclick="window.editProduct('${product._id}')" class="btn btn-primary">Edit</button>
        <button onclick="deleteProduct('${product._id}')" class="btn btn-danger">Delete</button>
      </div>
    </div>
  `).join('');
};

const loadProduct = async (id) => {
  try {
    const response = await api.get(API_ENDPOINTS.products.detail(id));
    currentProduct = response.data;
    return currentProduct;
  } catch (error) {
    showAlert(error.message, 'error');
    return null;
  }
};

const saveProduct = async (productData, id = null) => {
  try {
    if (!currentSupplierId) {
      throw new Error('Supplier ID is required');
    }

    let response;
    if (id) {
      response = await api.put(API_ENDPOINTS.products.detail(id), productData);
    } else {
      response = await api.post(API_ENDPOINTS.suppliers.products(currentSupplierId), productData);
    }
    showAlert(id ? 'Product updated successfully' : 'Product created successfully', 'success');
    loadProducts(currentSupplierId);
    return { success: true, data: response.data };
  } catch (error) {
    showAlert(error.message, 'error');
    return { success: false, error: error.message };
  }
};

const deleteProduct = async (id) => {
  if (!confirmDelete('Are you sure you want to delete this product?')) return;

  try {
    await api.delete(API_ENDPOINTS.products.detail(id));
    showAlert('Product deleted successfully', 'success');
    loadProducts(currentSupplierId);
  } catch (error) {
    showAlert(error.message, 'error');
  }
};

const showProductForm = (product = null) => {
  // This will be implemented in the UI
  if (typeof window.showProductForm === 'function') {
    window.showProductForm(product);
  } else {
    console.log('Show product form', product);
  }
};

const editProduct = async (id) => {
  const product = await loadProduct(id);
  if (product) {
    showProductForm(product);
  }
};

// Make functions available globally
window.deleteProduct = deleteProduct;
window.editProduct = editProduct;
window.showProductForm = showProductForm;

