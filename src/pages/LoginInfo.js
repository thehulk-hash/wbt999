import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const LoginInfo = () => {
  const [language, setLanguage] = useState("hindi");
  const [showPopup, setShowPopup] = useState(true);

  // Auto-show popup when component mounts
  useEffect(() => {
    setShowPopup(true);
  }, []);

  const handleClosePopup = () => {
    setShowPopup(false);
  };

  return (
    <div className="content-page m-0 w-full" onClick={handleClosePopup}>
      <div className="content">
        <div className="container-fluid px-0">
          {/* Language Switch Tabs */}
          <ul id="pills-tab" role="tablist" className="nav nav-pills mb-3 me-3 justify-content-md-end justify-content-center rounded-2">
            <li role="presentation" className="nav-item">
              <button
                id="pills-home-tab"
                data-bs-toggle="pill"
                data-bs-target="#pills-hindi"
                type="button"
                role="tab"
                aria-controls="pills-home"
                aria-selected="true"
                className={`nav-link rounded-start ${language === "hindi" ? "active" : ""}`}
                onClick={() => setLanguage("hindi")}
              >
                हिन्दी
              </button>
            </li>
            <li role="presentation" className="nav-item">
              <button
                id="pills-profile-tab"
                data-bs-toggle="pill"
                data-bs-target="#pills-English"
                type="button"
                role="tab"
                aria-controls="pills-profile"
                aria-selected="false"
                className={`nav-link rounded-end ${language === "english" ? "active" : ""}`}
                onClick={() => setLanguage("english")}
              >
                English
              </button>
            </li>
          </ul>

          {/* Popup Modal */}
          {showPopup && (
            <div id="welcome" tabIndex="-1" className="modal fade show" aria-modal="true" role="dialog" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
              <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content rounded-top-0 border-0">
                  <div className="modal-body p-0">
                    <img 
                      alt="" 
                      className="img-fluid" 
                      src="https://bsf2020.s3.ap-south-1.amazonaws.com/domains/cmd1h8rvc02rc3gkn3zqzdtug.png"
                      style={{ width: '100%', height: 'auto' }}
                    />
                  </div>
                </div>
              </div>
            </div>
            // <div className="ant-modal-mask" style={{
            //   position: 'fixed',
            //   top: 0,
            //   left: 0,
            //   width: '100%',
            //   height: '100%',
            //   backgroundColor: 'rgba(0,0,0,0.5)',
            //   zIndex: 9999,
            //   display: 'flex',
            //   justifyContent: 'center',
            //   alignItems: 'center'
            // }}>
            //   <div className="ant-modal-wrap" style={{
            //     position: 'relative',
            //     width: '100%',
            //     height: '100%',
            //     display: 'flex',
            //     justifyContent: 'center',
            //     alignItems: 'center'
            //   }}>
            //     <div 
            //       role="dialog" 
            //       aria-labelledby="rc_unique_10" 
            //       aria-modal="true" 
            //       className="ant-modal gx-px-3 gx-text-uppercase" 
            //       style={{ 
            //         width: "600px", 
            //         backgroundColor: 'white',
            //         borderRadius: '8px',
            //         boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
            //       }}
            //     >
            //       <div className="ant-modal-content">
            //         <div className="ant-modal-header text-center" style={{
            //           padding: '16px 24px',
            //           borderBottom: '1px solid #f0f0f0',
            //           borderRadius: '8px 8px 0 0',
            //           backgroundColor: '#fafafa'
            //         }}>
            //           <div id="rc_unique_10" className="ant-modal-title" style={{
            //             margin: 0,
            //             color: 'rgba(0,0,0,0.85)',
            //             fontWeight: '600',
            //             fontSize: '16px',
            //             lineHeight: '22px'
            //           }}>
            //             BSF666 Important Notice
            //           </div>
            //         </div>
            //         <div className="ant-modal-body" style={{
            //           padding: '24px',
            //           fontSize: '14px',
            //           lineHeight: '1.5715'
            //         }}>
            //           <div>
            //             <div className="gx-font-weight-demi-bold" style={{
            //               fontWeight: '600',
            //               textAlign: 'center',
            //               fontSize: '18px',
            //               color: '#52c41a'
            //             }}>
            //               Welcome to BSF666
            //             </div>
            //             <p style={{ textAlign: 'center', margin: '16px 0 0 0', color: 'rgba(0,0,0,0.65)' }}>
            //               Please read all rules carefully before proceeding to the main menu.
            //             </p>
            //           </div>
            //         </div>
            //         <div className="ant-modal-footer" style={{
            //           padding: '10px 16px',
            //           textAlign: 'right',
            //           background: 'transparent',
            //           borderTop: '1px solid #f0f0f0',
            //           borderRadius: '0 0 8px 8px'
            //         }}>
            //           <button 
            //             type="button" 
            //             className="ant-btn ant-btn-default gx-bg-primary gx-text-white gx-border-redius0"
            //             onClick={handleClosePopup}
            //             style={{
            //               height: '32px',
            //               padding: '4px 15px',
            //               fontSize: '14px',
            //               borderRadius: '6px',
            //               border: '1px solid #d9d9d9',
            //               background: '#1890ff',
            //               color: 'white',
            //               cursor: 'pointer'
            //             }}
            //           >
            //             <span>Close</span>
            //           </button>
            //         </div>
            //       </div>
            //     </div>
            //   </div>
            // </div>
          )}

          {/* Rules Main Container */}
          <div className="rules-main-container" style={{backgroundColor:'var(--background-color)!important'}}>
            <div id="pills-tabContent" className="tab-content">
              {/* Hindi Content */}
              <div 
                id="pills-hindi" 
                role="tabpanel" 
                aria-labelledby="pills-home-tab" 
                tabIndex="0" 
                className={`tab-pane fade ${language === "hindi" ? "active show" : ""}`}
              >
                <ul className="hindi-note-text">
                  <li>
                    <b></b>
                    <p style={{ textAlign: "center" }}>
                      <span>
                        <span role="img" aria-label="emoji name"></span>
                        <span id="hindiWel">
                          🏏 !! <span className="text-uppercase">Play2020 </span> में आपका स्वागत है !! 🏏
                         
                        </span>
                        <span role="img" aria-label="emoji name"></span>
                        <br />
                        <br />
                        <span id="hindiWelNote">
                          नोट :- <span className="text-uppercase">Play2020 </span> के सभी ID मैं रूले, इनसाइड आउटसाइड(अंदर-बाहर), और तीन पत्ती ये सभी लाइव गेम इन-प्ले हो गए हे| आपको गेम के आवश्यकता हो तो आप अपने एजेंट से संपर्क करे| <span className="text-uppercase">Play2020 </span>
                        </span>
                      </span>
                    </p>
                  </li>
                </ul>
                <br />

                <ol className="hindi-rules-list">
                  <li id="hin1">
                    कृपया <span className="text-uppercase">Play2020 </span> के नियमों को समझने के लिए यहां कुछ मिनट दें, और अपने अनुसार समझ लें |
                  </li>
                  <li id="hin01" style={{ color: "red" }}>
                    एक एक मिनट मे जो लगाइ खाई करते है उनके सौदे डिलीट कर दिए जायेंगे बाद में कोई वाद विवाद मान्य नहीँ होगा |
                  </li>
                  <li id="hin16" style={{ color: "red" }}>
                    यदि किसी भी उपयोगकर्ता के आईपी को बदल दिया जाता है, तो उपयोगकर्ता को फिर से लोगिन की आवश्यकता होती है |
                  </li>
                  <li id="hin17" style={{ color: "red" }}>
                    2 या अधिक उपयोगकर्ता एक ही वाईफाई का उपयोग करने के लिए प्रतिबंधित हैं |
                  </li>
                  <li id="hin18" style={{ color: "red" }}>
                    केवल 1 उपयोगकर्ता को एक आईपी पर अनुमति दी जाएगी |
                  </li>
                  <li id="hin2">
                    लॉग इन करने के बाद अपना पासवर्ड बदल लें |
                  </li>
                  <li id="hin3">
                    प्रत्येक गेम के लिए 0 /- कॉइन्स चार्ज रहेगा |
                  </li>
                  <li id="hin4">
                    यदि आप मैच या सेशन का एक भी सौदा नहीं करते हो, ऐसे में आपसे 0/- कॉइन्स का चार्ज लिया जायेगा |
                  </li>
                  <li id="hin5">
                    सभी एडवांस सौदे टॉस के बाद लिए जाएंगे |
                  </li>
                  <li id="hin6">
                    खेल रद्द या टाई होने पर सभी सौदे रद्द कर दिए जाएंगे और लेनदेन सेशन और फैंसी जो पूरा हो गया है उस पर किया जाएगा |
                  </li>
                  <li id="hin7">
                    मैच का सौदा कम से कम 2000.0 और अधिकतम 1000000.0 है और सेशन का सौदा कम से कम 1000.0 और अधिकतम 50000.0 है।
                  </li>
                  <li id="hin8">
                    लाइव ड्रा टीवी स्कोर पर निर्भर है | दर कभी नहीं बदली जाती है | यह यूजर के लिए अच्छा मौका है |
                  </li>
                  <li id="hin9">
                    मैच के दौरान भाव को देख और समझ कर ही सौदा करें | किये गए किसी भी सौदे को हटाया या बदला नहीं जायेगा | सभी सौदे के लिए आप स्वयं जिम्मेवार हैं |
                  </li>
                  <li id="hin10">
                    यहाँ सभी सौदे लेजर से मान्य किये जायेंगे |
                  </li>
                  <li id="hin11">
                    कैसीनो में परिणाम फंसने की स्थिति में लेनदेन रद्द कर दिया जाएगा।
                  </li>
                  <li id="hin12">
                    इनसाइड-आउट गेम में पहला कार्ड खोले जाने पर 25% का भुगतान किया जाएगा।
                  </li>
                  <li id="hin13">
                    गेम खेलने से पहले कैसीनो के नियम भी पढ़ें।
                  </li>
                  <li id="hin14">
                    कैसीनो में किसी भी प्रकार के तर्क स्वीकार नहीं किए जाएंगे।
                  </li>
                  <li id="hin15">
                    इंटरनेट कनेक्शन प्रॉब्लम की जिम्मेवारी आपकी रहेगी |
                  </li>
                </ol>

                <ul className="hindi-note-text">
                  <li id="note">
                    नोट: सर्वर या वेबसाइट में किसी तरह की खराबी आने या बंद हो जाने पर केवल किए गए सौदे ही मान्य होंगे | ऐसी स्तिथि में किसी तरह का वाद-विवाद मान्य नहीं होगा |
                  </li>
                </ul>
              </div>

              {/* English Content */}
              <div 
                id="pills-English" 
                role="tabpanel" 
                aria-labelledby="pills-profile-tab" 
                tabIndex="0" 
                className={`tab-pane fade ${language === "english" ? "active show" : ""}`}
              >
                <ul className="english-note-text">
                  <li>
                    <b></b>
                    <p style={{ textAlign: "center" }}>
                      🏏 !! Welcome To <span className="text-uppercase">Play2020 </span> !! 🏏
                      <br />
                      Note :- <span className="text-uppercase">Play2020 </span> Ke Sabhi ID Me Roulette, Inside Outside(Andar Bahar), & Teen Patti Yee sabhi Live Game inplay Ho gay hai aapko Game ke Requirement ho tho aap apne Agent se Contact kare. <span className="text-uppercase">Play2020 </span>
                    </p>
                  </li>
                </ul>

                <ol className="english-rules-list">
                  <li>
                    Please give a few minutes to understand rules of <span className="text-uppercase">Play2020 </span> here, as best as you can.
                  </li>
                  <li style={{ color: "red" }}>
                    Those who trade within a minute, their trades will be deleted and no further disputes will be accepted.
                  </li>
                  <li style={{ color: "red" }}>
                    If the user's IP is changed, they will need to log in again.
                  </li>
                  <li style={{ color: "red" }}>
                    Two or more users are prohibited from using the same Wi-Fi.
                  </li>
                  <li style={{ color: "red" }}>
                    Only one user is allowed per IP address.
                  </li>
                  <li>
                    Change your password after you log in.
                  </li>
                  <li>
                    All the advance bets will be accepted after the toss.
                  </li>
                  <li>
                    For every Match 0/- coins will be charged.
                  </li>
                  <li>
                    0/- coins will be charged if user will not play any Market bet or Session bet in a match.
                  </li>
                  <li>
                    If game is cancelled or tie then all the deals will be cancelled and the transactions will be done on session and fancy which are completed.
                  </li>
                  <li>
                    The deal of the match is at least 2000.0 and maximum 1000000.0 and the deal of session is at least 1000.0 and maximun 50000.0.
                  </li>
                  <li>
                    Live draw is settled on TV score, rate is never changed. This is good chance for users.
                  </li>
                  <li>
                    During the match, please bet only after confirming the deal. Once the deal is confirmed, it cannot be changed or removed. Responsibility of every deal is yours.
                  </li>
                  <li>
                    All transactions will be validated from ledger only.
                  </li>
                  <li>
                    Transactions will be canceled in case the result is stuck in the casino.
                  </li>
                  <li>
                    In an inside-out game 25% will be paid out when the first card is opened.
                  </li>
                  <li>
                    Also read the casino rules before playing the game.
                  </li>
                  <li>
                    Arguments of any kind will not be accepted in the casino.
                  </li>
                  <li>
                    It'll be user's responsibility for internet connection problem.
                  </li>
                </ol>

                <ul className="english-note-text">
                  <li>
                    Note: If some kind of breakdown occurs in server or website, only successful bets will be accepted. In such situation, any kind of debate will be invalid.
                  </li>
                </ul>
              </div>
            </div>

            {/* Main Menu Button */}
            <div className="pb-5">
              <div className="main_menu_btn">
                <Link
                  to="/dashboard"
                  id="create_bets"
                  className="btn btn-danger purp_btn change_password_btn"
                >
                  MAIN MENU
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Add CSS Styles */}
      <style jsx>{`
        .rules-main-container {
          box-shadow: 0 3px 6px #00000029, 0 3px 6px #0000003b !important;
          background-color: var(--bg_white) !important;
          border-radius: 2px !important;
          width: 70% !important;
          margin: 35px auto 0 !important;
          position: inherit !important;
          padding-top: 5px;
        }

        .nav-pills .nav-link {
          background: #bdbdbd;
          border-radius: 0;
          box-shadow: 0 3px 6px #00000029, 0 3px 6px #0000003b !important;
          width: 100px;
          height: 50px;
          color: var(--text_white);
          text-align: center;
          line-height: 2;
          cursor: pointer;
          font-size: 16px;
          font-weight: 600;
        }

        .nav-pills .nav-link.active,
        .nav-pills .show > .nav-link {
          // background-color: var(--toolbar_color);
        }

        .hindi-note-text,
        .english-note-text {
          width: 90% !important;
          margin: 20px 5% 0 !important;
          box-shadow: 0 0 2px #00000029, 0 1px 10px #0000003b !important;
          padding: 15px !important;
          background-color: var(--bg_white);
          border-radius: 2px;
          text-align: center;
          font-weight: 600;
          letter-spacing: 1px;
          color: #000;
        }

        .hindi-note-text,
        .english-note-text {
          list-style-type: none;
        }

        .rules-main-container ol.hindi-rules-list,
        .rules-main-container ol.english-rules-list {
          width: 100% !important;
          margin: 0 !important;
        }

        .rules-main-container ol.hindi-rules-list li,
        .rules-main-container ol.english-rules-list li {
          border-bottom: 2px solid #c4c4c4;
          padding: 10px 20px;
          color: var(--text_color);
        }

        .rules-main-container {
          font-size: 15px;
        }

        ol, ul {
          padding-left: 2.5rem;
        }

        .main_menu_btn {
          text-align: center;
          margin: 0 auto !important;
        }

        .purp_btn {
          color: var(--text_white) !important;
          border-radius: 30px !important;
          font-family: inherit !important;
          font-size: 12px !important;
          letter-spacing: 2px;
          padding: 13px 35px;
          background-color: #1c427c !important;
          border: 1px solid #1c427c !important;
          margin-top: 4%;
        }

        .rules-main-container .main_menu_btn .purp_btn {
          background-color: var(--bg_theme_color) !important;
          color: var(--text_white) !important;
          border: none !important;
          box-shadow: 0 3px 6px #00000029, 0 3px 6px #0000003b !important;
        }

        @media (max-width: 767px) {
          .lang-btn-container {
            float: none;
            margin: auto;
            width: 100%;
            place-content: center;
            font-size: 14px;
          }
          
          .nav-pills .nav-link {
            width: 90px;
            height: 40px;
            line-height: 24px !important;
            color: var(--text_white);
            text-align: center;
            line-height: 3;
            cursor: pointer;
          }
          
          .rules-main-container {
            width: calc(100% - 20px) !important;
            margin: 0 10px 10px !important;
          }
        }
      `}</style>
    </div>
  );
};

export default LoginInfo;


// // bsf666 proper code 

// import React, { useState, useEffect } from "react";
// import { Link } from "react-router-dom";

// const LoginInfo = () => {
//   const [language, setLanguage] = useState("hindi");
//   const [showPopup, setShowPopup] = useState(true);

//   // Auto-show popup when component mounts
//   useEffect(() => {
//     setShowPopup(true);
//   }, []);

//   const handleClosePopup = () => {
//     setShowPopup(false);
//   };

//   return (
//     <div className="app-rules w-full">
//       {/* 🔘 Language Switch */}
//       <div className="lang-switch-btn">
//         <div className="lang-btn-container">
//           <div
//             id="hindi"
//             className={language === "hindi" ? "active" : ""}
//             onClick={() => setLanguage("hindi")}
//           >
//             हिन्दी
//           </div>
//           <div
//             id="english"
//             className={language === "english" ? "active" : ""}
//             onClick={() => setLanguage("english")}
//           >
//             English
//           </div>
//         </div>
//       </div>

//       {/* Exact Same Popup Modal */}
//       {showPopup && (
//         <div className="ant-modal-mask">
//           <div tabIndex="-1" className="ant-modal-wrap">
//           <div 
//             role="dialog" 
//             aria-labelledby="rc_unique_10" 
//             aria-modal="true" 
//             className="ant-modal gx-px-3 gx-text-uppercase" 
//             style={{ top: "13%", width: "600px" }}
//           >
//             <div tabIndex="0" aria-hidden="true" style={{ width: "0px", height: "0px", overflow: "hidden", outline: "none" }}></div>
//             <div className="ant-modal-content">
//               <div className="ant-modal-header text-center">
//                 <div id="rc_unique_10" className="ant-modal-title">BSF666 Important Notice</div>
//               </div>
//               <div className="ant-modal-body">
//                 <div>
//                   <div className="gx-font-weight-demi-bold">Welcome</div>
//                 </div>
//               </div>
//               <div className="ant-modal-footer">
//                 <button 
//                   type="button" 
//                   className="ant-btn ant-btn-default gx-bg-primary gx-text-white gx-border-redius0"
//                   onClick={handleClosePopup}
//                 >
//                   <span>Close</span>
//                 </button>
//               </div>
//             </div>
//             <div tabIndex="0" aria-hidden="true" style={{ width: "0px", height: "0px", overflow: "hidden", outline: "none" }}></div>
//           </div>
//         </div>
//         </div>
//       )}

//       {/* 🟢 Rules Section */}
//       <div className="rules-main-container">
//         {/* Hindi List */}
//         <ol
//           className="hindi-rules-list"
//           style={{ display: language === "hindi" ? "table" : "none", listStyle: "auto" }}
//         >
//           <li id="hin1">
//             कृपया BSF666 के नियमों को समझने के लिए यहां कुछ मिनट दें, और अपने अनुसार समझ लें |
//           </li>
//           <li id="hin16" style={{ color: "red" }}>
//             यदि किसी भी उपयोगकर्ता के आईपी को बदल दिया जाता है, तो उपयोगकर्ता को फिर से लोगिन की आवश्यकता होती है |
//           </li>
//           <li id="hin17" style={{ color: "red" }}>
//             2 या अधिक उपयोगकर्ता एक ही वाईफाई का उपयोग करने के लिए प्रतिबंधित हैं |
//           </li>
//           <li id="hin18" style={{ color: "red" }}>
//             केवल 1 उपयोगकर्ता को एक आईपी पर अनुमति दी जाएगी |
//           </li>
//           <li id="hin2">लॉग इन करने के बाद अपना पासवर्ड बदल लें |</li>
//           <li id="hin3">प्रत्येक गेम के लिए 0 /- कॉइन्स चार्ज रहेगा |</li>
//           <li id="hin4">
//             यदि आप मैच या सेशन का एक भी सौदा नहीं करते हो, ऐसे में आपसे 0/- कॉइन्स का चार्ज लिया जाएगा |
//           </li>
//           <li id="hin5">सभी एडवांस सौदे टॉस के बाद लिए जाएंगे |</li>
//           <li id="hin6">
//             खेल रद्द या टाई होने पर सभी सौदे रद्द कर दिए जाएंगे और लेनदेन सेशन और फैंसी जो पूरा हो गया है उस पर किया जाएगा |
//           </li>
//           <li id="hin7">
//             मैच का सौदा कम से कम 2000.0 और अधिकतम 1000000.0 है और सेशन का सौदा कम से कम 1000.0 और अधिकतम 50000.0 है।
//           </li>
//           <li id="hin8">
//             लाइव ड्रा टीवी स्कोर पर निर्भर है | दर कभी नहीं बदली जाती है | यह यूजर के लिए अच्छा मौका है |
//           </li>
//           <li id="hin9">
//             मैच के दौरान भाव को देख और समझ कर ही सौदा करें | किये गए किसी भी सौदे को हटाया या बदला नहीं जायेगा | सभी सौदे के लिए आप स्वयं जिम्मेवार हैं |
//           </li>
//           <li id="hin10">यहाँ सभी सौदे लेजर से मान्य किये जायेंगे |</li>
//           <li id="hin11">
//             कैसीनो में परिणाम फंसने की स्थिति में लेनदेन रद्द कर दिया जाएगा।
//           </li>
//           <li id="hin12">
//             इनसाइड-आउट गेम में पहला कार्ड खोले जाने पर 25% का भुगतान किया जाएगा।
//           </li>
//           <li id="hin13">गेम खेलने से पहले कैसीनो के नियम भी पढ़ें।</li>
//           <li id="hin14">कैसीनो में किसी भी प्रकार के तर्क स्वीकार नहीं किए जाएंगे।</li>
//           <li id="hin15">इंटरनेट कनेक्शन प्रॉब्लम की जिम्मेवारी आपकी रहेगी |</li>
//         </ol>
//         {/* Hindi Note */}
//         <ul
//           className="hindi-note-text"
//           style={{ display: language === "hindi" ? "table" : "none" }}
//         >
//           <li id="note" style={{ color: "black" }}>
//             नोट: सर्वर या वेबसाइट में किसी तरह की खराबी आने या बंद हो जाने पर केवल किए गए सौदे ही मान्य होंगे | ऐसी स्तिथि में किसी तरह का वाद-विवाद मान्य नहीं होगा |
//           </li>
//         </ul>
//         {/* English List */}
//         <ol
//           className="english-rules-list"
//           style={{ display: language === "english" ? "table" : "none", listStyle: "auto" }}
//         >
//           <li>
//             Please take a few minutes to understand the rules of BSF666 carefully.
//           </li>
//           <li style={{ color: "red" }}>
//             If the user's IP is changed, they will need to log in again.
//           </li>
//           <li style={{ color: "red" }}>
//             Two or more users are prohibited from using the same Wi-Fi.
//           </li>
//           <li style={{ color: "red" }}>Only one user is allowed per IP address.</li>
//           <li>Change your password after logging in.</li>
//           <li>Each game will have a charge of 0/- coins.</li>
//           <li>
//             If you do not place any bets on a match or session, a 0/- coin charge will be applied.
//           </li>
//           <li>All advance bets will be accepted only after the toss.</li>
//           <li>
//             If a match is canceled or tied, all bets will be canceled. Settlements will only occur on completed sessions and fancy markets.
//           </li>
//           <li>
//             Match minimum bet: 2000.0 | Maximum: 1000000.0. Session minimum: 1000.0 | Maximum: 50000.0
//           </li>
//           <li>
//             Live draw depends on TV score. Rates never change. It's a good opportunity for users.
//           </li>
//           <li>
//             Place bets after observing and understanding the rate. No bet can be deleted or changed. You are responsible for all bets.
//           </li>
//           <li>All bets will be verified through the ledger.</li>
//           <li>
//             In case of stuck results in casino, transactions will be canceled.
//           </li>
//           <li>
//             In Inside-Out games, 25% payment will be made if the first card is opened.
//           </li>
//           <li>Please read casino rules before playing.</li>
//           <li>No arguments will be accepted in casino games.</li>
//           <li>You are responsible for your internet connection issues.</li>
//         </ol>
//         {/* English Note */}
//         <ul
//           className="english-note-text"
//           style={{ display: language === "english" ? "table" : "none" }}
//         >
//           <li style={{ color: "black" }}>
//             Note: In case of any issue or downtime with the server/website, only completed bets will be valid. No disputes will be entertained.
//           </li>
//         </ul>

//         {/* 🔴 Main Menu Button */}
//         <div className="text-center">
//           <div className="main_menu_btn">
//             <Link
//               id="create_bets"
//               to="/dashboard"
//               className="btn btn-danger purp_btn change_password_btn"
//             >
//               MAIN MENU
//             </Link>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default LoginInfo;




