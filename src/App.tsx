import { useState } from 'react';
import { CartProvider } from './contexts/CartContext';
import { Navbar } from './components/Navbar';
import { ProductsPage } from './components/ProductsPage';
import { CartPage } from './components/CartPage';

function App() {
  const [currentPage, setCurrentPage] = useState<'products' | 'cart'>('products');

  return (
    <CartProvider>
      <div className="min-h-screen bg-slate-50">
        <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />
        {currentPage === 'products' ? <ProductsPage /> : <CartPage />}
      </div>
    </CartProvider>
  );
}

export default App;
