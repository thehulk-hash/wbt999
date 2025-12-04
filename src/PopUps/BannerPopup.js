import React, { useState, useEffect } from "react";
import { useCookies } from "react-cookie";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css"; // Import carousel styles

const BannerPopup = ({ banners, setBannerPopup }) => {
  const [cookies, setCookie] = useCookies(["user"]);
  const [hasPopupBeenShown, setHasPopupBeenShown] = useState(
    !!cookies.hasPopupBeenShown
  );

  const cookieExpireTime = parseInt(import.meta.env.VITE_COOKIE_EXPIRE_TIME); // Read the expiration time from env
  const expiresInCustomTime = new Date();
  expiresInCustomTime.setTime(expiresInCustomTime.getTime() + cookieExpireTime);

  useEffect(() => {
    if (hasPopupBeenShown) {
      setCookie("hasPopupBeenShown", true, { expires: expiresInCustomTime });
    }
  }, [hasPopupBeenShown]);

  const handleClosePopup = () => {
    setHasPopupBeenShown(true);
    setTimeout(() => {
      return setBannerPopup(false);
    }, 1000);
  };

  if (hasPopupBeenShown) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-90 z-50">
      <div className="w-full overflow-hidden">
        <div className="w-full m-auto py-2 px-4 bg-primaryBackground md:bg-transparent text-xl font-bold text-white flex justify-end items-end">
          <i
            onClick={handleClosePopup}
            className="cursor-pointer fa-solid fa-xmark"
            role="button"
            aria-label="Close"
          ></i>
        </div>

        {/* //DESKTOP BANNERS */}
        <div className="w-full bg-transparent hidden md:block">
          <Carousel autoPlay showThumbs={false} infiniteLoop={true}>
            {banners?.banners
              ?.filter((doc) => ["web", "both"].includes(doc?.type))
              ?.map((item, index) => (
                <div key={index} className="flex justify-center items-center">
                  <img
                    // src={import.meta.env.VITE_SERVER_URL + "/" + item?.image}
                    src={`https://${import.meta.env.VITE_S3_BUCKET_NAME}.s3.${
                      import.meta.env.VITE_AWS_REGION
                    }.amazonaws.com/${item?.image}`}
                    className="w-full md:h-[90vh] md:object-contain align-middle"
                    alt="banner"
                  />
                </div>
              ))}
          </Carousel>
        </div>

        {/* //MOBILE SCREENS */}
        <div className="w-full bg-transparent block md:hidden">
          <Carousel autoPlay showThumbs={false} infiniteLoop={true}>
            {banners?.banners
              ?.filter((doc) => ["mobile", "both"].includes(doc?.type))
              ?.map((item, index) => (
                <div key={index} className="flex justify-center items-center">
                  <img
                    // src={import.meta.env.VITE_SERVER_URL + "/" + item?.image}
                    src={`https://${import.meta.env.VITE_S3_BUCKET_NAME}.s3.${
                      import.meta.env.VITE_AWS_REGION
                    }.amazonaws.com/${item?.image}`}
                    className="w-full md:h-[90vh] md:object-contain align-middle"
                    alt="banner"
                  />
                </div>
              ))}
          </Carousel>
        </div>
      </div>
    </div>
  );
};

export default BannerPopup;
