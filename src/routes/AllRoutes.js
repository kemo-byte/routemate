import { Routes, Route,Navigate } from "react-router-dom"
import { Home , ProductList, ProductDetail , Contact, Admin , PageNotFound , ContactSd, ContactEu, ContactUs , ContactOther } from '../pages/index';

export const AllRoutes = () => {
    const user = true;

  return (
    <>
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
    </>
  )
}
