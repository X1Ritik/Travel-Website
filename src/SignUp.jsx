import React from 'react'
import './SignUp.css'

const SignUp = () => {
    return (

        <div className="sign">
            <div className="signup-container">
                <img src="logo-1.jpg" alt="Logo" />
                <h1>TripWise</h1>
                <h2>Create Your Account</h2>
                <form>
                    <label htmlFor="name">Name :</label>
                    <input type="text" id="name" placeholder="Enter your username" />

                    <label htmlFor="email">Email :</label>
                    <input type="email" id="email" placeholder="username" />

                    <label htmlFor="password">Password :</label>
                    <input type="password" id="password" placeholder="password" />

                    <button type="submit">Continue</button>
                </form>
            </div>
        </div>
    )
}

export default SignUp
