import { useState } from 'react';
import QuoteModal from '../components/QuoteModal';
import { Car, Home, Heart, Plane, CheckCircle } from 'lucide-react';

const Products = () => {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState('');

  const handleQuoteClick = (productTitle) => {
    setSelectedProduct(productTitle);
    setIsQuoteModalOpen(true);
  };

  const products = [
    { 
      icon: Car, 
      title: 'Kasko Sigortası', 
      desc: 'Aracınızı çarpma, çarpılma, yangın, hırsızlık ve doğal afetlere karşı koruyun. Kasko sigortası ile güvende olun.',
      features: ['Mini Onarım', 'Cam Kırılması', 'Ferdi Kaza', 'Hukuki Koruma']
    },
    { 
      icon: Car, 
      title: 'Trafik Sigortası', 
      desc: 'Zorunlu trafik sigortası ile yasal sorumluluğunuzu yerine getirin. En uygun fiyatlarla hızlı poliçe.',
      features: ['Online İşlem', 'Hızlı Poliçe', 'Tüm Şirketler', 'Anında Onay']
    },
    { 
      icon: Home, 
      title: 'DASK', 
      desc: 'Zorunlu deprem sigortası ile konutunuzu depreme karşı güvence altına alın.',
      features: ['Devlet Güvenceli', 'Sabit Prim', 'Kolay Başvuru', 'Hızlı Hasar']
    },
    { 
      icon: Home, 
      title: 'Konut Sigortası', 
      desc: 'Evinizi yangın, su baskını, hırsızlık ve doğal afetlere karşı kapsamlı şekilde sigortalayın.',
      features: ['Eşya Sigortası', 'Cam Kırılması', 'Deprem', 'Sorumluluk']
    },
    { 
      icon: Heart, 
      title: 'Sağlık Sigortası', 
      desc: 'Tamamlayıcı ve özel sağlık sigortası ile sağlığınızı güvence altına alın.',
      features: ['Geniş Hastane Ağı', 'Check-Up', 'Diş Tedavisi', 'Gözlük']
    },
    { 
      icon: Plane, 
      title: 'Seyahat Sigortası', 
      desc: 'Yurt içi ve yurt dışı seyahatlerinizde sağlık, bagaj ve iptal güvencesi.',
      features: ['Acil Sağlık', 'Bagaj Kaybı', 'İptal Koruması', '7/24 Asistans']
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        <h1 className="text-4xl font-bold text-center mb-12">Sigorta Ürünlerimiz</h1>
        
        <div className="grid md:grid-cols-2 gap-8">
          {products.map((product, index) => (
            <div key={index} className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
              <product.icon className="h-16 w-16 text-blue-600 mb-4" />
              <h2 className="text-2xl font-bold mb-3">{product.title}</h2>
              <p className="text-gray-600 mb-6">{product.desc}</p>
              
              <div className="space-y-2 mb-6">
                {product.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center text-sm">
                    <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
              
              <button 
  onClick={() => handleQuoteClick(product.title)}
  className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
>
  Teklif Al
</button>
            </div>
          ))}
        </div>
     </div>

      <QuoteModal 
        isOpen={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
        productTitle={selectedProduct}
      />
    </div>
  );
};

export default Products;