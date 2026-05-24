import React, { useContext } from 'react'
import { FaShoppingCart } from "react-icons/fa";
import { FaToggleOff, FaToggleOn } from "react-icons/fa6";
import { ThemeContext } from '../Theme/ThemeProvider';
import { Link } from 'react-router-dom';
import { CartContextAPI } from './cartReducer/CartProvider';

const Navbar = ({ loggedUser }) => {

  const { theme, toggleTheme } = useContext(ThemeContext)
  const { cartState } = useContext(CartContextAPI)

  return (
    <nav
  className="navbar navbar-expand-lg px-4 shadow fixed-top"
  style={{
    background: theme === 'light'
      ? "linear-gradient(to right, #4facfe, #00f2fe)"
      : "linear-gradient(to right, #232526, #414345)",
    zIndex: 1000
  }}
>
      <div className="container-fluid">

        <Link className="navbar-brand fw-bold text-white" to="/dashboard">
          ShopVerse
        </Link>

        
        <div className="d-flex align-items-center gap-4 text-white">

          
          <span style={{ fontSize: "14px" }}>
            Hi, {loggedUser?.userName}
          </span>

          
          <Link to='/cart' className="position-relative text-white">
            <FaShoppingCart size={20} />

            <span 
              className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
              style={{ fontSize: "10px" }}
            >
              {cartState?.cartLength}
            </span>
          </Link>

         
          <button 
            onClick={toggleTheme}
            className="btn btn-sm btn-light"
          >
            {theme === "light" ? <FaToggleOff /> : <FaToggleOn />}
          </button>

        </div>

      </div>
    </nav>
  )
}

export default Navbar