import { useState } from 'react';
import { 
  BarChart3, Users, FileText, FileCheck, DollarSign, 
  Calendar, MessageSquare, PieChart, Settings, LogOut, Bell 
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const AdminPanel = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const { currentUser } = useAuth();

  const demoStats = {
    totalCustomers: 1247,
    activePolices: 892,
    monthlyRevenue: '₺145.000',
    pendingOffers: 23
  };

  const demoCustomers = [
    { id: 1, name: 'Ayşe Demir', phone: '0532 123 4567', email: 'ayse@email.com', policeCount: 3, status: 'Aktif' },
    { id: 2, name: 'Mehmet Kaya', phone: '0543 234 5678', email: 'mehmet@email.com', policeCount: 2, status: 'Aktif' },
    { id: 3, name: 'Fatma Şahin', phone: '0555 345 6789', email: 'fatma@email.com', policeCount: 1, status: 'Beklemede' },
  ];

  const demoPolices = [
    { id: 1, customer: 'Ayşe Demir', type: 'Kasko', company: 'Anadolu Sigorta', startDate: '01.01.2024', endDate: '01.01.2025', premium: '₺8.500', status: 'Aktif' },
    { id: 2, customer: 'Mehmet Kaya', type: 'Trafik', company: 'Aksigorta', startDate: '15.03.2024', endDate: '15.03.2025', premium: '₺2.300', status: 'Aktif' },
    { id: 3, customer: 'Fatma Şahin', type: 'DASK', company: 'Allianz', startDate: '20.06.2024', endDate: '20.06.2025', premium: '₺450', status: 'Aktif' },
  ];

  const demoOffers = [
    { id: 1, customer: 'Ali Yıldız', type: 'Kasko', date: '25.10.2024', status: 'Beklemede', amount: '₺7.200' },
    { id: 2, customer: 'Zeynep Acar', type: 'Sağlık', date: '26.10.2024', status: 'Gönderildi', amount: '₺3.500' },
    { id: 3, customer: 'Can Öztürk', type: 'Konut', date: '27.10.2024', status: 'Onaylandı', amount: '₺1.800' },
  ];

  const menuItems = [
    { id: 'dashboard', icon: BarChart3, label: 'Dashboard' },
    { id: 'customers', icon: Users, label: 'Müşteriler' },
    { id: 'offers', icon: FileText, label: 'Teklifler' },
    { id: 'polices', icon: FileCheck, label: 'Poliçeler' },
    { id: 'payments', icon: DollarSign, label: 'Ödemeler' },
    { id: 'tasks', icon: Calendar, label: 'Görevler' },
    { id: 'messages', icon: MessageSquare, label: 'İletişim' },
    { id: 'reports', icon: PieChart, label: 'Raporlar' },
    { id: 'settings', icon: Settings, label: 'Ayarlar' },
  ];

  const DashboardContent = () => (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Dashboard</h1>
      
      <div className="grid md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
          <Users className="h-10 w-10 text-blue-600 mb-3" />
          <div className="text-3xl font-bold">{demoStats.totalCustomers}</div>
          <div className="text-gray-600">Toplam Müşteri</div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
          <FileCheck className="h-10 w-10 text-green-600 mb-3" />
          <div className="text-3xl font-bold">{demoStats.activePolices}</div>
          <div className="text-gray-600">Aktif Poliçe</div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
          <DollarSign className="h-10 w-10 text-purple-600 mb-3" />
          <div className="text-3xl font-bold">{demoStats.monthlyRevenue}</div>
          <div className="text-gray-600">Aylık Gelir</div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
          <Bell className="h-10 w-10 text-orange-600 mb-3" />
          <div className="text-3xl font-bold">{demoStats.pendingOffers}</div>
          <div className="text-gray-600">Bekleyen Teklif</div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-xl font-bold mb-4">Son İşlemler</h3>
        <div className="space-y-3">
          {demoOffers.map((offer) => (
            <div key={offer.id} className="flex items-center justify-between p-3 bg-gray-50 rounded hover:bg-gray-100 transition">
              <div className="flex items-center">
                <FileText className="h-5 w-5 text-blue-600 mr-3" />
                <div>
                  <p className="font-semibold">{offer.customer}</p>
                  <p className="text-sm text-gray-600">{offer.type} - {offer.date}</p>
                </div>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm ${
                offer.status === 'Beklemede' ? 'bg-yellow-100 text-yellow-800' :
                offer.status === 'Gönderildi' ? 'bg-blue-100 text-blue-800' :
                'bg-green-100 text-green-800'
              }`}>
                {offer.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const CustomersContent = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Müşteri Yönetimi</h1>
        <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
          + Yeni Müşteri
        </button>
      </div>

      <div className="bg-white rounded-lg shadow">
        <div className="p-4 border-b">
          <input 
            type="text" 
            placeholder="Müşteri ara..." 
            className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-semibold">Ad Soyad</th>
                <th className="px-4 py-3 text-left text-sm font-semibold">Telefon</th>
                <th className="px-4 py-3 text-left text-sm font-semibold">E-posta</th>
                <th className="px-4 py-3 text-left text-sm font-semibold">Poliçe Sayısı</th>
                <th className="px-4 py-3 text-left text-sm font-semibold">Durum</th>
                <th className="px-4 py-3 text-left text-sm font-semibold">İşlemler</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {demoCustomers.map((customer) => (
                <tr key={customer.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-semibold">{customer.name}</td>
                  <td className="px-4 py-3">{customer.phone}</td>
                  <td className="px-4 py-3">{customer.email}</td>
                  <td className="px-4 py-3 text-center">{customer.policeCount}</td>
                  <td className="px-4 py-3">
                    <span className={`px-3 py-1 rounded-full text-sm ${
                      customer.status === 'Aktif' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {customer.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <button className="text-blue-600 hover:text-blue-700 text-sm font-semibold">Detay</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const OffersContent = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Teklif Yönetimi</h1>
        <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
          + Yeni Teklif
        </button>
      </div>

      <div className="bg-white rounded-lg shadow">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-semibold">Müşteri</th>
                <th className="px-4 py-3 text-left text-sm font-semibold">Sigorta Türü</th>
                <th className="px-4 py-3 text-left text-sm font-semibold">Tarih</th>
                <th className="px-4 py-3 text-left text-sm font-semibold">Tutar</th>
                <th className="px-4 py-3 text-left text-sm font-semibold">Durum</th>
                <th className="px-4 py-3 text-left text-sm font-semibold">İşlemler</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {demoOffers.map((offer) => (
                <tr key={offer.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-semibold">{offer.customer}</td>
                  <td className="px-4 py-3">{offer.type}</td>
                  <td className="px-4 py-3">{offer.date}</td>
                  <td className="px-4 py-3 font-semibold">{offer.amount}</td>
                  <td className="px-4 py-3">
                    <span className={`px-3 py-1 rounded-full text-sm ${
                      offer.status === 'Beklemede' ? 'bg-yellow-100 text-yellow-800' :
                      offer.status === 'Gönderildi' ? 'bg-blue-100 text-blue-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {offer.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <button className="text-blue-600 hover:text-blue-700 text-sm font-semibold mr-3">Düzenle</button>
                    <button className="text-green-600 hover:text-green-700 text-sm font-semibold">Gönder</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const PolicesContent = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Poliçe Yönetimi</h1>
        <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
          + Yeni Poliçe
        </button>
      </div>

      <div className="bg-white rounded-lg shadow">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-semibold">Müşteri</th>
                <th className="px-4 py-3 text-left text-sm font-semibold">Poliçe Türü</th>
                <th className="px-4 py-3 text-left text-sm font-semibold">Şirket</th>
                <th className="px-4 py-3 text-left text-sm font-semibold">Başlangıç</th>
                <th className="px-4 py-3 text-left text-sm font-semibold">Bitiş</th>
                <th className="px-4 py-3 text-left text-sm font-semibold">Prim</th>
                <th className="px-4 py-3 text-left text-sm font-semibold">Durum</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {demoPolices.map((police) => (
                <tr key={police.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-semibold">{police.customer}</td>
                  <td className="px-4 py-3">{police.type}</td>
                  <td className="px-4 py-3">{police.company}</td>
                  <td className="px-4 py-3">{police.startDate}</td>
                  <td className="px-4 py-3">{police.endDate}</td>
                  <td className="px-4 py-3 font-semibold">{police.premium}</td>
                  <td className="px-4 py-3">
                    <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                      {police.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const ReportsContent = () => (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Raporlar</h1>
      
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-bold mb-4">Aylık Satış Performansı</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span>Kasko</span>
                <span className="font-bold">₺245.000</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{width: '75%'}}></div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between items-center mb-2">
                <span>Trafik</span>
                <span className="font-bold">₺180.000</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-600 h-2 rounded-full" style={{width: '60%'}}></div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between items-center mb-2">
                <span>Konut</span>
                <span className="font-bold">₺95.000</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-purple-600 h-2 rounded-full" style={{width: '40%'}}></div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-bold mb-4">Komisyon Dağılımı</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 bg-blue-50 rounded">
              <div>
                <p className="font-semibold">Anadolu Sigorta</p>
                <p className="text-sm text-gray-600">45 Poliçe</p>
              </div>
              <span className="font-bold text-blue-600">₺52.000</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-green-50 rounded">
              <div>
                <p className="font-semibold">Aksigorta</p>
                <p className="text-sm text-gray-600">38 Poliçe</p>
              </div>
              <span className="font-bold text-green-600">₺41.000</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-purple-50 rounded">
              <div>
                <p className="font-semibold">Allianz</p>
                <p className="text-sm text-gray-600">32 Poliçe</p>
              </div>
              <span className="font-bold text-purple-600">₺38.000</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const PlaceholderContent = ({ icon: Icon, title, description }) => (
    <div className="text-center py-12">
      <Icon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
      <h2 className="text-2xl font-bold mb-2">{title}</h2>
      <p className="text-gray-600">{description}</p>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="bg-gray-800 text-white w-64 min-h-screen p-4">
        <div className="mb-8">
          <h2 className="text-xl font-bold">Admin Panel</h2>
          <p className="text-gray-400 text-sm">{currentUser?.name}</p>
        </div>
        <nav className="space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center px-4 py-3 rounded-lg transition-colors ${
                activeTab === item.id ? 'bg-blue-600' : 'hover:bg-gray-700'
              }`}
            >
              <item.icon className="h-5 w-5 mr-3" />
              {item.label}
            </button>
          ))}
        </nav>
        <button 
          onClick={onLogout} 
          className="w-full flex items-center px-4 py-3 mt-8 text-red-400 hover:bg-gray-700 rounded-lg transition-colors"
        >
          <LogOut className="h-5 w-5 mr-3" />
          Çıkış Yap
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">
        {activeTab === 'dashboard' && <DashboardContent />}
        {activeTab === 'customers' && <CustomersContent />}
        {activeTab === 'offers' && <OffersContent />}
        {activeTab === 'polices' && <PolicesContent />}
        {activeTab === 'reports' && <ReportsContent />}
        {activeTab === 'payments' && (
          <PlaceholderContent 
            icon={DollarSign} 
            title="Ödeme Yönetimi" 
            description="Ödeme takibi ve tahsilat modülü"
          />
        )}
        {activeTab === 'tasks' && (
          <PlaceholderContent 
            icon={Calendar} 
            title="Görev ve Hatırlatıcılar" 
            description="Poliçe yenileme ve takip sistemi"
          />
        )}
        {activeTab === 'messages' && (
          <PlaceholderContent 
            icon={MessageSquare} 
            title="İletişim Merkezi" 
            description="E-posta ve SMS gönderim modülü"
          />
        )}
        {activeTab === 'settings' && (
          <PlaceholderContent 
            icon={Settings} 
            title="Sistem Ayarları" 
            description="Genel ayarlar ve entegrasyonlar"
          />
        )}
      </div>
    </div>
  );
};

export default AdminPanel;