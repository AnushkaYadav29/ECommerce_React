import React, { useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ProductList from '../components/ProductList'

const Dashboard = ({ loggedUser }) => {

  console.log("Dashboard", loggedUser)

  // Search State
  const [searchTerm, setSearchTerm] = useState("")

  // Category State
  const [category, setCategory] = useState("all")

  return (
    <>
      <Navbar loggedUser={loggedUser} />

      <div className="container-fluid mt-5 pt-4">

        <div className="row">

          {/* Sidebar */}
          <div
            className="col-md-2 bg-dark text-white p-3 shadow"
            style={{
              height: "100vh",
              position: "fixed",
              top: "60px",
              left: 0
            }}
          >

            <h5 className="mb-3">Search</h5>

            <input
              type='search'
              className='form-control mb-3'
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <h6 className="mb-2">Filter by Category</h6>

            <select
              className="form-select mb-3"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >

              <option value="all">All</option>
              <option value="electronics">Electronics</option>
              <option value="fashion">Fashion</option>
              <option value="grocery">Grocery</option>
              <option value="books">Books</option>

            </select>

          </div>

          {/* Products */}
          <div
            className="col-md-10"
            style={{ marginLeft: "16.66%" }}
          >

            <div className="d-flex justify-content-between align-items-center mb-3">

              <h3>Products</h3>

              <p className="text-muted">
                Browse latest items
              </p>

            </div>

            <ProductList
              searchTerm={searchTerm}
              category={category}
            />

          </div>

        </div>

      </div>

      <Footer />
    </>
  )
}

export default Dashboard