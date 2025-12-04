import React from 'react';

const UserLanguage = () => {
  return (
    <div className="vertical_mid">
      <div id="partial" className="set-outer">
        <form id="edit_user_4" className="form-horixonatal">
          <div className="flex lang-inner mb-10">
            <a data-method="post" data-remote="true">
              <div id="google_translate_element"></div>
              <div id="google_translate_element"></div>
              <div value="en" id="eng" href="" className="lang-box set-language notranslate active-lang">ENGLISH</div>
            </a>
            <a data-method="post" data-remote="true">
              <div id="hindiadd" value="hi" className="lang-box lang-box-center set-language notranslate">हिंदी</div>
            </a>
            <a data-method="post" data-remote="true">
              <div id="google_translate_element"></div>
              <div id="tamil" value="ta" className="lang-box lang-box-center set-language notranslate">தமிழ்</div>
            </a>
          </div>
          <div className="flex lang-inner mb-10">
            <a className="not-available">
              <div className="lang-box notranslate">ENGLISH</div>
            </a>
            <a className="not-available">
              <div id="hin1" className="lang-box lang-box-center notranslate">हिंदी </div>
            </a>
            <a className="not-available">
              <div id="tamil1" className="lang-box notranslate">தமிழ்</div>
            </a>
          </div>
          <div className="flex lang-inner mb-10">
            <a className="not-available">
              <div className="lang-box notranslate">ENGLISH</div>
            </a>
            <a className="not-available">
              <div id="hin2" className="lang-box lang-box-center notranslate">हिंदी </div>
            </a>
            <a className="not-available">
              <div id="tamil2" className="lang-box notranslate">தமிழ்</div>
            </a>
          </div>
          <div className="flex lang-inner mb-10">
            <a className="not-available">
              <div className="lang-box notranslate">ENGLISH</div>
            </a>
            <a className="not-available">
              <div id="hin3" className="lang-box lang-box-center notranslate">हिंदी </div>
            </a>
            <a className="not-available">
              <div id="tamil3" className="lang-box notranslate">தமிழ்</div>
            </a>
          </div>
          <div className="flex lang-inner mb-0">
            <a className="not-available">
              <div className="lang-box notranslate">ENGLISH</div>
            </a>
            <a className="not-available">
              <div id="hin4" className="lang-box lang-box-center notranslate">हिंदी </div>
            </a>
            <a className="not-available">
              <div id="tamil4" className="lang-box">தமிழ்</div>
            </a>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserLanguage;