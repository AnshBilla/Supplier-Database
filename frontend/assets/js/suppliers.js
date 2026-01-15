// Supplier management logic

let suppliers = [];
let currentSupplier = null;

const loadSuppliers = async (filters = {}) => {
  try {
    showLoading(document.getElementById('suppliers-list'));
    
    let url = API_ENDPOINTS.suppliers.list;
    const params = new URLSearchParams();
    if (filters.status) params.append('status', filters.status);
    if (filters.search) params.append('search', filters.search);
    if (params.toString()) url += '?' + params.toString();

    const response = await api.get(url);
    suppliers = response.data || [];
    renderSuppliers();
  } catch (error) {
    showAlert(error.message, 'error');
    document.getElementById('suppliers-list').innerHTML = '<p class="error">Failed to load suppliers</p>';
  }
};

const renderSuppliers = () => {
  const container = document.getElementById('suppliers-list');
  if (!container) return;

  if (suppliers.length === 0) {
    container.innerHTML = '<p class="empty-state">No suppliers found. <a href="supplier-form.html">Add your first supplier</a></p>';
    return;
  }

  container.innerHTML = suppliers.map(supplier => `
    <div class="supplier-card" data-id="${supplier._id}">
      <div class="supplier-header">
        <h3>${supplier.name}</h3>
        ${getStatusBadge(supplier.status)}
      </div>
      <div class="supplier-info">
        ${supplier.email ? `<p><strong>Email:</strong> ${supplier.email}</p>` : ''}
        ${supplier.phone ? `<p><strong>Phone:</strong> ${supplier.phone}</p>` : ''}
        ${supplier.paymentTerms ? `<p><strong>Payment Terms:</strong> ${supplier.paymentTerms}</p>` : ''}
      </div>
      <div class="supplier-actions">
        <a href="supplier-form.html?id=${supplier._id}" class="btn btn-primary">Edit</a>
        <button onclick="deleteSupplier('${supplier._id}')" class="btn btn-danger">Delete</button>
      </div>
    </div>
  `).join('');
};

const loadSupplier = async (id) => {
  try {
    const response = await api.get(API_ENDPOINTS.suppliers.detail(id));
    currentSupplier = response.data;
    return currentSupplier;
  } catch (error) {
    showAlert(error.message, 'error');
    return null;
  }
};

const saveSupplier = async (supplierData, id = null) => {
  try {
    let response;
    if (id) {
      response = await api.put(API_ENDPOINTS.suppliers.detail(id), supplierData);
    } else {
      response = await api.post(API_ENDPOINTS.suppliers.list, supplierData);
    }
    showAlert(id ? 'Supplier updated successfully' : 'Supplier created successfully', 'success');
    return { success: true, data: response.data };
  } catch (error) {
    showAlert(error.message, 'error');
    return { success: false, error: error.message };
  }
};

const deleteSupplier = async (id) => {
  if (!confirmDelete('Are you sure you want to delete this supplier?')) return;

  try {
    await api.delete(API_ENDPOINTS.suppliers.detail(id));
    showAlert('Supplier deleted successfully', 'success');
    loadSuppliers();
  } catch (error) {
    showAlert(error.message, 'error');
  }
};

// Make functions available globally
window.deleteSupplier = deleteSupplier;

