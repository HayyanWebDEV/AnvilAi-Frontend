import React, { useState } from 'react';
import "./sideBar.css";
import { assets } from '../../assets/assets'; // make sure this path is correct

function SideBar() {
    const [Extended, setExtended] = useState(false);

    function handleSideBarExtend() {
        setExtended(prev => !prev);
    }

    return (
        <div className={`sidebar ${Extended ? 'extended' : ''}`}>
            <div className="top">
                <img 
                    onClick={handleSideBarExtend} 
                    src={assets.menu_icon} 
                    alt="Toggle Menu" 
                    className="menu" 
                />

                <div className="new-chat">
                    <img src={assets.plus_icon} alt="New Chat" />
                    {Extended && <p>New Chat</p>}
                </div>

                <div className="recent">
                    <p className="recent-title">Recent</p>
                    <div className="recent-entry">
                        <img onClick={handleSideBarExtend} src={assets.message_icon} alt="Message" />
                        {Extended && <p>What is React ...</p>}
                    </div>
                </div>
            </div>

            <div className="bottom">
                <div className="bottom-item recent-entry">
                    <img src={assets.question_icon} alt="Help" />
                    {Extended && <p>Help</p>}
                </div>
                <div className="bottom-item recent-entry">
                    <img src={assets.history_icon} alt="Activity" />
                    {Extended && <p>Activity</p>}
                </div>
                <div className="bottom-item recent-entry">
                    <img src={assets.setting_icon} alt="Settings" />
                    {Extended && <p>Settings</p>}
                </div>
            </div>
        </div>
    );
}

export default SideBar;
