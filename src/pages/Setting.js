import React from 'react';
import { Link } from 'react-router-dom';

const Settings = () => {
  return (
    <div className="container dashboard_content">
      <div className="vertical_mid">
        <div className="set-outer">
          <div className="flex setting-inner mb-15">
            <Link to="/UserLanguage">
              <div className="set-box">
                <img src="https://bsf666.co/assets/images/world.png" className="setting-icon" alt="Language" />
                <p className="set-name">Language</p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;