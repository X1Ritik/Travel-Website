import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Navbar from './Navbar';
import Home from './Home';
import Contact from './Contact';
import About from './About';
import SignUp from './SignUp';
import Login from './Login';
import PlaceStation from './PlaceStation';
import Help from './Contact';
import Footer from './Footer'
// import SepHotel from './SepHotel';
import Hotel from './Hotel';
import './Hotel.css';
import './Home.css';
import './Contact.css';
import './About.css';
import './App.css';
// import Bottomhome from './Bottomhome';
import SepImage from './SepImage';
import SepHotel from './SepHotel';
import SepBottom from './SepBottom';
import Overview from './Overview';

function App() {
    let router = createBrowserRouter([
        {
            path: "/",
            element: (
                <> 
                    <Navbar />
                    <Home />
                </>
            )
        },
        {
            path: "/contact",
            element: (
                <> 
                    <Navbar />
                    <Contact />
                </>
            )
        },
        {
            path: "/about",
            element: (
                <> 
                    <Navbar />
                    <About />
                </>
            )
        },
        {
            path: "/help",
            element: (
                <> 
                    <Navbar />
                    <Help />
                </>
            )
        },
        {
            path: "/review",
            element: (
                <> 
                    <Navbar />
                    <About />
                </>
            )
        },
        {
            path: "/signup",
            element: (
                <> 
                    <Navbar />
                    <SignUp />
                </>
            )
        },
        {
            path: "/login",
            element: (
                <> 
                    <Navbar />
                    <Login />
                </>
            )
        },
        {
            path: "/places/:place",
            element: (
                <> 
                    <Navbar />
                    <PlaceStation />
                </>
            )
        },
        {
            path: "/image/:imagePath/:ImagePara/:place/:time/:Price/:place1",
            element: (
                <>
                    <Navbar />
                    <SepImage />
                    <Footer/>
                </>
            )
        },
        {
            path: "/hotel/:place/:Price/:place12",
            element: (
                <>
                    <Navbar />
                    <Hotel />
                </>
            )
        },
        {
            path: "/overview/:place/:Price/:place1/:name",
            element: (
                <>
                    <Navbar />
                    <Overview/>
                    <Footer/>
                </>
            )
        },
        {            
            path: "/image/:imagePath/:ImagePara/:place/:address/:name/:contact/:Price/:place12",
            element: (
                <>
                    <Navbar />
                    <SepHotel />
                    <Footer/>
                </>
            )
        },
    ]);

    return (
        <div className="main">
            <RouterProvider router={router} /> 
        </div>
    );
}

export default App;
