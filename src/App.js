import logo from './logo.svg';
import './App.css';
import {BrowserRouter, Route, Routes} from "react-router-dom"
import Header from './components/Header';
import Footer from './components/Allfooter';
import About  from './Pages/About';
import Cart from './Pages/Cart';
import Contact from './Pages/Contact';
import Iphone from './Pages/Iphone';
import Iwatch from './Pages/Iwatch';
import Signin from './Pages/Signin';
import Home from './Pages/Home';
import Product from './Pages/Product';

function App() {
  return (
       <>
       <BrowserRouter>
        
       <div>
        <Header/>
        </div> 

        <Routes>
        
        <Route path='/' element={<Home/>}/>
        <Route path='/products' element={<Product/>}/>
        <Route path="/iphone" element={<Iphone/>} />
        <Route path="/iwatch" element={<Iwatch/>} />
        <Route path="/about" element={<About/>} />
        <Route path="/contact" element={<Contact/>} />
        <Route path="/login" element={<Signin/>} />
        <Route path="/cart" element={<Cart/>} />



        </Routes>

        <div>
        <Footer/>
        </div> 


       </BrowserRouter>
       
       </>
  )
}

export default App;
