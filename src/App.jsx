
import './App.css'
import Header from './components/Header/Header'
import Shop from './components/Shop/Shop'

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Review from './components/Review/Review';
import Inventory from './components/Inventory/Inventory';
import ProductDetail from './components/ProductDetail/ProductDetail';
import NotFound from './components/NotFound/NotFound';

function App() {
 

  return (
    <>

    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/Shop" element={<Shop />} />

        <Route path="/Review" element={<Review />} />
        <Route path="/Inventory" element={<Inventory/>} />
        <Route path="/ProductCart/:ProductId" element={<ProductDetail/>} />
        
        <Route path='*' element={<NotFound />} />
      </Routes>

      
    </BrowserRouter>
    
      
    </>
  )
}

export default App
