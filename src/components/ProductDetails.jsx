import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const ProductDetails = () => {

  const {ID} = useParams()
  const [product,setProduct] = useState()
  const [error, setError] = useState(false)
  const [loading, setLoading] = useState(true)

  async function fetchData() {
    try {
      const res = await fetch('https://674e84f1635bad45618eebc1.mockapi.io/api/v1/zeptoproducts')
      if(!res.ok) {
        setLoading(false)
        setError(true)
      }else{
        const data = await res.json()
        const product = await data.find((p)=>p.id == ID)
        setProduct(product)
        setLoading(false)
        setError(false)
      }
    } catch (error) {
      setLoading(false)
      setError(true)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  if (loading) return <h3 className="text-center mt-5">Loading....</h3>
  if (error) return <h3 className="text-center text-danger mt-5">404 Page</h3>
  if (!product) return <h3 className="text-center mt-5">Product Not Found</h3>

  return (
    <div className="container mt-5 pt-5">
      <div className="row shadow-lg p-4 rounded bg-white">

        
        <div className="col-md-5 text-center">
          <img 
            src={product.image} 
            alt={product.name}
            className="img-fluid rounded"
            style={{ maxHeight: "350px", objectFit: "contain" }}
          />
        </div>

        
        <div className="col-md-7">
          <h2 className="fw-bold">{product.name}</h2>

          <p className="text-muted">{product.category}</p>

          <h3 className="text-success">₹ {product.price}</h3>

          <p>
             {product.rating} / 5
          </p>

          <hr />

          <p>{product.description}</p>

          <div className="mt-4">
            <button className="btn btn-warning me-3 px-4">
               Add to Cart
            </button>

            <button className="btn btn-danger px-4">
               Buy Now
            </button>
          </div>

        </div>
      </div>
    </div>
  )
}

export default ProductDetails