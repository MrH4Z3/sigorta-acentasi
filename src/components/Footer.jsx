import { Shield } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center mb-4">
              <Shield className="h-8 w-8 text-blue-400" />
              <span className="ml-2 text-xl font-bold">SigortamNet</span>
            </div>
            <p className="text-gray-400 text-sm">
              Güvenle geleceğe bakın. 15 yıldır yanınızdayız.
            </p>
          </div>
          
          <div>
            <h3 className="font-bold mb-4">Hızlı Linkler</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-gray-400 hover:text-white">Anasayfa</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">Ürünler</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">Kurumsal</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">İletişim</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold mb-4">Ürünler</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-gray-400 hover:text-white">Kasko Sigortası</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">Trafik Sigortası</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">DASK</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white">Konut Sigortası</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold mb-4">İletişim</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Tel: 0850 123 45 67</li>
              <li>Email: info@sigortamnet.com</li>
              <li>Kadıköy / İstanbul</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>© 2024 SigortamNet. Tüm hakları saklıdır.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;