// import React from 'react'
import { useParams, NavLink } from 'react-router-dom';
import React, { useEffect, useState } from 'react';
import img1 from './assets/hotel1.jpg';
import img2 from './assets/hotel2.jpg';
import img3 from './assets/hotel3.jpg';
import img4 from './assets/hotel4.jpg';
import img5 from './assets/hotel5.jpg';
import img6 from './assets/hotel6.jpg';

import InImage1 from './assets/InImage-2.png';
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

import UpperSide from './UpperSide';
import SepBottom from './SepBottom';

const Hotel = () => {
    const { place, Price, place12 } = useParams();

    const [click, setClick] = useState(0);
    const [id, setId] = useState(-1);

    useEffect(() => {
        let newId = -1;
        // let newPrice = Price;

        if (place === "London") {
            newId = 0;
            // newPrice = 500;
        } else if (place === "America") {
            newId = 1;
            // newPrice = 600;
        } else if (place === "France") {
            newId = 2;
            // newPrice = 700;
        } else if (place === "China") {
            newId = 3;
            // newPrice = 800;
        }
        setId(newId);
        // setPrice(Price);
        setClick(parseInt(Price));
    }, [place]);

    const ClickFun = (rate) => {
        let add1 = click + parseInt(rate);
        setClick(add1);
    };

    const data = [
        {
            image1: image01,
            image2: image02,
            image3: image03,
            image4: image04,
            image5: image05,
            image6: image06,
            address1: "The Strand, London WC2R 0EZ England",
            address2: "356-364 Grays Inn Road Willings House, London WC1X 8BH England",
            address3: "51 Bedford Street, London WC2R 0PZ England",
            address4: "20 Middlesex Street, London E1 7EX England",
            address5: "225 Edgware Road, London W2 1JU England",
            address6: "18 Lodge Road St. John's Wood, London NW8 7JT England",
            contact1: "00 44 20 7836 2300",
            contact2: "00 44 20 7836 2300",
            contact3: "2031461790",
            contact4: "2031461790",
            contact5: "00 1 888-446-6677",
            contact6: "00 44 20 7722 7722",
            name1: "The Savoy",
            name2: "Travelodge London Central Kings Cross",
            name3: "The Resident Covent Garden",
            name4: "Travelodge London City Hotel",
            name5: "Hilton London Metropole",
            name6: "Danubius Hotel Regents Park",
            // w1: "https://www.thesavoylondon.com/?utm_source=tripadvisor&utm_medium=referral&utm_campaign=business_advantage",
            // w2: "https://uniacco.com/get-expert-help/uk/london?utm_source=bing&utm_medium=cpc&utm_campaign=src-generic-city-london-geo-all&utm_term=accommodation%20near%20london&utm_content=accommodation-broad&msclkid=5090ca638f7611baf107ace579a9c510",
            // w3: "https://www.residenthotels.com/covent-garden/",
            // w4: "https://www.guestreservations.com/travelodge-london-central-city-road/booking?msclkid=5859197d78411bbfc21e7ffb85778ed0",
            para1: "Historic and elegant hotel boasting impeccable facilities and outstanding service. Noted for its exceptional butler service and renowned afternoon tea.",
            para2: "Centrally located near major stations, in a lovely old building offering good value for money. Rooms are clean, tidy, with extra touches.",
            para3: "Strategically located near transport hubs and popular attractions, this modern hotel offers rooms with efficient kitchenettes. ",
            para4: "Prime location near iconic landmarks like Tower Bridge and The Tower, and Aldgate tube station for easy city exploration. Near Brick Lane's famous curry.",
            para5: "Centrally located near Paddington station and Edgware Road, providing easy access to Heathrow Express. Commended for its well-maintained executive lounge and standout Bow Bar.",
            para6: "Centrally located hotel offering clean, comfortable rooms with great views. Notable for friendly staff, proximity to key attractions like Lord's Cricket Ground, and the tranquil St. John's Wood area.",

            SepPara1: "Historic and elegant hotel boasting impeccable facilities and outstanding service. Noted for its exceptional butler service and renowned afternoon tea. Offers stunning river views and diverse cuisine options. Luxurious bars serve memorable cocktails amidst beautiful surroundings.The Savoy is the only luxury hotel on the River Thames. The ballet, opera, and theatre of vibrant Covent Garden are just steps away, with the City, world-renowned museums and galleries, and the designer shopping of Knightsbridge and Mayfair within easy reach. The Savoy has been woven into the fabric of London for almost 130 years, with exceptional service and memorable experiences at the heart of everything. Our team work hard to prepare for our guests and have implemented a range of measures to look after your well-being, but one thing remains a constant – the warmth of our Savoy welcome.",
            SepPara2: "Welcome to Travelodge London Central Kings Cross, your London “home away from home.” Travelodge London Central Kings Cross aims to make your visit as relaxing and enjoyable as possible, which is why so many guests continue to come back year after year.Close to some of London's most popular landmarks, such as Covent Garden (1.3 mi) and Coca-Cola London Eye (1.9 mi), Travel Lodge London is a great destination for tourists.Guest rooms offer a flat screen TV, and Travelodge London makes getting online easy as public wifi is available.In addition, guests can enjoy breakfast during their visit.",
            SepPara3: "Renowned for its elegant central Piazza, charming independent market stalls, vibrant street performers, and for having some of the best luxury shopping and fine dining in the capital, not to mention being home to the world-famous Royal Opera House and West End theatres, Covent Garden is one of London's most enchanting and inspirational destinations. The Resident Covent Garden is just a 3-minute walk from the main central Piazza (and within a 5-minute walk from both Covent Garden and Charing Cross stations), providing an oasis of calm right in the heart of London. The Resident Covent Garden offers 57 stylish and thoughtfully designed contemporary bedrooms, each featuring bespoke furniture, hand-made locally in West London, luxurious throws and cushions made from natural fibres woven on the Isle of Bute, Scotland, and special edition Paul Smith Anglepoise lamps, symbolising the brand’s focus on quality British design and craftsmanship.",
            SepPara4: "Travelodge London City hotel is an excellent choice for travelers visiting London, offering a family-friendly environment alongside many helpful amenities designed to enhance your stay.You’ll enjoy relaxing rooms that offer a flat screen TV, and you can stay connected during your stay as Travelodge London City hotel offers guests paid wifi.Plus, Travelodge London City hotel offers an on-site restaurant, providing a pleasant respite from your busy day.Nearby landmarks such as Covent Garden (2.1 mi) and Coca-Cola London Eye (2.1 mi) make Travelodge London City hotel a great place to stay when visiting London.While in London, you may want to check out some of the restaurants that are a short walk away from Travelodge London City hotel, including Coppa Club - Tower Bridge (0.5 mi), Duck and Waffle (0.3 mi), and Aqua Shard (0.9 mi).Looking to explore? Then look no further than Tower of London (0.5 mi), Sky Garden (0.5 mi), and The View from The Shard (0.9 mi), which are some popular London attractions – all conveniently located within walking distance of the hotel",
            SepPara5: "Perfectly located in Central London, Hilton London Metropole is the ideal hotel for business and leisure guests. Just 10 minutes away from Oxford Street, Hyde Park and Marble Arch, and 5 minutes from Paddington Station, the journey to our hotel from Heathrow Airport is swift, taking only 15 minutes so that you can discover the best of London in no time! With four uniquely themed spaces, we've got all your cravings covered. From a quick snack at our Tyburn Market, to a delicious locally sourced meal at our restaurant, Tyburn Kitchen, or even a one-of-a-kind cocktail at our edgy destination bar, Bow Bar, you can have a complete London experience without even stepping out of the hotel. All of our hotel rooms offer wireless internet access. Wireless internet is also available throughout our hotel, free of charge. Choosing an Executive Room or one of our Suites gives you access to our great Executive Lounge. On a gym grind? Come over to our 200 sqm gym and have your gym session.",
            SepPara6: "Situated in the heart of St. John’s Wood, one of the most sought after residential areas in London, the 4 star Danubius Hotel Regents Park is a hidden gem that provides a convenient base for both business and leisure guests thanks to its proximity to central London and transport links. This truly unique London hotel boasts an excellent location, right opposite Regent's Park and the iconic Lord’s Cricket Ground and is within walking distance from Madame Tussaud’s, London Zoo, The Sherlock Holmes Museum, Baker Street and the famous Abbey Road Studios, making it the ideal choice for travelers. Upon arrival, guests will experience a warm welcome and discover the comfort and continental style of the 370 tastefully decorated bedrooms and suites, all perfectly equipped to ensure guests find all of the amenities they need, including free Wi-Fi, writing desk with chair, in-room laptop-sized safe and smart TV.",
            prize1: 12000,
            prize2: 9000,
            prize3: 10000,
            prize4: 5900,
            prize5: 10000,
            prize6: 12000
        },
        {
            image1: image07,
            image2: image08,
            image3: image09,
            image4: image010,
            image5: image011,
            image6: image012,
            name1: "The Plaza New York - A Fairmont Managed Hotel",
            name2: "Waldorf Astoria New York",
            name3: "The Maybourne Beverly Hills",
            name4: "Hotel Del Coronado",
            name5: "The Biltmore Los Angeles",
            name6: "The Drake Hotel",
            address1: "768 Fifth Avenue, New York City, NY 10019",
            address2: "301 Park Avenue, New York City, NY 10022-6844",
            address3: "225 North Canon Drive, Beverly Hills, CA 90210-5301",
            address4: "1500 Orange Ave, Coronado, CA 92118",
            address5: "506 S. Grand Ave, Los Angeles, CA 90071-2602",
            address6: "1150 Queen St W, Toronto, Ontario M6J 1J3 Canada",
            contact1: "00 1 646-663-4630",
            contact2: "00 1 866-886-2818",
            contact3: "00 1 424-336-8630",
            contact4: "00 1 844-442-8746",
            contact5: "00 1 213-624-1011",
            contact6: "00 1 647-694-7282",
            para1: "Striking the balance between its storied past and limitless future, The Plaza is the ultimate New York City luxury lifestyle destination - an iconic urban.",
            para2: " Temporarily closed Waldorf Astoria New York is temporarily closed while undergoing a complete renovation and restoration. When this historic property reopens.",
            para3: "Located in the epicenter of Los Angeles, The Maybourne Beverly Hills is ideally situated for shopping and dining along Rodeo Drive.",
            para4: "On the edge of the Pacific, where powdery white sands sparkle like gold, the legendary Hotel del Coronado, Curio Collection by Hilton.",
            para5: "The historic Millennium Biltmore Hotel has been a legendary Los Angeles landmark since 1923. With exquisite Spanish-Italian Renaissance architecture.",
            para6: "Welcome to The Drake Hotel, a Toronto destination rooted in contemporary art, culture, genuine hospitality and proudly celebrating our local surroundings .",
            SepPara1: "Striking the balance between its storied past and limitless future, The Plaza is the ultimate New York City luxury lifestyle destination - an iconic urban resort with a new and contemporary spirit. From feast to fete, The Plaza’s extraordinary portfolio of refined experiences is enjoyed by all who pass through the iconic revolving door. Guests are invited to revel in the magic of Afternoon Tea in The Palm Court or savor the sights in the elegant Champagne Bar. The Plaza Hotel offers 282 distinctive guestrooms, including 102 luxurious suites, which boast the largest square footage of any luxury hotel in New York City. From the sumptuous decor to the impeccable white glove service, The Plaza is an extraordinary hotel that offers every indulgence. For our suite guests, The Plaza is pleased to offer Butler Service 24 hours a day.",
            SepPara2: "Temporarily closed Waldorf Astoria New York is temporarily closed while undergoing a complete renovation and restoration. When this historic property reopens, it will feature restored public and event spaces, guest rooms and suites, along with luxury condominium residence. New York’s grandest landmark hotel, the city's first sky-scraper hotel opened on October 31, 1931 occupying an entire city block of midtown Manhattan and has been an internationally recognized symbol of elegance and grace for more than 100 years.",
            SepPara3: "Located in the epicenter of Los Angeles, The Maybourne Beverly Hills is ideally situated for shopping and dining along Rodeo Drive. The hotel features 203 accommodations including 57 suites and a variety of destinations for experiencing culinary creativity and contemporary comfort. At The Terrace you can dine under the stars on Mediterranean-influenced entrées with local ingredients. The Maybourne Café offers all-day casual dining and a selection of juices, coffees, teas and pastries to grab on the go. The legendary New York City restaurant Dante makes its west coast debut with Dante Beverly Hills, located on our 9th floor rooftop. The Maybourne Bar serves classic and innovative creations expertly conceived by our head mixologist while The Cigar and Whiskey Bar is home to one of the world’s most exclusive collections of each. The 20,000 sq ft spa includes a wellness mineral pool and newly-renovated 24 hour fitness facility while the expansive rooftop pool offers panoramic city views.",
            SepPara4: "On the edge of the Pacific, where powdery white sands sparkle like gold, the legendary Hotel del Coronado, Curio Collection by Hilton, offers a magical beachfront experience unrivaled on the West Coast. An iconic presence since 1888",
            SepPara5: "The historic Millennium Biltmore Hotel has been a legendary Los Angeles landmark since 1923. With exquisite Spanish-Italian Renaissance architecture, including stunning hand-painted ceilings, it's rich history is most noted for its connection with the Oscars - the founding banquet for the Academy of Motion Picture Arts and Sciences was held in the Crystal Ballroom in 1927, where the original Oscar statuette was sketched on a Biltmore napkin, and eight Academy Awards banquets were held in the Biltmore Bowl during the '30s and '40s.",
            SepPara6: "Welcome to The Drake Hotel, a Toronto destination rooted in contemporary art, culture, genuine hospitality and proudly celebrating our local surroundings along with the communities we serve. Since opening our doors in 2004, we have sought to create a neighbourhood hub that provides a unique sense of place; to bridge the art of the moment with intentional hospitality, to ignite curiosity within travellers, revellers, neighbours and our local friends. Each of our 51 guestrooms are wired for instant tech and have a little something special for every guest. With an eclectic and constantly changing program of performance and visual art, in addition to an ever-growing permanent art collection, The Drake Hotel is also home to Drake Underground connecting diverse audiences to new music and to Toronto's vibrant culture. We invite you to experience our great seasonal menus, a robust cocktail list, a vibrant local culture, carefully curated curiosities and genuine hospitality.",
            prize1: 10000,
            prize2: 12000,
            prize3: 20000,
            prize4: 12000,
            prize5: 9000,
            prize6: 18000,
        },
        {
            image1: image013,
            image2: image014,
            image3: image015,
            image4: image016,
            image5: image017,
            image6: image018,
            name1: "Hotel Malte - Astotel",
            name2: "Hotel Astra Opera",
            name3: "Hotel Maison Mere",
            name4: "Hotel Astoria - Astotel",
            name5: "Hotel Joke - Astotel",
            name6: "Hotel 34B - Astotel",
            address1: "63 rue de Richelieu, 75002 Paris France",
            address2: "29 rue de Caumartin, 75009 Paris France",
            address3: "7 Rue Mayran, 75009 Paris France",
            address4: "42 rue de Moscou, 75008 Paris France",
            address5: "69 Rue Blanche, 75009 Paris France",
            address6: "34 Rue Bergère, 75009 Paris France",
            contact1: "00 33 1 44 58 94 94",
            contact2: "00 33 1 42 65 15 15",
            contact3: "00 33 1 42 80 00 00",
            contact4: "00 33 1 42 93 63 53",
            contact5: "00 33 1 40 40 71 71",
            contact6: "00 33 1 47 70 34 34",
            prize1: 14000,
            prize2: 17000,
            prize3: 19000,
            prize4: 8000,
            prize5: 9000,
            prize6: 8500,
            para1: "Well-located chain hotel offering access to amenities across properties. Known for spacious duplex rooms and a generous, all-day complimentary snack bar, loved by families. Excellent customer service.",
            para2: "Centrally located hotel with serene spa, comfortable rooms, and professional staff. Offers spacious, uniquely decorated rooms, stocked mini bar, and a cozy lounge. Excellent value for money.",
            para3: "Chic boutique hotel in Paris with modern decor, comfortable beds, and welcoming staff. Offers top-notch service, delicious food and drinks, and a cozy atmosphere. Conveniently located near Cadet station.",
            para4: "Well-located, cozy hotel offering a range of breakfast options and complimentary snacks/drinks throughout the day. Noted for friendly staff, quality service, and a free mini bar in rooms. Close to metro station for easy travel.",
            para5: "Quirky, clean hotel with spacious rooms and imaginative decor. Offers complimentary snacks and drinks, including in-room mini bar. Prime location near metro stations and popular landmarks.",
            para6: "Chic hotel in Paris, convenient for shopping, nightlife, and metro access. Offers large, comfortable rooms, complimentary mini bar, free drinks and snacks. Noted for its cozy atmosphere and friendly staff.",
            SepPara1: "Located in the 2nd district next to the Stock Exchange, the Louvre and Place des Victoires, Hotel Malta provides a superb location for a memorable stay. Whether you want to shop in the heart of the department store neighbourhood or visit one of the main business centres of Paris, Malta Hotel is the place to be. Elegantly concealed behind a facade dating from the seventeenth century, let yourself be seduced by our garden patio, a pleasurable experience on sunny days, our cozy breakfast room, and the relaxing atmosphere of our lobby. After the warm welcome by our professional team, always at your disposal, you will appreciate the comfort of our rooms decorated in an elegant and timeless design. A convenient location , caring personnel and warm atmosphere make Malta Hotel the perfect place for your stay in the capital, whether traveling with family or on your own.",
            SepPara2: "The Hotel Astra is located in the 9th arrondissement, just a stone's throw from the Opéra Garnier, the Grands Boulevards, Place Vendôme and Rue de la Paix. Ideally situated close to the capital's business centers, our 4-star establishment invites you to enjoy yourself, thanks to its location in the heart of the theater district and the Grands Magasins, the must-see sites of the City of Light. You'll also have easy access to Disneyland Paris. Welcomed by our attentive, discreet and friendly team, you'll be charmed by our 73 themed rooms, inviting you on a journey through the worlds of the Bouglione circus, dancer-star Marie-Agnès Gillot, astronaut Claudie Haigneré, and French actor and director Daniel Auteuil.",
            SepPara3: "Welcome to Maison Mère, a hotel with a distinctive identity, nestling in the heart of Paris, in the Village Montholon, an authentic district of the 9th arrondissement. A home full of character, Parisian but against the grain, leaving nothing to chance. A cosy nest, the 51 rooms and 2 suites are equipped with state-of-the-art technology and comfort, decorated in a vintage style that we've come across time and time again, and become an extension of your home. Maison Mère is much more than a hotel: it's a festive home and a creative breeding ground, with an evolving art gallery and a designer pop-up store. Nectar, the restaurant and cocktail bar, offers a gastronomic experience. The coworking café is the ideal place for team building or business lunches. Maison Mère is centrally located in Paris, within a 10-minute walk of Grands Boulevards and Gare du Nord.",
            SepPara4: "At the heart of a quiet street between Opera and major department stores , a short walk from the Gare Saint Lazare, close to Rome station, the Astoria Opera Hotel sits in a central location with direct access to the Champs Elysees - within 10 minutes via Metro, or to the picturesque neighborhood of Montmartre. Our professional and caring staff will welcome you in our cozy lobby, fitted with comfortable leather sofas. Our 86 rooms are decorated with warm colours and contemporary furnishings. They are all carpeted, equipped with satellite TV and feature a private bathroom with hairdryer. This welcoming and cozy atmosphere is intended to make your stay as relaxing and comfortable as possible.",
            SepPara5: "Located in the 9th district, between Montmartre and Opera, the hotel Joke Astotel is the ideal place to fully enjoy the Parisian lifestyle. The big Department Stores (Galeries Lafayette and the Printemps) and famous theatres neighboring the hotel will satisfy your shopping needs and allow you quick access to the many cultural events of the city. The unique and modern interior design hidden by the Haussman-style facade of this Parisian hotel will provide cheerfulness and joie de vivre for residing clients. In addition, the architect P. Maidenberg's play on light with mirrors and big soundproof windows will guarantee comfort and peace of mind in this warm, playful, and one-of-its-kind ambience. Thanks to its surprising and joyful atmosphere, as well as its generous breakfast, 24-hour reception, and free Wi-Fi available in the whole building, the dedicated staff of the Joke Astotel will do its best to indulge your every need so that your stay with us is an unforgettable experience!",
            SepPara6: "You'll be amazed by the 100% French interiors at Hotel 34B. This 3-star hotel, ideal for a cultural holiday or shopping trip in Paris, is close to the Galeries Lafayette, Printemps Haussmann and Grand Boulevards. Culture fans will enjoy the hotel's closeness to the Folies Bergères, Opéra Garnier and Musée Grévin. Right next to a metro station on lines 8 and 9, you can travel all over Paris in a flash. A charming 3-star hotel in Paris' 9th arrondissement, with its delicate and detailed design, Hotel 34B stands out from the crowd. The interior decoration and French soul of the hotel ensure a purely Français experience! With its innovative and original design and 3-star service, you will be delighted by Hotel 34B. Stay in one of its 128 rooms, each decorated in an unusual style. Exceptional comfort with high quality, spacious 2-metre beds. Use the free WiFi to organise your days. Enjoy your breakfast with fresh and varied produce in the cosy lobby, then relax on the comfy sofas in the lounge. Travel guides and other books on France are at your disposal, to introduce you to the riches of the country and perhaps help you organise your trips. Soft drinks and snacks are available at the open bar in the afternoon. The attentive staff and warm atmosphere at Hotel 34B will make your stay in Paris truly memorable.",
        },
    ];

    const currentData = data[id];

    return (
        <>
            <div className='PlaceStation'>
                <UpperSide place={place} Price={click} place1={place12} />
                <h1 id="head">Recommended Hotel in {place}</h1>
                {currentData ? (
                    <>
                        <div className="firstbar">
                            {currentData.image1 && (
                                <div className="place">
                                    <div className="imageinside">
                                        <NavLink to={`/image/${currentData.image1.split('/').pop()}/${currentData.SepPara1}/${place}/${currentData.address1}/${currentData.name1}/${currentData.contact1}/${click}/${place12}`}>
                                            <img id="placeimage" src={img1} alt="Place 1" />
                                        </NavLink>
                                        <p className='text'>{currentData.prize1} rs</p>
                                    </div>
                                    <div className="inside">
                                        <p id="para">{currentData.para1}</p>
                                        {/* <img id="In" src={InImage1} alt="InImage1" /> */}
                                        <button id="butn" onClick={() => ClickFun(currentData.prize1)}>Pick-Place</button>
                                    </div>
                                </div>
                            )}
                            {currentData.image2 && (
                                <div className="place">
                                    <div className="imageinside">
                                        <NavLink to={`/image/${currentData.image2.split('/').pop()}/${currentData.SepPara2}/${place}/${currentData.address2}/${currentData.name2}/${currentData.contact2}/${click}/${place12}`}>
                                            <img id="placeimage" src={img2} alt="Place 1" />
                                        </NavLink>
                                        <p className='text'>{currentData.prize2} rs</p>
                                    </div>
                                    <div className="inside">
                                        <p id="para">{currentData.para2}</p>
                                        {/* <img id="In" src={InImage1} alt="InImage1" /> */}
                                        <button id="butn" onClick={() => ClickFun(currentData.prize2)}>Pick-Place</button>
                                    </div>
                                </div>
                            )}
                        </div>
                        <div className="firstbar">
                            {currentData.image3 && (
                                <div className="place">
                                    <div className="imageinside">
                                        <NavLink to={`/image/${currentData.image3.split('/').pop()}/${currentData.SepPara3}/${place}/${currentData.address3}/${currentData.name3}/${currentData.contact3}/${click}/${place12}`}>
                                            <img id="placeimage" src={img3} alt="Place 1" />
                                        </NavLink>
                                        <p className='text'>{currentData.prize3} rs</p>
                                    </div>
                                    <div className="inside">
                                        <p id="para">{currentData.para3}</p>
                                        {/* <img id="In" src={InImage1} alt="InImage1" /> */}
                                        <button id="butn" onClick={() => ClickFun(currentData.prize3)}>Pick-Place</button>
                                    </div>
                                </div>
                            )}
                            {currentData.image4 && (
                                <div className="place">
                                    <div className="imageinside">
                                        <NavLink to={`/image/${currentData.image4.split('/').pop()}/${currentData.SepPara4}/${place}/${currentData.address4}/${currentData.name4}/${currentData.contact4}/${click}/${place12}`}>
                                            <img id="placeimage" src={img4} alt="Place 1" />
                                        </NavLink>
                                        <p className='text'>{currentData.prize4} rs</p>
                                    </div>
                                    <div className="inside">
                                        <p id="para">{currentData.para4}</p>
                                        {/* <img id="In" src={InImage1} alt="InImage1" /> */}
                                        <button id="butn" onClick={() => ClickFun(currentData.prize4)}>Pick-Place</button>
                                    </div>
                                </div>
                            )}
                        </div>
                        <div className="firstbar">
                            {currentData.image5 && (
                                <div className="place">
                                    <div className="imageinside">
                                        <NavLink to={`/image/${currentData.image5.split('/').pop()}/${currentData.SepPara5}/${place}/${currentData.address5}/${currentData.name5}/${currentData.contact5}/${click}/${place12}`}>
                                            <img id="placeimage" src={img5} alt="Place 1" />
                                        </NavLink>
                                        <p className='text'>{currentData.prize5} rs</p>
                                    </div>
                                    <div className="inside">
                                        <p id="para">{currentData.para1}</p>
                                        {/* <img id="In" src={InImage1} alt="InImage1" /> */}
                                        <button id="butn" onClick={() => ClickFun(currentData.prize5)}>Pick-Place</button>
                                    </div>
                                </div>
                            )}
                            {currentData.image6 && (
                                <div className="place">
                                    <div className="imageinside">
                                        <NavLink to={`/image/${currentData.image6.split('/').pop()}/${currentData.SepPara6}/${place}/${currentData.address6}/${currentData.name6}/${currentData.contact6}/${click}/${place12}`}>
                                            <img id="placeimage" src={img6} alt="Place 1" />
                                        </NavLink>
                                        <p className='text'>{currentData.prize6} rs</p>
                                    </div>
                                    <div className="inside">
                                        <p id="para">{currentData.para2}</p>
                                        {/* <img id="In" src={InImage1} alt="InImage1" /> */}
                                        <button id="butn" onClick={() => ClickFun(currentData.prize6)}>
                                            Pick-Place
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                        {/* <SepBottom place={place} Price={click} /> */}
                    </>
                ) : (
                    <p>No data available</p>
                )}
            </div>
        </>
    );
}
export default Hotel
