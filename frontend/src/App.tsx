import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Header from './components/Header/Header.tsx';
import Footer from './components/Footer/Footer.tsx';

import Home from './pages/Home/Home.tsx';
import Catalog from './pages/Catalog/Catalog.tsx';
import Auth from './pages/Auth/Auth.tsx';
import Profile from './pages/Profile/Profile.tsx';
import Cart from './pages/Cart/Cart.tsx';
import Admin from './pages/Admin/Admin.tsx';
import About from './pages/About/About.tsx';

import './App.css';

function App() {
  return (
    <Router>
      <AuthProvider>
        <CartProvider>
          <div className="app-container">
            <Header />
            <main>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/catalog" element={<Catalog />} />
                <Route path="/about" element={<About />} />
                <Route path="/auth" element={<Auth />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/admin" element={<Admin />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </CartProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
