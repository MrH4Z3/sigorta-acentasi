// LocalStorage yardımcı fonksiyonları

// Tüm müşterileri getir
export const getCustomers = () => {
  const data = localStorage.getItem('customers');
  return data ? JSON.parse(data) : [];
};

// Müşteri ekle
export const addCustomer = (customer) => {
  const customers = getCustomers();
  const newCustomer = {
    ...customer,
    id: Date.now(),
    createdAt: new Date().toISOString(),
    status: 'Aktif'
  };
  customers.push(newCustomer);
  localStorage.setItem('customers', JSON.stringify(customers));
  return newCustomer;
};

// Müşteri güncelle
export const updateCustomer = (id, updatedData) => {
  const customers = getCustomers();
  const index = customers.findIndex(c => c.id === id);
  if (index !== -1) {
    customers[index] = { ...customers[index], ...updatedData };
    localStorage.setItem('customers', JSON.stringify(customers));
    return customers[index];
  }
  return null;
};

// Müşteri sil
export const deleteCustomer = (id) => {
  const customers = getCustomers();
  const filtered = customers.filter(c => c.id !== id);
  localStorage.setItem('customers', JSON.stringify(filtered));
};

// Tüm poliçeleri getir
export const getPolices = () => {
  const data = localStorage.getItem('polices');
  return data ? JSON.parse(data) : [];
};

// Poliçe ekle
export const addPolice = (police) => {
  const polices = getPolices();
  const newPolice = {
    ...police,
    id: Date.now(),
    createdAt: new Date().toISOString(),
    status: 'Aktif'
  };
  polices.push(newPolice);
  localStorage.setItem('polices', JSON.stringify(polices));
  return newPolice;
};

// Poliçe güncelle
export const updatePolice = (id, updatedData) => {
  const polices = getPolices();
  const index = polices.findIndex(p => p.id === id);
  if (index !== -1) {
    polices[index] = { ...polices[index], ...updatedData };
    localStorage.setItem('polices', JSON.stringify(polices));
    return polices[index];
  }
  return null;
};

// Tüm teklifleri getir
export const getOffers = () => {
  const data = localStorage.getItem('offers');
  return data ? JSON.parse(data) : [];
};

// Teklif ekle
export const addOffer = (offer) => {
  const offers = getOffers();
  const newOffer = {
    ...offer,
    id: Date.now(),
    date: new Date().toLocaleDateString('tr-TR'),
    status: 'Beklemede',
    createdAt: new Date().toISOString()
  };
  offers.push(newOffer);
  localStorage.setItem('offers', JSON.stringify(offers));
  return newOffer;
};

// Teklif güncelle
export const updateOffer = (id, updatedData) => {
  const offers = getOffers();
  const index = offers.findIndex(o => o.id === id);
  if (index !== -1) {
    offers[index] = { ...offers[index], ...updatedData };
    localStorage.setItem('offers', JSON.stringify(offers));
    return offers[index];
  }
  return null;
};

// Demo veri yükle (ilk kurulumda)
export const loadDemoData = () => {
  if (!localStorage.getItem('customers')) {
    const demoCustomers = [
      { id: 1, name: 'Ayşe Demir', phone: '0532 123 4567', email: 'ayse@email.com', policeCount: 3, status: 'Aktif', createdAt: new Date().toISOString() },
      { id: 2, name: 'Mehmet Kaya', phone: '0543 234 5678', email: 'mehmet@email.com', policeCount: 2, status: 'Aktif', createdAt: new Date().toISOString() },
      { id: 3, name: 'Fatma Şahin', phone: '0555 345 6789', email: 'fatma@email.com', policeCount: 1, status: 'Beklemede', createdAt: new Date().toISOString() },
    ];
    localStorage.setItem('customers', JSON.stringify(demoCustomers));
  }

  if (!localStorage.getItem('polices')) {
    const demoPolices = [
      { id: 1, customerId: 1, customer: 'Ayşe Demir', type: 'Kasko', company: 'Anadolu Sigorta', startDate: '01.01.2024', endDate: '01.01.2025', premium: '₺8.500', status: 'Aktif', createdAt: new Date().toISOString() },
      { id: 2, customerId: 2, customer: 'Mehmet Kaya', type: 'Trafik', company: 'Aksigorta', startDate: '15.03.2024', endDate: '15.03.2025', premium: '₺2.300', status: 'Aktif', createdAt: new Date().toISOString() },
      { id: 3, customerId: 3, customer: 'Fatma Şahin', type: 'DASK', company: 'Allianz', startDate: '20.06.2024', endDate: '20.06.2025', premium: '₺450', status: 'Aktif', createdAt: new Date().toISOString() },
    ];
    localStorage.setItem('polices', JSON.stringify(demoPolices));
  }

  if (!localStorage.getItem('offers')) {
    const demoOffers = [
      { id: 1, customer: 'Ali Yıldız', type: 'Kasko', date: '25.10.2024', status: 'Beklemede', amount: '₺7.200', createdAt: new Date().toISOString() },
      { id: 2, customer: 'Zeynep Acar', type: 'Sağlık', date: '26.10.2024', status: 'Gönderildi', amount: '₺3.500', createdAt: new Date().toISOString() },
      { id: 3, customer: 'Can Öztürk', type: 'Konut', date: '27.10.2024', status: 'Onaylandı', amount: '₺1.800', createdAt: new Date().toISOString() },
    ];
    localStorage.setItem('offers', JSON.stringify(demoOffers));
  }
};