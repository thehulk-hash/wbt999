import React, { createContext, useState } from "react";
export const PlaceBetUseContext = createContext();

const PlaceBetContext = (props) => {
  const [placeBet, setPlaceBet] = useState(false);
  const [betData, setBetData] = useState({
    betName: false,
    boxColor: false,
    matchOddVariant: false,
    matchOdd: false,
    stake: 0,
    betRate: false,
    profit: false,
    loss: false,
    sid: false,
    oddType: "",
    oddSubType: "",
    oddCategory: "",
    otherInfo: {},
    name: "",
  });
  const [latestBetData, setLatestBetData] = useState(betData); // Track the last bet data
  const [activeMarketId, setActiveMarketId] = useState(null);
  return (
    <PlaceBetUseContext.Provider
      value={{
        placeBet,
        setPlaceBet,
        betData,
        setBetData,
        latestBetData,
        setLatestBetData,
        activeMarketId, // ✅ Provide करें
        setActiveMarketId, // ✅ Provide करें
      }}
    >
      {props.children}
    </PlaceBetUseContext.Provider>
  );
};

export default PlaceBetContext;
