
import React from 'react'
import './Login.css'
const Login = () => {
    return (
        <div className="login">
            <div class="first1">
                <img id="gif" src="./Journey.gif"></img>
            </div>
            <div className="first">
                    <div className='log'>
                        <img id="loginImage" src="logo-1.jpg"></img>
                        <h1>Trip Wise</h1>
                    </div>
                    <form class="frms">
                    <input id="inpts" type="email" placeholder="username-email"></input>
                    <input id="inpts" type="password" placeholder="password"></input>
                    <button id="btn">Sign in</button>
                    </form>
                    <p id="pi"> Are you new ? <a href="/signup">Create new account</a></p>
            </div>
        </div>
    )
}

export default Login
