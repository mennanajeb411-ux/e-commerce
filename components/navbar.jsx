import React from "react";
function Navbar({count, setcount, showcart, setshowcart}) {
    return(
        
        <nav className="navbar">
  <div className="logo">
    <h2>Menna N</h2>
  </div>

  <ul className="nav-links">
    <li><a href="/">Home</a></li>
    <li><a href="/products">Products</a></li>
    <li><a href="/about">About</a></li>
    <li><a href="/contact">Contact</a></li>
  </ul>

  <div className="icons">
    <div onClick={() => setshowcart(true)}>
  🛒 {count}
</div>
    <i className="fa-solid fa-user" ></i>
  </div>
</nav>
    )
}
export default Navbar;