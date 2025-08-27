import React, { useState } from 'react';
import '@fortawesome/fontawesome-free/css/all.min.css';
import { NavLink } from 'react-router-dom';
import './Bottomhome.css'

const Bottomhome = ({ Place, price }) => {

    return (
        <>
            <div className="box1">
                <div className="firstbox">
                    <div>
                        <i class="fa-solid fa-location-dot" />
                    </div>
                    <div>
                        <p id="small">Destination</p>
                        <p >ind to {Place}</p>
                    </div>
                </div>
                <div className="firstbox" id="remove">
                    <div>
                        <i class="fa-solid fa-signs-post"></i>
                    </div>
                    <div>
                        <p id="small">Type</p>
                        <p>One Way</p>
                    </div>
                </div>
                <div className="firstbox" id="set">
                    <div>
                        <i id="it" class="fa-solid fa-indian-rupee-sign"></i>
                    </div>
                    <div>
                        <p id="small">Price</p>
                        <p>rs {price}</p>
                    </div>
                </div>
                <div className="firstbox"  id="remove">
                    <div>
                        <i class="fa-solid fa-calendar-days"></i>
                    </div>
                    <div>
                        <p id="small">Date</p>
                        <p>30 Jan</p>
                    </div>
                </div>
                <div className="firstbox" id="book">
                    <p type="button">
                            <NavLink className="btnlink" to={`/places/${Place}`}>
                            Book Place
                            </NavLink>
                    </p>
                </div>
            </div>
        </>
    );
};

export default Bottomhome;
