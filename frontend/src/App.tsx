import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import Footer from './components/Footer';
<<<<<<< Updated upstream

import Home from './pages/Home';
import Catalog from './pages/Catalog';
import Auth from './pages/Auth/Auth';
import Profile from './pages/Profile';
import Cart from './pages/Cart';
=======
import Home from './pages/Home/Home';
import Catalog from './pages/Catalog/Catalog';
import Auth from './pages/Auth/Auth';
import Profile from './pages/Profile/Profile';
import Cart from './pages/Cart/Cart';
>>>>>>> Stashed changes
import Admin from './pages/Admin';
import About from './pages/About';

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
