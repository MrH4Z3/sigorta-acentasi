import { X } from 'lucide-react';
import { useState } from 'react';

const QuoteModal = ({ isOpen, onClose, productTitle }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    insuranceType: productTitle || 'Kasko Sigortası',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Teklif talebiniz alındı! ${formData.name}, en kısa sürede sizinle iletişime geçeceğiz.`);
    onClose();
    setFormData({
      name: '',
      phone: '',
      email: '',
      insuranceType: productTitle || 'Kasko Sigortası',
      message: ''
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">
              {productTitle || 'Sigorta'} Teklifi Al
            </h2>
            <button 
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 transition"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Sigorta Türü</label>
              <select 
                value={formData.insuranceType}
                onChange={(e) => setFormData({...formData, insuranceType: e.target.value})}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              >
                <option>Kasko Sigortası</option>
                <option>Trafik Sigortası</option>
                <option>DASK</option>
                <option>Konut Sigortası</option>
                <option>Sağlık Sigortası</option>
                <option>Seyahat Sigortası</option>
              </select>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Ad Soyad *</label>
                <input 
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                  placeholder="Adınız Soyadınız"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Telefon *</label>
                <input 
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                  placeholder="05XX XXX XX XX"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">E-posta *</label>
              <input 
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                placeholder="ornek@email.com"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Mesajınız (Opsiyonel)</label>
              <textarea 
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                rows="4"
                placeholder="Detayları buraya yazabilirsiniz..."
              ></textarea>
            </div>

            <div className="flex gap-4">
              <button 
                type="button"
                onClick={onClose}
                className="flex-1 bg-gray-200 text-gray-800 py-3 rounded-lg font-semibold hover:bg-gray-300 transition"
              >
                İptal
              </button>
              <button 
                type="submit"
                className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
              >
                Teklif Gönder
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default QuoteModal;