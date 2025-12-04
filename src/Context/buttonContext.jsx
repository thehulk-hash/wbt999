import React, { createContext, useState } from "react";
export const ButtonUseContext = createContext();

const ButtonContext = (props) => {
  const [gameButtons, setGameButtons] = useState([
    {priceLabel:100,priceValue:100},
    {priceLabel:200,priceValue:200},
    {priceLabel:500,priceValue:500},
    {priceLabel:1000,priceValue:1000},
    {priceLabel:2000,priceValue:2000},
    {priceLabel:5000,priceValue:5000},
    {priceLabel:10000,priceValue:10000},
    {priceLabel:20000,priceValue:20000},
    {priceLabel:50000,priceValue:50000},
    {priceLabel:100000,priceValue:100000},
]);
  const [casinoButtons,setCasinoButtons]=useState([
    {priceLabel:100,priceValue:100},
    {priceLabel:200,priceValue:200},
    {priceLabel:500,priceValue:500},
    {priceLabel:1000,priceValue:1000},
    {priceLabel:2000,priceValue:2000},
    {priceLabel:5000,priceValue:5000},
    {priceLabel:10000,priceValue:10000},
    {priceLabel:20000,priceValue:20000},
    {priceLabel:50000,priceValue:50000},
    {priceLabel:100000,priceValue:100000},
]);

  return (
    <ButtonUseContext.Provider
      value={{
        gameButtons,
        setGameButtons,
        casinoButtons,
        setCasinoButtons,
      }}
    >
      {props.children}
    </ButtonUseContext.Provider>
  );
};

export default ButtonContext;
