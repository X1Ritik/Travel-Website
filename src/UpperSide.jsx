import React, { useState } from 'react';
import { NavLink, useParams } from 'react-router-dom';
// import { NavLink } from 'react-router-dom';
import './UpperSide.css'
const UpperSide = ({place,Price,place1,name}) => {
    
    const[count,setcount] = useState(0);
    function RandomFunction(){
        setcount(count+1);
    }

    return (
        <>
            <div className="box">
                <div className="firstbox" id="smallplace">
                    <div>
                        <i class="fa-solid fa-location-dot" />
                    </div>
                    <div>
                        <p id="small">Destination</p>
                        <p >Ind to {place}</p>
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
                        <i id="spe" class="fa-solid fa-indian-rupee-sign"></i>
                    </div>
                    <div>
                        <p id="small">Price</p>
                        <p>Rs {Price}</p>
                    </div>
                </div>
                <div className="firstbox" id="remove">
                    <div>
                        <i class="fa-solid fa-calendar-days"></i>
                    </div>
                    <div>
                        <p id="small">Date</p>
                        <p>30 Jan</p>
                    </div>
                </div>
                <div className="firstbox" id="book">
                    <p onClick={RandomFunction} type="button">
                        <NavLink to={`/Overview/${place}/${Price}/${place}/${name}`}>
                            Book Place
                        </NavLink>
                    </p>
                </div>
            </div>
        </>
    );
};

export default UpperSide;
