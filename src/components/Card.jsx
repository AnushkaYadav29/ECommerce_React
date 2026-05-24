import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { ThemeContext } from '../Theme/ThemeProvider'
import { CartContextAPI } from './cartReducer/CartProvider'

const Card = ({ product }) => {
  const { theme } = useContext(ThemeContext)
  const { cartDispatch } = useContext(CartContextAPI)

  function handleAddToCart(p){
    cartDispatch({
      type:"ADD_TO_BAG",
      payload:{
        prod_id:p.id,
        prod_Name:p.name,
        prod_price:p.price
      }
    })
  }

  if (!product) return null;

  return (
    <div 
      className={`card h-100 shadow-sm ${theme === 'light' ? 'bg-white text-dark' : 'bg-dark text-light'}`} 
      style={{ borderRadius: "6px" }}
    >

     
      <div className="text-center p-2">
        <img 
          src={product.image} 
          alt={product.name}
          style={{ height: "150px", objectFit: "contain" }}
        />
      </div>

     
      <div className="card-body d-flex flex-column p-2">

        <p className="mb-1" style={{ fontSize: "14px" }}>
          {product.name}
        </p>

       
        <p className="fw-bold mb-2">
          ₹{product.price}
        </p>

       
        <div className="mt-auto d-flex gap-2">
          <button 
            className="btn btn-primary btn-sm w-50"
            onClick={()=>handleAddToCart(product)}
          >
            Add to Bag
          </button>

          <Link 
            to={`/product/${product.id}`} 
            className='btn btn-outline-secondary btn-sm w-50'
          >
            Explore
          </Link>
        </div>

      </div>
    </div>
  )
}

export default Card