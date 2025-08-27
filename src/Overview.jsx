import { NavLink, useParams } from 'react-router-dom';
import './Overview.css';

import React, { useEffect, useState } from 'react';

import img1 from './assets/hotel01.jpg';
import img2 from './assets/hotel02.jpg';
import img3 from './assets/hotel03.jpg';
import im from './assets/lastImage.jpg';

import { Place } from '@mui/icons-material';

const Overview = () => {
  const { place, Price, place1, name } = useParams();
  return (
    <div className="ovr">
      <div className='over'>
        <div className="f1">
          <h1>Get to know the trips</h1>
        </div>
        <div className="f2">
          <p>Now there’s two ways to plan your trip—use AI or search on your own. Either way, you’ve got more than 8 million spots to discover, with over one billion traveler reviews and opinions to guide you.</p>
        </div>
        <div className="fs1">
          <h1>What Is My Trip Plan?</h1>
          <div class="container">
            <div class="step">
              <h2>India</h2>
              <p>Initial state of your trip</p>
            </div>
            <div class="arrow">➔</div>
            <div class="step">
              <h2>{Price}</h2>
              <p>Total price for your trip is planed</p>
            </div>
            <div class="arrow">➔</div>
            <div class="step">
              <h2>{place}</h2>
              <p>Final destination of your trip</p>
            </div>
          </div>
        </div>
        <div className="fs">
          <div className="ad1">
            <i class="fa-brands fa-intercom"></i>
            <p> Follow local customs and dress codes.</p>
          </div>
          <div id="ow" className="ad2">
            <i class="fa-solid fa-shop"></i>
            <p>Buy from local markets and artisans.</p>
          </div>
          <div id="own" className="ad3">
            <i class="fa-regular fa-heart"></i>
            <p>Observe animals from a distance without disturbing them.</p>
            <p></p>
          </div>
          <div className="ad4">
            <i class="fa-solid fa-traffic-light"></i>
            <p>Turn off lights and unplug devices when not in use.</p>
          </div>
        </div>
        <h2>If you want to plan for your trip. Kick-start your trip with scratch </h2>
        <div className="f3">
          <div className="card1">
            <NavLink to={`/places/${"London"}`}>
              <img id="ig" src={img3} alt="image2"></img>
            </NavLink>
            <h2>London</h2>
          </div>
          <div className="card1">
            <NavLink to={`/places/${"America"}`}>
              <img id="ig" src={img1} alt="image2"></img>
            </NavLink>
            <h2>America</h2>
          </div>
          <div className="card1">
            <NavLink to={`/places/${"France"}`}>
              <img id="ig" src={img2} alt="image2"></img>
            </NavLink>
            <h2>Paris</h2>
          </div>
        </div>
        {/* <h2 id="head">If you want to plan for your trip. Kick-start your trip with scratch </h2> */}
        {/* <div className="last">
            <img src={im}></img>
            <NavLink to={`/`}>
              <button>Start from Scratch</button>
            </NavLink>
        </div> */}
      </div>
    </div>

  )
}

export default Overview
