// SepImage.js
import React from 'react';
import { NavLink, useParams } from 'react-router-dom';
import img1 from './assets/place1.jpg';
import img2 from './assets/place2.jpg';
import img3 from './assets/place3.jpg';
import img4 from './assets/place4.jpg';
import img5 from './assets/place5.jpg';
import img6 from './assets/place6.jpg';
import img7 from './assets/place61.jpg';
import img8 from './assets/place8.jpg';
import img9 from './assets/place9.jpg';
import img10 from './assets/place10.jpg';
import img11 from './assets/place11.jpg';
import img12 from './assets/place12.jpg';
import img13 from './assets/place13.jpg';
import img14 from './assets/place14.jpg';
import img15 from './assets/place15.jpg';
import img16 from './assets/place16.jpg';
import img17 from './assets/place17.jpg';
import img18 from './assets/place18.jpg';

import img07 from './assets/sun.gif';
import img08 from './assets/legimage.jpg';
import img09 from './assets/glassimage.jpg';
import img010 from './assets/bulimage.jpg';
import './SepImage.css';
import SepBottom from './SepBottom';
import UpperSide from './UpperSide';

const SepImage = () => {
    const { imagePath, ImagePara, place, time, Price, place1 } = useParams();

    const images = {
        'place1.jpg': img1,
        'place2.jpg': img2,
        'place3.jpg': img3,
        'place4.jpg': img4,
        'place5.jpg': img5,
        'place6.jpg': img6,
        'place61.jpg': img7,
        'place8.jpg': img8,
        'place9.jpg': img9,
        'place10.jpg': img10,
        'place11.jpg': img11,
        'place13.jpg': img13,
        'place14.jpg': img14,
        'place15.jpg': img15,
        'place16.jpg': img16,
        'place17.jpg': img17,
        'place18.jpg': img18,
    };


    const decodedImagePath = decodeURIComponent(imagePath);
    const imageSrc = images[decodedImagePath];

    return (
        <>
            <div className="randm">
                <SepBottom place={place1} Price={Price} place12={place} />
                <div className="sepMain">
                    <div id="rimg">
                        {imageSrc ? (
                            <img src={imageSrc} alt="Selected Place" />
                        ) : (
                            <p>Image not found</p>
                        )}
                    </div>
                    <div id="rimg1">
                        <h2>{place}, United Kingdom</h2>
                        <p>Time: {time} AM - 6 PM</p>
                        <p>{ImagePara}</p>
                    </div>
                    <h2 id="hed1">Travel Advice</h2>
                    <div className="bottomUp">
                        <div className="bottom">
                            <img src={img07} alt="Best time to visit" />
                            <p>Best time to visit</p>
                        </div>
                        <div className="bottom" id="sp2">

                            <img src={img08} alt="Getting around" />

                            <p>Getting around</p>
                        </div>
                        <div className="bottom" id="sp1">

                            <img src={img09} alt="Local custom" />

                            <p>Local custom</p>
                        </div>
                        <div className="bottom">

                            <img src={img010} alt="Tips from the pros" />

                            <p>Tips from the pros</p>
                        </div>
                    </div>

                    <div className="travel-advice-section">
                        <section>
                            <h3>Best Time to Visit</h3>
                            <p>
                                Planning the best time to visit a destination can significantly impact your experience. Some places
                                are more beautiful during specific seasons, such as spring in Japan for cherry blossoms or winter
                                in Switzerland for snow sports. By understanding weather patterns, public holidays, and peak tourist
                                seasons, you can maximize your enjoyment and avoid large crowds.
                            </p>
                        </section>

                        <section>
                            <h3>Getting Around</h3>
                            <p>
                                Navigating a new city or country can be challenging. Whether it’s mastering public transit systems,
                                figuring out car rentals, or knowing the best rideshare apps, we provide detailed guidance to help
                                you move around efficiently and save time, stress, and money.
                            </p>
                        </section>

                        <section>
                            <h3>Local Customs</h3>
                            <p>
                                Understanding local customs is key to a respectful and memorable travel experience. Every destination
                                has unique cultural practices and social norms. Knowing how to behave in various situations—such as
                                tipping, greeting people, or dressing appropriately for religious sites—can help you engage positively
                                with locals.
                            </p>
                        </section>

                        <section>
                            <h3>Tips from the Pros</h3>
                            <p>
                                Seasoned travelers have valuable tips that can transform your experience. From packing smart to
                                booking cheaper flights and exploring hidden gems, our expert advice will help you travel like a pro
                                and make the most out of your adventures.
                            </p>
                        </section>


                        <div className="app">
                            <h2>Customer Reviews</h2>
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
                </div>
            </div>
        </>
    );
};

const styles = {
    app: {
        textAlign: 'center',
        padding: '20px',
        backgroundColor: '#f8f8f8', // Light background for the app
    },
    reviewTable: {
        display: 'flex', // Use Flexbox to align cards
        justifyContent: 'space-around', // Space them evenly
        flexWrap: 'wrap', // Allow wrapping if screen is narrow
        padding: '20px',
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: '8px',
        boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
        padding: '20px',
        margin: '10px', // Add margin for spacing
        width: '300px', // Fixed width for cards
    },
    name: {
        fontSize: '20px',
        marginBottom: '5px',
    },
    date: {
        fontSize: '14px',
        color: '#888',
        marginBottom: '10px',
    },
    reviewText: {
        fontSize: '16px',
        color: '#555',
        marginTop: '10px',
    },
};


export default SepImage;
