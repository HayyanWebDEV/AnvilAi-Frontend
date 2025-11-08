import React from 'react';
import "./Main.css";
import { assets } from '../../assets/assets';

function Main() {
  return (
    <div className="main">
      <div className="nav">
        <p>Anvil</p>
        <img src={assets.user_icon} alt="user icon" />
      </div>

      <div className="main-container">
        <div className="greet">
          <p><span>Hello, Dev.</span></p>
          <p>How can I help you today?</p>
        </div>

        <div className="cards">
          <div className="card">
            <p>Suggest beautiful places to see on an upcoming road trip</p>
            <img src={assets.compass_icon} alt="Compass icon" />
          </div>
          <div className="card">
            <p>Briefly summarize the concept: urban planning</p>
            <img src={assets.bulb_icon} alt="Bulb icon" />
          </div>
          <div className="card">
            <p>Brainstorm team bonding activities for our work retreat</p>
            <img src={assets.message_icon} alt="Message icon" />
          </div>
          <div className="card">
            <p>Improve the readability of the following code</p>
            <img src={assets.code_icon} alt="Code icon" />
          </div>
        </div>

        <div className="main-bottom">
          <div className="search-box">
            <input
              type="text"
              placeholder="Enter a prompt here"
              autoCapitalize="sentences"
            />
            <div>
              <img src={assets.gallery_icon} alt="Gallery icon" />
              <img src={assets.mic_icon} alt="Mic icon" />
              <img src={assets.send_icon} alt="Send icon" />
            </div>
          </div>
          <p className="bottom-info">
            Anvil is developed using the free Gemini API. It may display inaccurate info, including about people. Please🙏 double-check its responses.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Main;
