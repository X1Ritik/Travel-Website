import React, { useEffect, useState } from 'react';
import { useParams, NavLink } from 'react-router-dom';
import './PlaceStation.css';
// import img1 from './assets/place1.jpg';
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
import InImage1 from './assets/InImage-2.png';
import SepBottom from './SepBottom';
import { Alert } from 'bootstrap';

const PlaceStation = () => {
    const { place } = useParams();
    const [click, setClick] = useState(0);
    const [count, setCount] = useState(0);
    const [price, setPrice] = useState(0);
    const [id, setId] = useState(-1);

    useEffect(() => {
        let newId = -1;
        let newPrice = -1;

        if (place === "London") {
            newId = 0;
            newPrice = 40000;
        } else if (place === "America") {
            newId = 1;
            newPrice = 50000;
        } else if (place === "France") {
            newId = 2;
            newPrice = 45000;
        } else if (place === "China") {
            newId = 3;
            newPrice = 35000;
        }
        else if (place == "Select") {
            alert("Please select a correct place.");
        }
        setId(newId);
        setPrice(newPrice);
        setClick(newPrice);
    }, [place]);

    const ClickFun = (rate, id) => {
        if (count < 1) {
            let add = rate + price;
            setClick(add);
            setCount(count + 1);
        } else {
            let add1 = click + rate;
            setClick(add1);
        }
    };

    const data = [
        {
            image1: img1,
            image2: img2,
            image3: img3,
            image4: img4,
            image5: img5,
            image6: img6,
            para1: "TOWER-BRIDGE  -:  Iconic London landmark and one of Britain's best loved historic sites ",
            para2: "YEOMAN WARDERES -: The Tower of London is a 1,000 year old castle that protects the Crown Jewels. ",
            para3: "BATERSEA POWER STATION -: The iconic Grade II* listed building and surrounding area has being brought back to life",
            para4: "PARLIAMENT -: Most of this iconic building was built in the mid-19th century following a devastating fire in 1834.",
            para5: "BUCKINGHUM PALACE -: Buckingham Palace is recognised around the world as the focus of national and royal celebrations. ",
            para6: "BRITISH MUSIUM -: A museum of the world, for the world. Discover over two million years of human history and culture.",
            SepPara6: "An iconic London landmark and one of Britain's best loved historic sites, Tower Bridge is open to the public 363 days a year. Within the Bridge's iconic structure and magnificent Victorian Engine rooms, the Tower Bridge Exhibition is the best way of exploring the most famous bridge in the world! Come learn about this incredible feat of Victorian engineering, discover how the Bridge is raised and enjoy stunning panoramic views across London from our high-level walkways, 42 metres above the River Thames. ",
            SepPara7: "The Tower of London is a 1,000 year old castle that protects the Crown Jewels. Throughout its long history, it was a secure fortress, a royal palace, and an infamous prison. Kings and queens demonstrated their power from here, shaping society and influencing our world. Today within the walls of this mighty fortress you can see the spectacular displays of the Jewel House, the Tower’s Mint and the Royal Armouries (including the armours of Henry VIII). Meet the Yeoman Warders, who have guarded this castle for centuries, and the Tower’s symbolic guardians – the Ravens.",
            SepPara8: "The iconic Grade II* listed building and surrounding area has being brought back to life as one of the most exciting and innovative mixed-use neighbourhoods in the world – a place for locals, tourists and residents to enjoy a unique blend of restaurants, shops, parks and cultural spaces. The Power Station itself and the new high street, Electric Boulevard, are now open to the public!",
            SepPara9: "Most of this iconic building was built in the mid-19th century following a devastating fire in 1834. Westminster Hall survived the fire and dates from 1097. For the latest updates and online content, please go to the website and sign-up to the e-newsletter.",
            SepPara10: "Buckingham Palace is recognised around the world as the focus of national and royal celebrations as well as the backdrop to the regular Changing the Guard ceremony. Explore the magnificent State Rooms which are open to visitors for 10 weeks each summer and on selected dates during winter and spring. During a visit to Buckingham Palace, visitors can see the 19 magnificent State Rooms, which provide the setting for ceremonial occasions and official entertaining. All rooms are furnished with many of the greatest treasures from the Royal Collection.",
            SepPara11: "A museum of the world, for the world. Discover over two million years of human history and culture. Some of the world-famous objects include the Rosetta Stone, the Parthenon sculptures and Egyptian mummies.",
            time1: 9,
            time2: 10.30,
            time3: 12,
            time4: 12,
            time5: 11,
            time6: 10,
            price1: 2500,
            price2: 3650,
            price3: 500,
            price4: 600,
            price5: 1990,
            price6: 750,
            place1: "TOWER BRIDGE",
            place2: "YEOMAN WARDERES",
            place3: "BATERSEA POWER STATION ",
            place4: "PARLIAMENT",
            place5: "BUCKINGHUM PALACE ",
            place6: "BRITISH MUSIUM",
        },
        {
            image1: img7,
            image2: img8,
            image3: img9,
            image4: img10,
            image5: img11,
            image6: img12,
            para1: "NEW YORK -: The tallest skyscrapers, the biggest museums, the cheesiest pizza.",
            para2: "THE GRAND CANYON -: The Grand Canyon has a dozen plants you can’t find anywhere else.",
            para3: "YELLOWSTONE -: Brings the drama—this is where bison roam, waterfalls crash, and mountains loom large. ",
            para4: "LAS VEGAS -: Whatever you can dream up, Las Vegas delivers: Michelin-starred restaurants, 24-hour wedding chapels, all of it.",
            para5: "DISNEY WORLD -: Its really is as magical as they say—whether your idea of magic is flying through space on a roller coaster.",
            para6: "LOS ANGELES -: Its a place where nature and Holly-wood glamour collide. Yes, you’ve got the big movie studios.",
            SepPara6: "An iconic London landmark and one of Britain's best loved historic sites, Tower Bridge is open to the public 363 days a year. Within the Bridge's iconic structure and magnificent Victorian Engine rooms, the Tower Bridge Exhibition is the best way of exploring the most famous bridge in the world! Come learn about this incredible feat of Victorian engineering, discover how the Bridge is raised and enjoy stunning panoramic views across London from our high-level walkways, 42 metres above the River Thames. Opening Times: 09:30 - 17:00 (last admission )",
            SepPara7: "The tallest skyscrapers, the biggest museums, the cheesiest pizza. New York City takes everything to the max. It’s easy to see why it’s the most-visited place in the U.S.: Whether you want to check out historic landmarks, catch a Broadway show, or stroll the streets of Brooklyn, there’s no wrong way to do it—and something new to discover every time you go. Spend the day neighborhood-hopping, from the family-friendly Upper West Side packed with playgrounds and cute restaurants to the gritty-but-cool Lower East Side, each has its own vibe. Browse art galleries in Chelsea, go shopping in SoHo, then grab a drink in the East Village. Or, take the subway (or walk across the Brooklyn Bridge) and cruise the cobblestone streets in Dumbo. Want some nature? It’s got that, too. Have a picnic in Central Park, hit the High Line, or hop on a ferry and see the city from the sea. That’s just the start—we’ve got more ideas below.",
            SepPara8: "It’s best known for legendary views, full stop, but the Grand Canyon is more than just a photo op—there’s so much to do and see. Some visitors drive or cycle the canyon’s edge, but if hiking’s more your thing, you can take on one of its well-maintained trails like Bright Angel (good for all levels) and South Kaibab (a steeper route, for experienced hikers). Of course, wildlife’s a main draw—you’ll see everything from mountain lions and desert bighorn sheep to over 400 types of birds. But there’s also the greenery: The Grand Canyon has a dozen plants you can’t find anywhere else. We suggest going in September or October—and avoid summer—to skip big crowds but still enjoy relatively warm weather. Most would say the South Rim offers the most classic experience—the views you come to expect, and the most to do for visitors looking to spend a full day or more.",
            SepPara9: "Yellowstone brings the drama—this is where bison roam, waterfalls crash, and mountains loom large. And then there’s the geothermal stuff—hot springs, geysers, and boiling mud pots. The most famous is Old Faithful, a geyser that has reliably erupted for decades. Yellowstone is also massive in scope. While it’s located primarily in Wyoming, it extends into Montana and Idaho and has five separate entrances. You'll need a vehicle to get the most out of the park, but its sprawling size doesn’t mean you’ll be on your own. In fact, you'll be joined by more than three million visitors per year. Prepare for traffic jams caused by both humans and wildlife. Luckily, there are plenty of places to rest around the park, including nine lodges and 2,100 campsites. See below for more recs to make the most of your trip.",
            SepPara10: "Whatever you can dream up, Las Vegas delivers: Michelin-starred restaurants, 24-hour wedding chapels, larger-than-life scenery, slot machines, all of it. But just when you think you have Vegas pinned down, it surprises you. Consider Meow Wolf, an immersive experience that’s equal parts theme park and art gallery. Or the ice rink at the Cosmopolitan (winter in the desert!). And then there’s the nature—head out past the Strip, and you’ll find state parks and views for days in spots like Valley of Fire and Red Rock Canyon. It’s gems like these that round out Vegas as a destination for families and non-partiers too.",
            SepPara11: "Disney World really is as magical as they say—whether your idea of magic is flying through space on a roller coaster or eating your way through 11 countries in one day. With four theme parks, two water parks, and countless resorts and restaurants, visitors of every age (little ones, parents, kids at heart) can max out on good times. Take a nighttime safari at Animal Kingdom, splurge on the chef’s tasting menu at Victoria & Albert’s, or catch the Magic Kingdom fireworks from a boat on the Seven Seas Lagoon. And the fun doesn’t have to stop when the day ends. There’s resorts and hotels for every price point, from the luxe Four Seasons Orlando to countless budget-friendly picks too.",
            time1: 8,
            time2: 5,
            time3: 6,
            time4: 5,
            time5: 8,
            time6: 5,
            price1: 6640,
            price2: 12450, //(rental car + park entrance fees)
            price3: 16600,
            price4: 8300,
            price5: 8300,
            price6: 12450,
            place1: "NEW YORK ",
            place2: "THE GRAND CANYON",
            place3: "YELLOWSTONE ",
            place4: "LAS VEGAS ",
            place5: "DISNEY WORLD  ",
            place6: "LOS ANGELES",
        },
        {
            image1: img13,
            image2: img14,
            image3: img15,
            image4: img16,
            image5: img17,
            image6: img18,
            para1: "Luxembourg Gardens is a charming oasis in the heart of Paris, loved by both locals and travelers alike. ",
            para2: "The best way to reach the basilica is via the Petit Train which can be taken from the Vieux Port and Will take you di...",
            para3: "Standing atop Fourvière Hill, this basilica, constructed in the late 19th century, has an ornate interior to contrast its grave exterior.",
            para4: "Vieux Port De Cannes walked up Rue du Suquet,the oldest street in Cannes and trekked up the narrow cobbled street to the hilltop fortress which is now the Musee de la Castre",
            para5: "This huge cathedral, Strasbourg's most famous landmark, is an intimidating example of 13th-century Gothic architecture.",
            para6: " the 'maquis' and the coast totally changes: rocks (nicely smoothed out by the water) instead of sandy beaches, perfect spot for snorkling, ",
            SepPara6: "Luxembourg Gardens is a charming oasis in the heart of Paris, loved by both locals and travelers alike. With 55 acres of manicured gardens, it's the perfect place to unwind and soak up the Parisian atmosphere. You can admire the beautifully arranged flower beds, towering trees, and the grand Luxembourg Palace which overlooks the gardens. In the summer, the park is great for picnics and family outings. Be sure to check out the pétanque (lawn bowling) and chess areas, too. To learn more about the park's rich history, consider joining a walking tour of the gardens.",
            SepPara7: "“A beautifully peaceful and panoramic experience”Jul 2022The best way to reach the basilica is via the Petit Train which can be taken from the Vieux Port and Will take you di...“Great for the view”Aug 2021And if you take the #60 bus down from Notre Dame, it passes by (and also stops at) old port and goes right to the MUC...",
            SepPara8: "The Basilique Notre-Dame de Fourvière is one of Lyon's most iconic landmarks, perched on the Fourvière Hill overlooking the city. This basilica, with its striking architecture and rich history, attracts visitors from around the world.Construction of the basilica began in 1872 and was completed in 1884. It was built as a symbol of gratitude to the Virgin Mary, who is believed to have saved the city of Lyon from a cholera epidemic in 1823.",
            SepPara9: "From Vieux Port De Cannes walked up Rue du Suquet,the oldest street in Cannes and trekked up the narrow cobbled street to the hilltop fortress which is now the Musee de la Castre, a museum housing an art collection as well as artefacts of Cannes history.Visited the 15th century Gothic style Eglise Notre Dame d'Esperance church dedicated to Our Lady of Hope.This is the most important church in France. Got a Birds eye view  from the Fortress ground",
            SepPara10: "Construction of Strasbourg Cathedral began in 1015 and spanned several centuries, with the majority of the work completed between the 12th and 15th centuries. The cathedral was originally built on the site of a Roman temple, and it has since witnessed numerous historical events, including the Protestant Reformation and the Franco-Prussian War.",
            SepPara11: "You need to walk to the end of Palombaggia beach, go through a nice pathway in the 'maquis' and the coast totally changes: rocks (nicely smoothed out by the water) instead of sandy beaches, perfect spot for snorkling, brilliant photo-location and a rock youngsters do jump from into the mediteraneen sea. Definitly worth the walk ... and, honestly, it is not sooo far, once you are at Palombaggia.",
            time1: 7,
            time2: 7,
            time3: 7,
            time4: 9,
            time5: 8,
            time6: 9,
            price1: 1500,
            price2: 2000,
            price3: 1500,
            price4: 1000,
            price5: 2000,
            price6: 1500,
            place1: "LUXEMBOURGE GARDENS",
            place2: "THE GRAND CANYON",
            place3: " FOURVIERE HILL,",
            place4: "PORT DE CANNES",
            place5: "HUGE CATHEDRAL ",
            place6: "THE MAQUIS",
        },
    ];

    const currentData = data[id];
    return (
        <>
            <div className='PlaceStation'>
                {currentData ? (
                    <>
                        <SepBottom place={place} Price={click} />
                        <div className='PlaceStation1'>
                            <h1 id="head">Recommended places in {place}</h1>
                            <div className="firstbar">
                                {currentData.image1 && (
                                    <div className="place">
                                        <div className="imageinside">
                                            <NavLink to={`/image/${currentData.image1.split('/').pop()}/${currentData.SepPara6}/${currentData.place1}/${currentData.time1}/${click}/${place}`}>
                                                <img id="placeimage" src={currentData.image1} alt="Place 1" />
                                            </NavLink>
                                            <p className='text'>{currentData.price1} rs</p>
                                        </div>
                                        <div className="inside">
                                            <p id="para">{currentData.para1}</p>
                                            <button id="butn" onClick={() => ClickFun(currentData.price1, 1)}>
                                                Pick-Place
                                            </button>
                                        </div>
                                    </div>
                                )}
                                {currentData.image2 && (
                                    <div className="place">
                                        <div className="imageinside">
                                            <NavLink to={`/image/${currentData.image2.split('/').pop()}/${currentData.SepPara7}/${currentData.place2}/${currentData.time2}/${click}/${place}`}>
                                                <img id="placeimage" src={currentData.image2} alt="Place 2" />
                                            </NavLink>
                                            <p className='text'>{currentData.price2} rs</p>
                                        </div>
                                        <div className="inside">
                                            <p id="para">{currentData.para2}</p>
                                            <button id="butn" onClick={() => ClickFun(currentData.price2, 2)}>Pick-Place</button>
                                        </div>
                                    </div>
                                )}
                            </div>
                            <div className="firstbar">
                                {currentData.image3 && (
                                    <div className="place">
                                        <div className="imageinside">
                                            <NavLink to={`/image/${currentData.image3.split('/').pop()}/${currentData.SepPara8}/${currentData.place3}/${currentData.time3}/${click}/${place}`}>
                                                <img id="placeimage" src={currentData.image3} alt="Place 3" />
                                            </NavLink>
                                            <p className='text'>{currentData.price3} rs</p>
                                        </div>
                                        <div className="inside">
                                            <p id="para">{currentData.para3}</p>
                                            <button id="butn" onClick={() => ClickFun(currentData.price3, 3)}>Pick-Place</button>
                                        </div>
                                    </div>
                                )}
                                {currentData.image4 && (
                                    <div className="place">
                                        <div className="imageinside">
                                            <NavLink to={`/image/${currentData.image4.split('/').pop()}/${currentData.SepPara9}/${currentData.place4}/${currentData.time4}/${click}/${place}`}>
                                                <img id="placeimage" src={currentData.image4} alt="Place 4" />
                                            </NavLink>
                                            <p className='text'>{currentData.price4} rs</p>
                                        </div>
                                        <div className="inside">
                                            <p id="para">{currentData.para4}</p>
                                            <button id="butn" onClick={() => ClickFun(currentData.price4, 4)}>Pick-Place</button>
                                        </div>
                                    </div>
                                )}
                            </div>
                            <div className="firstbar">
                                {currentData.image5 && (
                                    <div className="place">
                                        <div className="imageinside">
                                            <NavLink to={`/image/${currentData.image5.split('/').pop()}/${currentData.SepPara10}/${currentData.place5}/${currentData.time5}/${click}/${place}`}>
                                                <img id="placeimage" src={currentData.image5} alt="Place 5" />
                                            </NavLink>
                                            <p className='text'>{currentData.price5} rs</p>
                                        </div>
                                        <div className="inside">
                                            <p id="para">{currentData.para5}</p>
                                            <button id="butn" onClick={() => ClickFun(currentData.price5, 5)}>Pick-Place</button>
                                        </div>
                                    </div>
                                )}
                                {currentData.image6 && (
                                    <div className="place">
                                        <div className="imageinside">
                                            <NavLink to={`/image/${currentData.image6.split('/').pop()}/${currentData.SepPara11}/${currentData.place6}/${currentData.time6}/${click}/${place}`}>
                                                <img id="placeimage" src={currentData.image6} alt="Place 6" />
                                            </NavLink>
                                            <p className='text'>{currentData.price6} rs</p>
                                        </div>
                                        <div className="inside">
                                            <p id="para">{currentData.para6}</p>
                                            <button id="butn" onClick={() => ClickFun(currentData.price6, 6)}>Pick-Place</button>
                                        </div>
                                    </div>
                                )}
                            </div>

                        </div>
                    </>
                ) : (
                    <h1>Please Select a Place..</h1>
                )}
            </div>
        </>
    );
};

export default PlaceStation;