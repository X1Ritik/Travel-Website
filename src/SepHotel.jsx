import React from 'react';
import { useParams } from 'react-router-dom';
import './SepHotel.css';

import image01 from './assets/hotel01.jpg';
import image02 from './assets/hotel02.jpg';
import image03 from './assets/hotel03.jpg';
import image04 from './assets/hotel04.jpg';
import image05 from './assets/hotel05.jpg';
import image06 from './assets/hotel06.jpg';

import image07 from './assets/image07.jpg';
import image08 from './assets/image08.jpg';
import image09 from './assets/image09.jpg';
import image010 from './assets/image010.jpg';
import image011 from './assets/image011.jpg';
import image012 from './assets/image012.jpg';
import image013 from './assets/image013.jpg';
import image014 from './assets/image014.jpg';
import image015 from './assets/image015.jpg';
import image016 from './assets/image016.jpg';
import image017 from './assets/image017.jpg';
import image018 from './assets/image018.jpg';

import img2 from './assets/place2.jpg';
import image1 from './assets/place3.jpg';
import UpperSide from './UpperSide';

const SepHotel = () => {
    const { imagePath, ImagePara, place, address, name, contact, Price, place12 } = useParams();

    const images = {
        'hotel01.jpg': image01,
        'hotel02.jpg': image02,
        'hotel03.jpg': image03,
        'hotel04.jpg': image04,
        'hotel05.jpg': image05,
        'hotel06.jpg': image06,
        'image07.jpg': image07,
        'image08.jpg': image08,
        'image09.jpg': image09,
        'image010.jpg': image010,
        'image011.jpg': image011,
        'image012.jpg': image012,
        'image013.jpg': image013,
        'image014.jpg': image014,
        'image015.jpg': image015,
        'image016.jpg': image016,
        'image017.jpg': image017,
        'image018.jpg': image018,
        'place2.jpg': img2,
        'place3.jpg': image1,
    };

    const decodedImagePath = decodeURIComponent(imagePath);
    const imageSrc = images[decodedImagePath];

    return (

        <div className="randm">
            <UpperSide place={place} Price={Price} place1={place12} name={name} />
            <div className="sepMain">
                <div id="rimg">
                    {imageSrc ? (
                        <img src={imageSrc} alt="Selected Place" />
                    ) : (
                        <p>Image not found</p>
                    )}
                </div>
                <div id="rimg1">
                    <h2>{name}</h2>
                    <p>{ImagePara}</p>
                </div>
                <div id="rimg2">
                    <h2 id="hed">About</h2>
                    <p>Contact: {contact}</p>
                    <p>Address: {decodeURIComponent(address)}</p>
                </div>
            </div>
          
                <div className="app">
                    <h2>Visitor Reviews</h2>
                    <div className="reviewTable">
                        {/* Review Card 1 */}
                        <div className="card">
                            <h3 className="name">Michael Brown</h3>
                            <p className="date">September 15, 2024</p>
                            <p className="reviewText">Absolutely loved the service! Will come back again.</p>
                        </div>

                        {/* Review Card 2 */}
                        <div className="card">
                            <h3 className="name">Emily Davis</h3>
                            <p className="date">September 20, 2024</p>
                            <p className="reviewText">Great experience overall! Highly recommend.</p>
                        </div>

                        {/* Review Card 3 */}
                        <div className="card">
                            <h3 className="name">James Wilson</h3>
                            <p className="date">September 25, 2024</p>
                            <p className="reviewText">The staff was friendly and helpful. Very satisfied!</p>
                        </div>

                        <div className="card">
                            <h3 className="name">Ritk Gajjalwar</h3>
                            <p className="date">September 20, 2024</p>
                            <p className="reviewText">It is not helpfull</p>
                        </div>
                    </div>
                </div>
        </div>
    );
};

export default SepHotel;
