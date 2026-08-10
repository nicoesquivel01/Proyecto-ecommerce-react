import './App.css'
import Home from './assets/layout/home'
import { BrowserRouter as Router, Routes, Route,} from "react-router-dom";
import Nav from './components/Nav';
import ProductosConteiner from './components/productConteiner';
import Carrito from './components/carrito';
import About from './components/About';
import Contacto from './components/Contacto';
import Header from './components/header';
import ProductoDetalle from './components/ProductoDetalle';
import Footer from './components/footer';
import Login2 from './components/login2';
import FormularioProducto from './components/formularioProducto';
import ProtectedRoute from './components/ProtectedRoute';
import Admin from './components/Admin';

function App() {
  



  return (
    <Router>
      
      <div>
        <Header />
        <Nav productosCarrito={ProductoDetalle} />
        

      <Routes basename="/Pre-entrega-Proyecto-ecommerce-React">
        <Route path='/' element={<Home />} />
        {/* <Route path='/login' element={<Login user={usuarioLogeado} admin={adminLogeado} setLogeadoAdmin={manejarAdmin} setLogeadoUser={manejarUser}/>}/> */}
        <Route path='/login' element={<Login2/>}/>
        <Route path='/productos' element={<ProductosConteiner />}/>
        <Route path='/carrito' element={<ProtectedRoute><Carrito/></ProtectedRoute>}/>
        <Route path='/contacto' element={<Contacto/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path="/productos/:id" element={<ProductoDetalle />} />
        <Route path='/admin' element={ <Admin/> } />
        <Route path='/admin/agregarProductos' element={ <FormularioProducto /> } />
        
      </Routes>
      <Footer/>
      </div>
    </Router>
  )
}

export default App
