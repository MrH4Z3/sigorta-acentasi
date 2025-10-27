import { useState } from 'react';
import QuoteModal from '../components/QuoteModal';
import { Car, Home as HomeIcon, Heart, Plane, Users, FileCheck, Award, TrendingUp, CheckCircle } from 'lucide-react';

const Home = ({ onNavigate }) => {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState('');

  const handleQuoteClick = (productTitle) => {
    setSelectedProduct(productTitle);
    setIsQuoteModalOpen(true);
  };
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Güvenle Geleceğe Bakın
            </h1>
            <p className="text-xl mb-8">
              Tüm sigorta ihtiyaçlarınız için tek adres. Hızlı teklif alın, en uygun fiyatları karşılaştırın.
            </p>
            <button 
              onClick={() => onNavigate('products')}
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              Hemen Teklif Al
            </button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <Users className="h-12 w-12 text-blue-600 mx-auto mb-3" />
              <div className="text-3xl font-bold text-gray-800">12.000+</div>
              <div className="text-gray-600">Mutlu Müşteri</div>
            </div>
            <div className="text-center">
              <FileCheck className="h-12 w-12 text-blue-600 mx-auto mb-3" />
              <div className="text-3xl font-bold text-gray-800">25.000+</div>
              <div className="text-gray-600">Aktif Poliçe</div>
            </div>
            <div className="text-center">
              <Award className="h-12 w-12 text-blue-600 mx-auto mb-3" />
              <div className="text-3xl font-bold text-gray-800">15 Yıl</div>
              <div className="text-gray-600">Tecrübe</div>
            </div>
            <div className="text-center">
              <TrendingUp className="h-12 w-12 text-blue-600 mx-auto mb-3" />
              <div className="text-3xl font-bold text-gray-800">%98</div>
              <div className="text-gray-600">Müşteri Memnuniyeti</div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Sigorta Ürünlerimiz</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Car, title: 'Kasko Sigortası', desc: 'Aracınızı her türlü hasara karşı koruyun' },
              { icon: Car, title: 'Trafik Sigortası', desc: 'Zorunlu trafik sigortası en uygun fiyatlarla' },
              { icon: HomeIcon, title: 'DASK', desc: 'Zorunlu deprem sigortası hızlı ve kolay' },
              { icon: HomeIcon, title: 'Konut Sigortası', desc: 'Evinizi kapsamlı şekilde sigortalayın' },
              { icon: Heart, title: 'Sağlık Sigortası', desc: 'Sağlığınız için en iyi güvence' },
              { icon: Plane, title: 'Seyahat Sigortası', desc: 'Yurt içi ve yurt dışı seyahatlerinizde güvende olun' }
            ].map((product, index) => (
              <div 
                key={index} 
                className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
                onClick={() => onNavigate('products')}
              >
                <product.icon className="h-12 w-12 text-blue-600 mb-4" />
                <h3 className="text-xl font-semibold mb-2">{product.title}</h3>
                <p className="text-gray-600 mb-4">{product.desc}</p>
                <button className="text-blue-600 font-semibold hover:text-blue-700">
                  Teklif Al →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Quote Form */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold mb-6 text-center">Hızlı Teklif Al</h2>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Sigorta Türü</label>
                <select className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none">
                  <option>Kasko Sigortası</option>
                  <option>Trafik Sigortası</option>
                  <option>DASK</option>
                  <option>Konut Sigortası</option>
                  <option>Sağlık Sigortası</option>
                </select>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Ad Soyad</label>
                  <input 
                    type="text" 
                    className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                    placeholder="Ad Soyad" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Telefon</label>
                  <input 
                    type="tel" 
                    className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                    placeholder="05XX XXX XX XX" 
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">E-posta</label>
                <input 
                  type="email" 
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" 
                  placeholder="ornek@email.com" 
                />
              </div>
              <button 
                type="submit" 
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
              >
                Teklif Gönder
              </button>
            </form>
          </div>
        </div>
      </section>
    <QuoteModal 
        isOpen={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
        productTitle={selectedProduct}
      />
    </div>
  );
};

export default Home;