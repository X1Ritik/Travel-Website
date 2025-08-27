import React, { useState } from 'react';
import { NavLink, useParams } from 'react-router-dom';
// import { NavLink } from 'react-router-dom';
import './SepBottom.css'

const SepBottom = ({place,Price,place12}) => {
    // const { place,Price } = useParams();
    const[count,setcount] = useState(0);
    function RandomFunction(){
        setcount(count+1);
    }

    return (
        <>
        {/* <div className="box1"> */}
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
                        <i id="pr" class="fa-solid fa-indian-rupee-sign"></i>
                    </div>
                    <div>
                        <p id="small">Price</p>
                        <p >rs {Price}</p>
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
                    <p id="lin"onClick={RandomFunction} type="button">
                        <NavLink to={`/hotel/${place}/${Price}/${place12}`}>
                            Book Place
                        </NavLink>
                    </p>
                </div>
            </div>
         {/* </div> */}
        </>
    );
};

export default SepBottom;
