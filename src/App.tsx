import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './layouts/Layout';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Product from './pages/Product';
import About from './pages/About';
import Packaging from './pages/Packaging';
import Delivery from './pages/Delivery';
import Care from './pages/Care';

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:slug" element={<Product />} />
          <Route path="/about" element={<About />} />
          <Route path="/packaging" element={<Packaging />} />
          <Route path="/delivery" element={<Delivery />} />
          <Route path="/care" element={<Care />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;

