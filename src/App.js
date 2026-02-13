import { Routes, Route, Navigate } from 'react-router-dom';
import { Home } from './components/Home';
import { ProductList } from './components/ProductList';
import { ProductDetail } from './components/ProductDetail';
import { Contact } from './components/Contact';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Admin } from './components/Admin';
import { PageNotFound } from './components/PageNotFound';
import { ContactSd } from './components/ContactSd';
import { ContactEu } from './components/ContactEu';
import { ContactUs } from './components/ContactUs';

import './App.css';
import { ContactOther } from './components/ContactOther';

function App() {
  const user = true;
  return (
    <div className="App">
      <Header />
        <main>
          <Routes>
            <Route path='/' element={<Home />} />  
            <Route path='/products' element={<ProductList />}/>  
            <Route path='/products/:id' element={<ProductDetail />}/>  
            <Route path='/contact' element={<Contact />}>  
              <Route path='sd' element={<ContactSd />} />
              <Route path='eu' element={<ContactEu />} />
              <Route path='us' element={<ContactUs />} />
              <Route path='*' element={<ContactOther />} />
            </Route>
            <Route path='/admin' element={user ? <Admin />: <Navigate to="/products" />}/>  
            <Route path='*' element={<PageNotFound title="404"/>} />
          </Routes>
        </main>
      <Footer />
    </div>
  );
}

export default App;
