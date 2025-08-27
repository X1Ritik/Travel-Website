import React, { useState } from 'react';
import { Carousel } from 'react-responsive-carousel';
import 'react-responsive-carousel/lib/styles/carousel.min.css'; // Import carousel styles
import './Carousel.css';
import Bottomhome from './Bottomhome';
import './Bottomhome.css';

const images = {
    Select: ['thirdImage.jpg'],
    London: ['newImage.jpg'],
    America: ['newImage1.jpg'],
    France: ['main4.jpg'],
    China: ['placeImage.jpg'],
};

const prices = {
    default: 0,
    London: 40000,
    America: 50000,
    France: 45000,
    China: 35000,
};

function Home() {
    const [place, setPlace] = useState('Select');
    const [price, setPrice] = useState(prices.default);

    const handlePlaceChange = (event) => {
        const selectedPlace = event.target.value;
        setPlace(selectedPlace);
        setPrice(prices[selectedPlace]);
    };

    return (
        <div className="home">
            <div className="home1">
                <h1>Your next travel</h1>
                <h1>Destination is  <select id="s1" onChange={handlePlaceChange} defaultValue="????">
                        <option id="special" value="????" disabled>Select Place</option>
                        <option id="common" value="London">London</option>
                        <option id="common" value="America">America</option>
                        <option id="common" value="France">France</option>
                    </select>
                </h1>
                
                <Carousel showThumbs={false}>
                    {images[place]?.map((src, index) => (
                        <div className='images' key={index}>
                            <img  src={src} alt={place} />
                        </div>
                    ))}
                </Carousel>
                <Bottomhome Place={place} price={price} />
            </div>
        </div>
    );
}

export default Home;
