// Contact management logic

let contacts = [];
let currentContact = null;
let currentSupplierId = null;

const loadContacts = async (supplierId) => {
  try {
    currentSupplierId = supplierId;
    showLoading(document.getElementById('contacts-list'));
    
    const response = await api.get(API_ENDPOINTS.suppliers.contacts(supplierId));
    contacts = response.data || [];
    renderContacts();
  } catch (error) {
    showAlert(error.message, 'error');
    document.getElementById('contacts-list').innerHTML = '<p class="error">Failed to load contacts</p>';
  }
};

const renderContacts = () => {
  const container = document.getElementById('contacts-list');
  if (!container) return;

  if (contacts.length === 0) {
    container.innerHTML = '<p class="empty-state">No contacts found. <button onclick="showContactForm()" class="btn btn-primary">Add Contact</button></p>';
    return;
  }

  container.innerHTML = contacts.map(contact => `
    <div class="contact-card" data-id="${contact._id}">
      <div class="contact-header">
        <h4>${contact.firstName} ${contact.lastName} ${contact.isPrimary ? '<span class="badge badge-primary">Primary</span>' : ''}</h4>
      </div>
      <div class="contact-info">
        ${contact.position ? `<p><strong>Position:</strong> ${contact.position}</p>` : ''}
        ${contact.email ? `<p><strong>Email:</strong> <a href="mailto:${contact.email}">${contact.email}</a></p>` : ''}
        ${contact.phone ? `<p><strong>Phone:</strong> <a href="tel:${contact.phone}">${contact.phone}</a></p>` : ''}
      </div>
      <div class="contact-actions">
        <button onclick="window.editContact('${contact._id}')" class="btn btn-primary">Edit</button>
        <button onclick="deleteContact('${contact._id}')" class="btn btn-danger">Delete</button>
      </div>
    </div>
  `).join('');
};

const loadContact = async (id) => {
  try {
    const response = await api.get(API_ENDPOINTS.contacts.detail(id));
    currentContact = response.data;
    return currentContact;
  } catch (error) {
    showAlert(error.message, 'error');
    return null;
  }
};

const saveContact = async (contactData, id = null) => {
  try {
    if (!currentSupplierId) {
      throw new Error('Supplier ID is required');
    }

    let response;
    if (id) {
      response = await api.put(API_ENDPOINTS.contacts.detail(id), contactData);
    } else {
      response = await api.post(API_ENDPOINTS.suppliers.contacts(currentSupplierId), contactData);
    }
    showAlert(id ? 'Contact updated successfully' : 'Contact created successfully', 'success');
    loadContacts(currentSupplierId);
    return { success: true, data: response.data };
  } catch (error) {
    showAlert(error.message, 'error');
    return { success: false, error: error.message };
  }
};

const deleteContact = async (id) => {
  if (!confirmDelete('Are you sure you want to delete this contact?')) return;

  try {
    await api.delete(API_ENDPOINTS.contacts.detail(id));
    showAlert('Contact deleted successfully', 'success');
    loadContacts(currentSupplierId);
  } catch (error) {
    showAlert(error.message, 'error');
  }
};

const showContactForm = (contact = null) => {
  // This will be implemented in the UI
  if (typeof window.showContactForm === 'function') {
    window.showContactForm(contact);
  } else {
    console.log('Show contact form', contact);
  }
};

const editContact = async (id) => {
  const contact = await loadContact(id);
  if (contact) {
    showContactForm(contact);
  }
};

// Make functions available globally
window.deleteContact = deleteContact;
window.editContact = editContact;
window.showContactForm = showContactForm;

