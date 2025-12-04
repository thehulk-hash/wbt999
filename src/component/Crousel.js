
import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

const BannerSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [banners, setBanners] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const autoPlayRef = useRef(null);
  const sliderRef = useRef(null);

  // Sample banner data
  const sampleBanners = [
    {
      id: 1,
      imageUrl: "https://bsf2020.s3.ap-south-1.amazonaws.com/banners/cm9shsa2q2eht7dkn22px43bq.jpg",
      title: "Banner 1",
      link: "/promotion/1"
    },
    {
      id: 2,
      imageUrl: "https://bsf2020.s3.ap-south-1.amazonaws.com/banners/cm9shsld92egh8vkn1rtcekkm.jpg",
      title: "Banner 2", 
      link: "/promotion/2"
    },
    {
      id: 3,
      imageUrl: "https://bsf2020.s3.ap-south-1.amazonaws.com/banners/cmb4xwkok1lceprknbrb668lc.jpg",
      title: "Banner 3",
      link: "/promotion/3"
    }
  ];

  useEffect(() => {
    // Simulate API call
    const fetchBanners = async () => {
      try {
        setIsLoading(true);
        setBanners(sampleBanners);
        setIsLoading(false);
      } catch (error) {
        console.error('Error fetching banners:', error);
        setBanners(sampleBanners);
        setIsLoading(false);
      }
    };

    fetchBanners();
  }, []);

  // Auto-play functionality
  useEffect(() => {
    if (banners.length > 1) {
      autoPlayRef.current = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % banners.length);
      }, 3000);
    }

    return () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
      }
    };
  }, [banners.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % banners.length);
    resetAutoPlay();
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length);
    resetAutoPlay();
  };

  const resetAutoPlay = () => {
    if (autoPlayRef.current) {
      clearInterval(autoPlayRef.current);
    }
    autoPlayRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 3000);
  };

  // Calculate container width based on number of banners
  const getStageWidth = () => {
    return banners.length * 566; // 566px per slide
  };

  if (isLoading) {
    return (
      <div className="col-md-6 mx-auto my-2">
        <div className="p-0">
          <div className="owl-carousel owl-theme owl-loaded owl-responsive owl-drag">
            <div className="owl-stage-outer ng-star-inserted">
              <div className="ng-tns-c556756694-2 ng-star-inserted">
                <div className="owl-stage ng-tns-c556756694-2">
                  <div className="owl-item ng-tns-c556756694-2 ng-star-inserted" style={{ width: '566px' }}>
                    <div className="p-1 d-block ng-star-inserted" style={{ height: '130px', background: '#f0f0f0' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!banners || banners.length === 0) {
    return null;
  }

  return (
    <div className="col-md-6 mx-auto my-2">
      <div className="px-[30px] md:p-0">
        <div className="owl-carousel owl-theme owl-loaded owl-responsive owl-drag">          
          {/* Owl Stage Outer - Fixed width container */}
          <div className="owl-stage-outer ng-star-inserted" style={{ overflow: 'hidden' }}>
            <div className="ng-tns-c556756694-2 ng-star-inserted">              
              {/* Owl Stage - Full width for all slides */}
              <div 
                ref={sliderRef}
                className="owl-stage ng-tns-c556756694-2"
                style={{ 
                  width: `${getStageWidth()}px`,
                  transform: `translate3d(-${currentSlide * 566}px, 0px, 0px)`,
                  transition: 'transform 0.5s ease-in-out',
                  display: 'flex'
                }}
              >
                {/* Main banner items only - No cloned items */}
                {banners.map((banner, index) => (
                  <div 
                    key={banner.id}
                    className={`owl-item ng-tns-c556756694-2 ng-star-inserted ${index === currentSlide ? 'active' : ''}`}
                    style={{ 
                      width: '566px',
                      display: 'block'
                    }}
                  >
                    <Link 
                      to={banner.link} 
                      className="p-1 d-block n" 
                      title={banner.title}
                    >
                      <img 
                        className="d-block w-100 h-130 object-contain"
                        src={banner.imageUrl} 
                        alt={banner.title}
                        title={banner.title}
                        style={{ 
                          height: '130px', 
                          objectFit: 'cover',
                          width: '100%'
                        }}
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/566x130/333/fff?text=Banner+Image';
                        }}
                      />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Navigation Arrows */}
          {banners.length > 1 && (
            <div className="owl-nav ng-star-inserted">
              {/* <div className="owl-prev" onClick={prevSlide}>
                <i className="fa fa-angle-left"></i>
              </div>
              <div className="owl-next" onClick={nextSlide}>
                <i className="fa fa-angle-right"></i>
              </div> */}
            </div>
          )}

          {/* Dots Indicator */}
          {banners.length > 1 && (
            <div className="owl-dots ng-star-inserted">
              {banners.map((_, index) => (
                <button
                  key={index}
                  className={`owl-dot ${index === currentSlide ? 'active' : ''}`}
                  onClick={() => {
                    setCurrentSlide(index);
                    resetAutoPlay();
                  }}
                >
                  <span></span>
                </button>
              ))}
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default BannerSlider;


// import React, { useState, useEffect, useRef } from 'react';
// import { Link } from 'react-router-dom';

// const Crousel = () => {
//   const [currentSlide, setCurrentSlide] = useState(0);
//   const [banners, setBanners] = useState([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const autoPlayRef = useRef(null);

//   // Sample banner data
//   const sampleBanners = [
//     {
//       id: 1,
//       imageUrl: "https://bsf2020.s3.ap-south-1.amazonaws.com/banners/cm9shsa2q2eht7dkn22px43bq.jpg",
//       title: "Banner 1",
//       link: "/promotion/1"
//     },
//     {
//       id: 2,
//       imageUrl: "https://bsf2020.s3.ap-south-1.amazonaws.com/banners/cm9shsld92egh8vkn1rtcekkm.jpg",
//       title: "Banner 2", 
//       link: "/promotion/2"
//     },
//     {
//       id: 3,
//       imageUrl: "https://bsf2020.s3.ap-south-1.amazonaws.com/banners/cmb4xwkok1lceprknbrb668lc.jpg",
//       title: "Banner 3",
//       link: "/promotion/3"
//     }
//   ];

//   useEffect(() => {
//     // Simulate API call
//     const fetchBanners = async () => {
//       try {
//         setIsLoading(true);
//         // Yahan aap actual API call karenge
//         setBanners(sampleBanners);
//         setIsLoading(false);
//       } catch (error) {
//         console.error('Error fetching banners:', error);
//         setBanners(sampleBanners);
//         setIsLoading(false);
//       }
//     };

//     fetchBanners();
//   }, []);

//   // Auto-play functionality
//   useEffect(() => {
//     if (banners.length > 1) {
//       autoPlayRef.current = setInterval(() => {
//         setCurrentSlide((prev) => (prev + 1) % banners.length);
//       }, 3000);
//     }

//     return () => {
//       if (autoPlayRef.current) {
//         clearInterval(autoPlayRef.current);
//       }
//     };
//   }, [banners.length]);

//   const nextSlide = () => {
//     setCurrentSlide((prev) => (prev + 1) % banners.length);
//     resetAutoPlay();
//   };

//   const prevSlide = () => {
//     setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length);
//     resetAutoPlay();
//   };

//   const resetAutoPlay = () => {
//     if (autoPlayRef.current) {
//       clearInterval(autoPlayRef.current);
//     }
//     autoPlayRef.current = setInterval(() => {
//       setCurrentSlide((prev) => (prev + 1) % banners.length);
//     }, 3000);
//   };

//   if (isLoading) {
//     return (
//       <div className="col-md-6 mx-auto my-2">
//         <div className="p-0">
//           <div className="owl-carousel owl-theme owl-loaded owl-responsive owl-drag">
//             <div className="owl-stage-outer ng-star-inserted">
//               <div className="ng-tns-c556756694-2 ng-star-inserted">
//                 <div className="owl-stage ng-tns-c556756694-2">
//                   <div className="owl-item ng-tns-c556756694-2 ng-star-inserted" style={{ width: '566px', height: '0px' }}>
//                     <div className="p-1 d-block ng-star-inserted" style={{ height: '130px', background: '#f0f0f0' }}></div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   if (!banners || banners.length === 0) {
//     return null;
//   }

//   return (
//     <div className="col-md-6 mx-auto my-2">
//       <div className="p-0">
//         <div className="owl-carousel owl-theme owl-loaded owl-responsive owl-drag">
          
//           {/* Owl Stage Outer */}
//           <div className="owl-stage-outer ng-star-inserted">
//             <div className="ng-tns-c556756694-2 ng-star-inserted">
              
//               {/* Owl Stage */}
//               <div 
//                 className="owl-stage ng-tns-c556756694-2"
//                 style={{ 
//                   transform: `translate3d(-${currentSlide * 566}px, 0px, 0px)`,
//                   transition: 'all 0.25s ease',
//                   display: 'flex'
//                 }}
//               >
//                 {/* Cloned items for infinite effect */}
//                 {banners.length > 1 && (
//                   <>
//                     <div className="owl-item ng-tns-c556756694-2 ng-star-inserted cloned" style={{ width: '566px', height: '0px' }}>
//                       <Link 
//                         to={banners[banners.length - 1].link} 
//                         className="p-1 d-block ng-star-inserted" 
//                         title={banners[banners.length - 1].title}
//                       >
//                         <img 
//                           className="d-block w-100 h-130"
//                           src={banners[banners.length - 1].imageUrl} 
//                           alt={banners[banners.length - 1].title}
//                           title={banners[banners.length - 1].title}
//                           style={{ height: '130px', objectFit: 'cover' }}
//                         />
//                       </Link>
//                     </div>
//                   </>
//                 )}

//                 {/* Main banner items */}
//                 {banners.map((banner, index) => (
//                   <div 
//                     key={banner.id}
//                     className={`owl-item ng-tns-c556756694-2 ng-star-inserted ${index === currentSlide ? 'active' : ''}`}
//                     style={{ width: '566px', height: index === currentSlide ? 'auto' : '0px' }}
//                   >
//                     <Link 
//                       to={banner.link} 
//                       className="p-1 d-block ng-star-inserted" 
//                       title={banner.title}
//                     >
//                       <img 
//                         className="d-block w-100 h-130"
//                         src={banner.imageUrl} 
//                         alt={banner.title}
//                         title={banner.title}
//                         style={{ height: '130px', objectFit: 'cover' }}
//                         onError={(e) => {
//                           e.target.src = 'https://via.placeholder.com/566x130/333/fff?text=Banner+Image';
//                         }}
//                       />
//                     </Link>
//                   </div>
//                 ))}

//                 {/* Cloned items for infinite effect */}
//                 {banners.length > 1 && (
//                   <>
//                     <div className="owl-item ng-tns-c556756694-2 ng-star-inserted cloned" style={{ width: '566px', height: '0px' }}>
//                       <Link 
//                         to={banners[0].link} 
//                         className="p-1 d-block ng-star-inserted" 
//                         title={banners[0].title}
//                       >
//                         <img 
//                           className="d-block w-100 h-130"
//                           src={banners[0].imageUrl} 
//                           alt={banners[0].title}
//                           title={banners[0].title}
//                           style={{ height: '130px', objectFit: 'cover' }}
//                         />
//                       </Link>
//                     </div>
//                   </>
//                 )}
//               </div>
//             </div>
//           </div>

//           {/* Navigation Arrows */}
//           {banners.length > 1 && (
//             <div className="owl-nav disabled ng-star-inserted">
//               <div className="owl-prev" onClick={prevSlide}>
//                 <i className="fa fa-angle-left"></i>
//               </div>
//               <div className="owl-next" onClick={nextSlide}>
//                 <i className="fa fa-angle-right"></i>
//               </div>
//             </div>
//           )}

//           {/* Dots Indicator */}
//           {banners.length > 1 && (
//             <div className="owl-dots disabled ng-star-inserted">
//               {banners.map((_, index) => (
//                 <button
//                   key={index}
//                   className={`owl-dot ${index === currentSlide ? 'active' : ''}`}
//                   onClick={() => {
//                     setCurrentSlide(index);
//                     resetAutoPlay();
//                   }}
//                 ></button>
//               ))}
//             </div>
//           )}

//         </div>
//       </div>
//     </div>
//   );
// };

// export default Crousel;