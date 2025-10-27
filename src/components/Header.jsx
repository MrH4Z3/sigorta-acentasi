import { Shield, Menu, X, User, LogOut } from 'lucide-react';
import { useState } from 'react';

const Header = ({ isLoggedIn, userType, onLogout, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div 
            className="flex items-center cursor-pointer" 
            onClick={() => onNavigate('home')}
          >
            <Shield className="h-8 w-8 text-blue-600" />
            <span className="ml-2 text-xl font-bold text-gray-800">SigortamNet</span>
          </div>
          
          <nav className="hidden md:flex space-x-6">
            <button onClick={() => onNavigate('home')} className="text-gray-600 hover:text-blue-600">
              Anasayfa
            </button>
            <button onClick={() => onNavigate('products')} className="text-gray-600 hover:text-blue-600">
              Ürünler
            </button>
            <button onClick={() => onNavigate('about')} className="text-gray-600 hover:text-blue-600">
              Kurumsal
            </button>
            <button onClick={() => onNavigate('contact')} className="text-gray-600 hover:text-blue-600">
              İletişim
            </button>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            {isLoggedIn ? (
              <>
                <button 
                  onClick={() => onNavigate(userType === 'admin' ? 'admin' : 'user-dashboard')} 
                  className="flex items-center text-gray-600 hover:text-blue-600"
                >
                  <User className="h-5 w-5 mr-1" />
                  {userType === 'admin' ? 'Admin Panel' : 'Hesabım'}
                </button>
                <button onClick={onLogout} className="flex items-center text-red-600 hover:text-red-700">
                  <LogOut className="h-5 w-5 mr-1" />
                  Çıkış
                </button>
              </>
            ) : (
              <button onClick={() => onNavigate('login')} className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
                Giriş Yap
              </button>
            )}
          </div>

          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden">
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-4 py-2 space-y-2">
            <button onClick={() => { onNavigate('home'); setMobileMenuOpen(false); }} className="block w-full text-left py-2">
              Anasayfa
            </button>
            <button onClick={() => { onNavigate('products'); setMobileMenuOpen(false); }} className="block w-full text-left py-2">
              Ürünler
            </button>
            <button onClick={() => { onNavigate('about'); setMobileMenuOpen(false); }} className="block w-full text-left py-2">
              Kurumsal
            </button>
            <button onClick={() => { onNavigate('contact'); setMobileMenuOpen(false); }} className="block w-full text-left py-2">
              İletişim
            </button>
            {isLoggedIn ? (
              <>
                <button onClick={() => { onNavigate(userType === 'admin' ? 'admin' : 'user-dashboard'); setMobileMenuOpen(false); }} className="block w-full text-left py-2 text-blue-600">
                  {userType === 'admin' ? 'Admin Panel' : 'Hesabım'}
                </button>
                <button onClick={() => { onLogout(); setMobileMenuOpen(false); }} className="block w-full text-left py-2 text-red-600">
                  Çıkış
                </button>
              </>
            ) : (
              <button onClick={() => { onNavigate('login'); setMobileMenuOpen(false); }} className="block w-full text-left py-2 text-blue-600">
                Giriş Yap
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;