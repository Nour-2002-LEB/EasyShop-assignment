import {Routes, Route} from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Products from './pages/Products';
import Cart from './pages/Cart';
import Footer from './components/Footer';

function App(){
  return(
    <>
      <Navbar/>
      <main className='container'>
        <Routes>
          <Route path='/' element ={<Home/>}/>
          <Route path='/products' element={<Products/>}/>
          <Route path='/cart' element={<Cart/>}/>
          <Route path='*' element={<p>Page not found!</p>}/>
        </Routes>
      </main>
      <Footer/>
    </>
  )
}


export default App;