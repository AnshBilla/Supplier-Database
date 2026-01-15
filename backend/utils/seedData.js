const User = require('../models/User');
const Supplier = require('../models/Supplier');
const Contact = require('../models/Contact');
const Product = require('../models/Product');
const bcrypt = require('bcryptjs');

const dummySuppliers = [
  {
    name: 'Acme Corporation',
    email: 'contact@acme.com',
    phone: '+1-555-0101',
    address: {
      street: '123 Business Ave',
      city: 'New York',
      state: 'NY',
      zip: '10001',
      country: 'USA'
    },
    taxId: 'TAX-ACME-001',
    paymentTerms: 'Net 30',
    status: 'active',
    notes: 'Primary supplier for office supplies'
  },
  {
    name: 'Tech Solutions Inc',
    email: 'sales@techsolutions.com',
    phone: '+1-555-0202',
    address: {
      street: '456 Tech Boulevard',
      city: 'San Francisco',
      state: 'CA',
      zip: '94102',
      country: 'USA'
    },
    taxId: 'TAX-TECH-002',
    paymentTerms: 'Net 45',
    status: 'active',
    notes: 'IT equipment and software provider'
  },
  {
    name: 'Global Manufacturing Ltd',
    email: 'info@globalmfg.com',
    phone: '+1-555-0303',
    address: {
      street: '789 Industrial Way',
      city: 'Chicago',
      state: 'IL',
      zip: '60601',
      country: 'USA'
    },
    taxId: 'TAX-GLOBAL-003',
    paymentTerms: 'Net 60',
    status: 'active',
    notes: 'Manufacturing components supplier'
  },
  {
    name: 'Green Energy Co',
    email: 'hello@greenenergy.com',
    phone: '+1-555-0404',
    address: {
      street: '321 Eco Street',
      city: 'Seattle',
      state: 'WA',
      zip: '98101',
      country: 'USA'
    },
    taxId: 'TAX-GREEN-004',
    paymentTerms: 'Net 30',
    status: 'pending',
    notes: 'Sustainable energy solutions'
  },
  {
    name: 'Premium Services Group',
    email: 'contact@premiumservices.com',
    phone: '+1-555-0505',
    address: {
      street: '654 Service Road',
      city: 'Boston',
      state: 'MA',
      zip: '02101',
      country: 'USA'
    },
    taxId: 'TAX-PREMIUM-005',
    paymentTerms: 'Net 30',
    status: 'inactive',
    notes: 'Consulting and professional services'
  }
];

const dummyContacts = [
  { firstName: 'John', lastName: 'Smith', position: 'Sales Manager', email: 'john.smith@acme.com', phone: '+1-555-0102', isPrimary: true },
  { firstName: 'Sarah', lastName: 'Johnson', position: 'Account Executive', email: 'sarah.j@acme.com', phone: '+1-555-0103', isPrimary: false },
  { firstName: 'Michael', lastName: 'Chen', position: 'Technical Director', email: 'm.chen@techsolutions.com', phone: '+1-555-0203', isPrimary: true },
  { firstName: 'Emily', lastName: 'Davis', position: 'Customer Success', email: 'emily.d@techsolutions.com', phone: '+1-555-0204', isPrimary: false },
  { firstName: 'Robert', lastName: 'Wilson', position: 'Operations Manager', email: 'r.wilson@globalmfg.com', phone: '+1-555-0304', isPrimary: true },
  { firstName: 'Lisa', lastName: 'Anderson', position: 'Procurement Lead', email: 'lisa.a@globalmfg.com', phone: '+1-555-0305', isPrimary: false },
  { firstName: 'David', lastName: 'Brown', position: 'Business Development', email: 'd.brown@greenenergy.com', phone: '+1-555-0405', isPrimary: true },
  { firstName: 'Jennifer', lastName: 'Taylor', position: 'Client Relations', email: 'j.taylor@premiumservices.com', phone: '+1-555-0506', isPrimary: true }
];

const dummyProducts = [
  { name: 'Office Chair Pro', description: 'Ergonomic office chair with lumbar support', sku: 'CHR-001', price: 299.99, unit: 'piece', category: 'Furniture', isActive: true },
  { name: 'Desk Lamp LED', description: 'Energy-efficient LED desk lamp', sku: 'LMP-002', price: 49.99, unit: 'piece', category: 'Lighting', isActive: true },
  { name: 'Laptop Stand', description: 'Adjustable aluminum laptop stand', sku: 'STD-003', price: 79.99, unit: 'piece', category: 'Accessories', isActive: true },
  { name: 'Wireless Mouse', description: 'Ergonomic wireless mouse with USB receiver', sku: 'MSE-004', price: 29.99, unit: 'piece', category: 'Electronics', isActive: true },
  { name: 'Mechanical Keyboard', description: 'RGB mechanical gaming keyboard', sku: 'KBD-005', price: 149.99, unit: 'piece', category: 'Electronics', isActive: true },
  { name: 'Monitor 27" 4K', description: '27-inch 4K UHD monitor', sku: 'MON-006', price: 399.99, unit: 'piece', category: 'Electronics', isActive: true },
  { name: 'Webcam HD', description: '1080p HD webcam with microphone', sku: 'CAM-007', price: 89.99, unit: 'piece', category: 'Electronics', isActive: true },
  { name: 'USB-C Hub', description: 'Multi-port USB-C hub with HDMI', sku: 'HUB-008', price: 59.99, unit: 'piece', category: 'Accessories', isActive: true },
  { name: 'Steel Components Set', description: 'Set of precision steel components', sku: 'STL-009', price: 199.99, unit: 'set', category: 'Manufacturing', isActive: true },
  { name: 'Aluminum Sheets', description: 'High-grade aluminum sheets 1/4"', sku: 'ALM-010', price: 45.50, unit: 'sheet', category: 'Raw Materials', isActive: true },
  { name: 'Solar Panel 100W', description: '100W monocrystalline solar panel', sku: 'SOL-011', price: 129.99, unit: 'panel', category: 'Energy', isActive: true },
  { name: 'Battery Pack 5000mAh', description: 'Portable power bank 5000mAh', sku: 'BAT-012', price: 34.99, unit: 'piece', category: 'Energy', isActive: true },
  { name: 'Consulting Package Basic', description: 'Basic consulting package - 10 hours', sku: 'CON-013', price: 1500.00, unit: 'package', category: 'Services', isActive: true },
  { name: 'Consulting Package Premium', description: 'Premium consulting package - 40 hours', sku: 'CON-014', price: 5000.00, unit: 'package', category: 'Services', isActive: true }
];

const seedDatabase = async (userId) => {
  try {
    // Create suppliers
    const suppliers = [];
    for (const supplierData of dummySuppliers) {
      const supplier = await Supplier.create({
        ...supplierData,
        createdBy: userId
      });
      suppliers.push(supplier);
    }

    // Create contacts for suppliers
    const contactMapping = [
      [0, 1], // Acme - 2 contacts
      [2, 3], // Tech Solutions - 2 contacts
      [4, 5], // Global Manufacturing - 2 contacts
      [6],    // Green Energy - 1 contact
      [7]     // Premium Services - 1 contact
    ];

    for (let i = 0; i < suppliers.length; i++) {
      const contactIndices = contactMapping[i] || [];
      for (const contactIdx of contactIndices) {
        if (contactIdx < dummyContacts.length) {
          await Contact.create({
            ...dummyContacts[contactIdx],
            supplierId: suppliers[i]._id
          });
        }
      }
    }

    // Create products for suppliers
    const productMapping = [
      [0, 1, 2, 3],           // Acme - 4 products (office supplies)
      [4, 5, 6, 7],           // Tech Solutions - 4 products (electronics)
      [8, 9],                 // Global Manufacturing - 2 products (manufacturing)
      [10, 11],               // Green Energy - 2 products (energy)
      [12, 13]                // Premium Services - 2 products (services)
    ];

    for (let i = 0; i < suppliers.length; i++) {
      const productIndices = productMapping[i] || [];
      for (const productIdx of productIndices) {
        if (productIdx < dummyProducts.length) {
          await Product.create({
            ...dummyProducts[productIdx],
            supplierId: suppliers[i]._id
          });
        }
      }
    }

    return {
      success: true,
      counts: {
        suppliers: suppliers.length,
        contacts: contactMapping.reduce((sum, arr) => sum + arr.length, 0),
        products: productMapping.reduce((sum, arr) => sum + arr.length, 0)
      }
    };
  } catch (error) {
    throw error;
  }
};

const clearDatabase = async (userId) => {
  try {
    // Delete products
    const suppliers = await Supplier.find({ createdBy: userId });
    const supplierIds = suppliers.map(s => s._id);
    
    await Product.deleteMany({ supplierId: { $in: supplierIds } });
    await Contact.deleteMany({ supplierId: { $in: supplierIds } });
    await Supplier.deleteMany({ createdBy: userId });

    return {
      success: true,
      message: 'All data cleared successfully'
    };
  } catch (error) {
    throw error;
  }
};

module.exports = {
  seedDatabase,
  clearDatabase
};

