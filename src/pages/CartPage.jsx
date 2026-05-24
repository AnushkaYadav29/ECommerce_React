import React, { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { CartContextAPI } from '../components/cartReducer/CartProvider'

const CartPage = () => {
  const {cartState, cartDispatch} = useContext(CartContextAPI)
  const [cartObject,setCartObject] = useState()
  const [cartProducts, setCartProducts] =useState([])

  useEffect(()=>{
  setCartObject(cartState)
  setCartProducts(cartState.cartProducts)
},[cartState])   
  return (
    <div className="container mt-5 pt-5">

      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Your Shopping Bag </h2>
        <Link to='/dashboard' className="btn btn-outline-secondary">← Back</Link>
      </div>

      <div className="row">

        {/* LEFT: CART ITEMS */}
        <div className="col-md-8">

          {
            cartProducts.length === 0 ? (
              <div className="alert alert-info text-center">
                Your cart is empty 
              </div>
            ) : (
              cartProducts.map((item,i)=>(
                <div key={i} className="card mb-3 shadow-sm p-3">

                  <div className="d-flex justify-content-between align-items-center">

                    {/* Product Info */}
                    <div>
                      <h5 className="mb-1">{item.prod_Name}</h5>
                      <p className="mb-0 text-muted">Price: ₹{item.prod_price}</p>
                    </div>

                    {/* Quantity Controls */}
                    <div className="d-flex align-items-center">
                      <button 
  className="btn btn-outline-danger btn-sm me-2"
  onClick={() => cartDispatch({
    type: "QUANTITY_DECREASE",
    payload: item.prod_id
  })}
>
  -
</button>

<span className="fw-bold">{item.prodQuantity}</span>

<button 
  className="btn btn-outline-success btn-sm ms-2"
  onClick={() => cartDispatch({
    type: "QUANTITY_INCREASE",
    payload: item.prod_id
  })}
>
  +
</button>
                    </div>

                    {/* Total */}
                    <div>
                      <h6>₹ {item.prod_price * item.prodQuantity}</h6>
                    </div>

                  </div>

                </div>
              ))
            )
          }

        </div>

        {/* RIGHT: PRICE DETAILS */}
        <div className="col-md-4">
          <div className="card shadow p-4">

            <h4 className="mb-3">Price Details</h4>

            <div className="d-flex justify-content-between mb-2">
              <span>Items</span>
              <span>{cartObject?.cartLength}</span>
            </div>

            <div className="d-flex justify-content-between mb-2">
              <span>Delivery Charges</span>
              <span>₹{cartObject?.DeliveryCharges}</span>
            </div>

            <div className="d-flex justify-content-between mb-3">
              <span>Platform Fee</span>
              <span>₹{cartObject?.platformFee}</span>
            </div>

            <hr />

            <div className="d-flex justify-content-between fw-bold">
              <span>Total Amount</span>
              <span>₹{cartObject?.totalAmount}</span>
            </div>

            <button className="btn btn-success w-100 mt-4">
              Proceed to Checkout
            </button>

          </div>
        </div>

      </div>
    </div>
  )
}

export default CartPage