import logo from './logo.svg';
import './App.css';
import Navbar from './components/navbar';
import { BrowserRouter, Routes ,Route } from 'react-router-dom';
import Home from './pages/Home';
import './all.css';
import Products from './pages/Products';
import React from 'react';



function App() {
  const [count, setcount] = React.useState(
    Number(localStorage.getItem("count")) || "0"
);

  const [showcart, setshowcart] = React.useState(false);
  return (
    <div className="App">
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home count={count} setcount={setcount} showcart={showcart} setshowcart={setshowcart}/>} />
        <Route path="/products" element={<Products count={count} setcount={setcount} showcart={showcart} setshowcart={setshowcart}/>} />
      </Routes>
      </BrowserRouter>
    
    </div>
  );
}

export default App;
