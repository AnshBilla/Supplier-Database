// Helper functions

const formatDate = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};

const formatCurrency = (amount) => {
  if (amount === null || amount === undefined) return '';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(amount);
};

const showAlert = (message, type = 'info') => {
  const alertDiv = document.createElement('div');
  alertDiv.className = `alert alert-${type}`;
  alertDiv.textContent = message;
  alertDiv.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 15px 20px;
    border-radius: 5px;
    z-index: 1000;
    animation: slideIn 0.3s ease;
  `;

  document.body.appendChild(alertDiv);

  setTimeout(() => {
    alertDiv.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => alertDiv.remove(), 300);
  }, 3000);
};

const showLoading = (element) => {
  if (element) {
    element.innerHTML = '<div class="loading">Loading...</div>';
  }
};

const hideLoading = (element) => {
  if (element) {
    element.innerHTML = '';
  }
};

const confirmDelete = (message = 'Are you sure you want to delete this item?') => {
  return confirm(message);
};

const getStatusBadge = (status) => {
  const statusMap = {
    active: { class: 'badge-success', text: 'Active' },
    inactive: { class: 'badge-danger', text: 'Inactive' },
    pending: { class: 'badge-warning', text: 'Pending' }
  };
  const statusInfo = statusMap[status] || { class: 'badge-secondary', text: status };
  return `<span class="badge ${statusInfo.class}">${statusInfo.text}</span>`;
};

