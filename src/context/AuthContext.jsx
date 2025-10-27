import { createContext, useState, useContext } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userType, setUserType] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);

  const demoUsers = {
    'admin@demo.com': { 
      password: 'admin123', 
      type: 'admin', 
      name: 'Admin Kullanıcı' 
    },
    'kullanici@demo.com': { 
      password: 'kullanici123', 
      type: 'user', 
      name: 'Ahmet Yılmaz' 
    }
  };

  const login = (email, password) => {
    const user = demoUsers[email];
    if (user && user.password === password) {
      setIsLoggedIn(true);
      setUserType(user.type);
      setCurrentUser(user);
      return { success: true, type: user.type };
    }
    return { success: false, message: 'Hatalı giriş bilgileri!' };
  };

  const logout = () => {
    setIsLoggedIn(false);
    setUserType(null);
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider value={{ 
      isLoggedIn, 
      userType, 
      currentUser,
      login, 
      logout 
    }}>
      {children}
    </AuthContext.Provider>
  );
};