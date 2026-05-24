import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { toast, ToastContainer, Bounce } from 'react-toastify'

const RegisterPage = () => {
    const [name,setName] = useState()
    const [email,setEmail] = useState()
    const [password,setPassword] = useState()

    const handleRegister = (e) =>{
        e.preventDefault()

        const regUser = {
            userName:name,
            email:email,
            password:password
        }

        localStorage.setItem('user81', JSON.stringify(regUser))
        toast.success("Register successful")
    }

  return (
    <div 
      className="d-flex justify-content-center align-items-center"
      style={{ height: "100vh", background: "linear-gradient(to right, #4facfe, #00f2fe)" }}
    >

      <div 
        className="card shadow p-4"
        style={{ width: "350px", borderRadius: "10px" }}
      >

        <h3 className="text-center mb-4">Register</h3>

        <form onSubmit={handleRegister}>

          <div className="form-floating mb-3">
            <input 
              type="text" 
              className="form-control"
              placeholder="Name"
              onChange={(e) => setName(e.target.value)}
            />
            <label>User Name</label>
          </div>

          <div className="form-floating mb-3">
            <input 
              type="email" 
              className="form-control"
              placeholder="Email"
              onChange={(e) => setEmail(e.target.value)}
            />
            <label>Email address</label>
          </div>

          <div className="form-floating mb-4">
            <input 
              type="password" 
              className="form-control"
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
            />
            <label>Password</label>
          </div>

          <button 
            type="submit" 
            className="btn btn-primary w-100 mb-3"
          >
            Register
          </button>

          <p className="text-center mb-0">
            Already registered? <Link to='/'>Login</Link>
          </p>

        </form>

      </div>

      <ToastContainer 
        position="top-center"
        autoClose={3000}
        theme="colored"
        transition={Bounce}
      />

    </div>
  )
}

export default RegisterPage