import React, { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ToastContainer, toast, Bounce } from 'react-toastify'

const LoginPage = ({ setLoggedUSer }) => {

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [regUser, setRegUser] = useState({})

    const inputEmailRef = useRef()

    useEffect(() => {
        inputEmailRef.current.focus()
    }, [])

    const navigate = useNavigate()

    function handleLogin(e) {

        e.preventDefault()

        if (
            email === regUser.email &&
            password === regUser.password
        ) {

            setLoggedUSer(regUser)

            toast.success("Login successful")

            navigate('/dashboard')

        } else {

            toast.error("Invalid credentials", {
                position: "top-center",
                autoClose: 3000,
                theme: "colored",
                transition: Bounce,
            })
        }
    }

    useEffect(() => {

        const regUser1 = JSON.parse(localStorage.getItem("user81"))

        if (regUser1) {
            setRegUser(regUser1)
        }

    }, [])

    return (

        <div
            className="d-flex justify-content-center align-items-center"
            style={{
                height: "100vh",
                background: "linear-gradient(to right, #4facfe, #00f2fe)"
            }}
        >

            <div
                className="card shadow p-4"
                style={{
                    width: "350px",
                    borderRadius: "10px"
                }}
            >

                <h3 className="text-center mb-4">Login</h3>

                <form onSubmit={handleLogin}>

                    <div className="form-floating mb-3">

                        <input
                            type="email"
                            className="form-control"
                            placeholder="Email"
                            ref={inputEmailRef}
                            onChange={(e) => setEmail(e.target.value)}
                        />

                        <label>Email</label>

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
                        Login
                    </button>

                    <p className="text-center">
                        New User? <Link to='/register'>Register</Link>
                    </p>

                </form>

            </div>

            <ToastContainer />

        </div>
    )
}

export default LoginPage