
import Home from './Home';
import Veg from './Veg';
import Nonveg from './Nonveg';
import Cart from './Cart';

import { Link, Route, Routes, BrowserRouter } from 'react-router-dom';
import { useSelector } from 'react-redux';

function App() {
  let cartItems = useSelector(globalState => globalState.cart);

  return (
    <BrowserRouter>
      <Link to="/home">Home</Link>
      <Link to="/veg">Veg</Link>
      <Link to="/nonveg">Nonveg</Link>
      <Link to="/cart">Cart {cartItems.length}</Link>

      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/veg" element={<Veg />} />
        <Route path="/nonveg" element={<Nonveg />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
