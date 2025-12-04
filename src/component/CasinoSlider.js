import React from "react";
import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader
import { Carousel } from "react-responsive-carousel";
import { useCookies } from "react-cookie";
import { useNavigate } from "react-router-dom";
import { getAllCasinoSliders } from "../helpers/casinosliders";
import { decodedTokenData, signout } from "../helpers/auth";
import { useQuery } from "react-query";

const CasinoSlider = () => {
  const [cookies, setCookie, removeCookie] = useCookies(["user"]);
  const navigate = useNavigate();

  // Decode token safely
  const { userId } = cookies.user ? decodedTokenData(cookies) || {} : {};

  const {
    isLoading,
    data: data1,
    refetch,
  } = useQuery(["casinosliders", { cookies }], () =>
    getAllCasinoSliders(cookies)
  );

  if (
    data1?.error === "Token has expired" ||
    data1?.error === "Invalid token"
  ) {
    signout(userId, removeCookie, () => {
      navigate("/sign-in");
      return null;
    });
  }

  return (
    <div className="w-full my-2">
      <Carousel autoPlay showThumbs={false} infiniteLoop={true}>
        {data1?.Sliders?.map((item, index) => (
          <div>
            <img
              key={index}
              // src={`${import.meta.env.VITE_SERVER_URL}/${item?.image}`}
              src={`https://${import.meta.env.VITE_S3_BUCKET_NAME}.s3.${
                import.meta.env.VITE_AWS_REGION
              }.amazonaws.com/${item?.image}`}
              loading="lazy"
              className="w-full md:h-[60vh] object-contain md:object-cover"
              alt="casino-slider"
            />
          </div>
        ))}
      </Carousel>
    </div>
  );
};

export default CasinoSlider;
