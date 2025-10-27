import { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Products from './pages/Products';
import UserDashboard from './pages/UserDashboard';
import AdminPanel from './pages/AdminPanel';
import Contact from './pages/Contact';

function AppContent() {
  const [currentPage, setCurrentPage] = useState('home');
  const { isLoggedIn, userType, logout } = useAuth();

  const handleLogout = () => {
    logout();
    setCurrentPage('home');
  };

  const handleNavigate = (page) => {
    setCurrentPage(page);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {currentPage !== 'admin' && (
        <Header 
          isLoggedIn={isLoggedIn}
          userType={userType}
          onLogout={handleLogout}
          onNavigate={handleNavigate}
        />
      )}
      
      <main className="flex-1">
        {currentPage === 'home' && <Home onNavigate={handleNavigate} />}
        {currentPage === 'login' && <Login onNavigate={handleNavigate} />}
        {currentPage === 'products' && <Products />}
        {currentPage === 'user-dashboard' && <UserDashboard />}
        {currentPage === 'admin' && <AdminPanel onLogout={handleLogout} />}
        {currentPage === 'about' && <About />}
        {currentPage === 'contact' && <Contact />}
      </main>
      
      {currentPage !== 'admin' && <Footer />}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;