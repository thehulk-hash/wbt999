/* eslint-disable jsx-a11y/iframe-has-title */
import React from "react";

const Frame = ({ item }) => {
  return (
    <div className="bg-gray-100  text-black flex justify-between w-full overflow-hidden relative pb-[54.55%] box-border">
      <iframe
        className="absolute left-0 top-0"
        src={`${item?.gameTvLink}`}
        // src={`https://jeetkaadda.com/casino-video/?gameTvLink=${item?.gameTvLink}`}
        height="100%"
        width="100%"
        scrolling="no"
        loading="lazy"
      ></iframe>
    </div>
  );
};

export default Frame;
