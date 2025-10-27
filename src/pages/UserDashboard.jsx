import { UserCircle, FileCheck, Calendar, Bell } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const UserDashboard = () => {
  const { currentUser } = useAuth();

  const userPolices = [
    { 
      id: 1, 
      type: 'Kasko Sigortası', 
      company: 'Anadolu Sigorta', 
      plate: '34 ABC 123', 
      startDate: '01.01.2024', 
      endDate: '01.01.2025', 
      premium: '₺8.500', 
      status: 'Aktif' 
    },
    { 
      id: 2, 
      type: 'Trafik Sigortası', 
      company: 'Aksigorta', 
      plate: '34 ABC 123', 
      startDate: '01.01.2024', 
      endDate: '01.01.2025', 
      premium: '₺2.300', 
      status: 'Aktif' 
    },
    { 
      id: 3, 
      type: 'DASK', 
      company: 'Allianz', 
      address: 'Kadıköy, İstanbul', 
      startDate: '15.06.2024', 
      endDate: '15.06.2025', 
      premium: '₺450', 
      status: 'Aktif' 
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* User Info Card */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex items-center">
            <UserCircle className="h-16 w-16 text-blue-600 mr-4" />
            <div>
              <h2 className="text-2xl font-bold">Hoş Geldiniz, {currentUser?.name}</h2>
              <p className="text-gray-600">kullanici@demo.com</p>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-6">
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
            <FileCheck className="h-10 w-10 text-blue-600 mb-3" />
            <div className="text-3xl font-bold text-gray-800">{userPolices.length}</div>
            <div className="text-gray-600">Aktif Poliçe</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
            <Calendar className="h-10 w-10 text-green-600 mb-3" />
            <div className="text-3xl font-bold text-gray-800">2</div>
            <div className="text-gray-600">Yaklaşan Yenileme</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
            <Bell className="h-10 w-10 text-orange-600 mb-3" />
            <div className="text-3xl font-bold text-gray-800">1</div>
            <div className="text-gray-600">Bekleyen Teklif</div>
          </div>
        </div>

        {/* Policies Table */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-xl font-bold mb-4">Poliçelerim</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Poliçe Türü</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Şirket</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Detay</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Bitiş Tarihi</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Prim</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">Durum</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {userPolices.map((police) => (
                  <tr key={police.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">{police.type}</td>
                    <td className="px-4 py-3">{police.company}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      {police.plate || police.address}
                    </td>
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
    </div>
  );
};

export default UserDashboard;