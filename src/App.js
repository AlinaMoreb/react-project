import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { CssBaseline } from '@mui/material';

// 🔹 Компоненты
import Header from './components/Header';
import Footer from './components/Footer';

// 🔹 Страницы
import Home from './pages/Home';
import Categories from './pages/Categories';
import CategoryPage from './pages/CategoryPage.jsx'; 
import AllProducts from './pages/AllProducts';
import Sales from './pages/Sales';
import ProductPage from './pages/ProductPage';
import CartPage from './pages/CartPage';
import NotFound from './pages/NotFound';
import Error404 from './pages/Error404';


function App() {
  return (
    <>
      <CssBaseline />
      <Header />
      <main style={{ minHeight: '80vh', padding: '24px 12px' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/category/:id" element={<CategoryPage />} /> 
          <Route path="/products" element={<AllProducts />} />
          <Route path="/sales" element={<Sales />} />
          <Route path="/product/:id" element={<ProductPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="*" element={<NotFound />} />
          <Route path="/error" element={<Error404 />} />
          <Route path="*" element={<Error404 />} />
       </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;
