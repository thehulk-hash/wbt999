import React from 'react';
import { Link } from 'react-router-dom';

const Welcome = () => {
  const styles = {
    wrapper: {
      height: '100vh',
      margin: '0 auto',
      overflow: 'hidden'
    },
    main: {
      float: 'left',
      width: '100%',
      height: '100%',
      margin: '0 auto'
    },
    page1: {
      textAlign: 'center',
      background: 'url("https://play2020.fun/assets/image/welcome-bg.jpg") center center no-repeat',
      backgroundSize: 'cover',
      color: '#fff',
      position: 'relative',
      width: '100%',
      height: '100%',
      overflow: 'hidden'
    },
    overlay: {
      position: 'absolute',
      width: '100%',
      height: '100%',
      left: '0',
      top: '0',
      background: '#000',
      zIndex: 2,
      opacity: 0.3
    },
    content: {
      position: 'relative',
      width: '100%',
      top: '50%',
      transform: 'translateY(-50%)',
      transition: 'all .2s ease-out',
      zIndex: 3
    },
    container: {
      width: '100%',
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 15px'
    },
    row: {
      display: 'flex',
      flexWrap: 'wrap',
      justifyContent: 'center',
      margin: '0 -15px'
    },
    colMd8: {
      width: '66.66666667%',
      padding: '0 15px'
    },
    // colMdOffset2: {
    //   marginLeft: '16.66666667%'
    // },
    colSm12: {
      width: '100%',
      padding: '0 15px'
    },
    mainPageHeading: {
      position: 'relative',
      textAlign: 'center',
      fontWeight: 700,
      lineHeight: 1.3,
      color: '#fff',
      textTransform: 'uppercase',
      letterSpacing: '0.08em',
      margin: '0 0.67em 0.67em',
      fontSize: '48px'
    },
    headingAfter: {
      content: '" "',
      display: 'block',
      width: '100px',
      height: '1px',
      margin: '20px auto',
      background: '#4fbfa8'
    },
    btnl: {
      // border: 'none',
      fontFamily: 'serif',
      fontSize: '16px',
      border: '2px solid #fff',
      color: '#fff',
      background: 'transparent',
      cursor: 'pointer',
      padding: '16px 70px',
      display: 'inline-block',
      minHeight: '51px',
      margin: '5px 30px',
      textTransform: 'uppercase',
      letterSpacing: '1px',
      fontWeight: 900,
      outline: 0,
      position: 'relative',
      transition: 'all .3s'
    },
    icon: {
      display: 'none',
      position: 'absolute',
      bottom: '40px',
      left: '50%',
      marginLeft: '-20px',
      width: '40px',
      height: '40px',
      lineHeight: '40px',
      border: 'solid 2px #fff',
      borderRadius: '20px',
      zIndex: 3
    }
  };
  // Media query styles
  const mediaQueries = `
    @media (max-width: 1000px) {
      .content-media {
        position: relative !important;
        padding: 80px 0 !important;
        top: 0 !important;
        transform: translate(0) !important;
      }
    }
    
    @media (max-width: 600px) {
      .heading-media {
        font-size: 30px;
        margin-bottom: 40px;
      }
    }
    
    @media (max-width: 480px) {
      .btnl-media {
        padding: 12px 60px;
      }
    }
    
    @media (max-width: 768px) {
      .col-media {
        width: 100%;
        margin-left: 0;
      }
    }
    
    .btnl:hover {
      color: #0e83cd;
    }
    
    .btnl:hover::after {
      width: 100%;
    }
    
    .btnl::after {
      content: "";
      position: absolute;
      z-index: -1;
      transition: all .3s;
      width: 0%;
      height: 100%;
      top: 0;
      left: 0;
      background: #fff;
    }
    
    .clearfix::after {
      content: "";
      clear: both;
      display: table;
    }
  `;

  return (
    <>
      <style>{mediaQueries}</style>
      <div style={styles.wrapper}>
        <div style={styles.main}>
          <section id="page1" style={styles.page1}>
            <div style={styles.overlay}></div>
            <div style={styles.content} className="content-media">
              <div style={styles.container} className="clearfix">
                <div style={styles.row}>
                  <div style={{...styles.colMd8, ...styles.colMdOffset2, ...styles.colSm12}} className="col-media">
                    <h1 style={styles.mainPageHeading} className="heading heading-media">PLAY2020</h1>
                    {/* Custom pseudo-element for the heading line */}
                    <div style={styles.headingAfter}></div>
                    <Link to="/sign-in">
                      <button style={styles.btnl} className="btnl btnl-media">
                        Login
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div style={styles.icon} className="faa-float">
              <i className="fa fa-angle-double-down"></i>
            </div>
          </section>
        </div>
      </div>
    </>
  );
};

export default Welcome;