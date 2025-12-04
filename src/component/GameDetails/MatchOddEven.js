import React, { useContext } from "react";
import { PlaceBetUseContext } from "../../Context/placeBetContext";

const MatchOddEven = ({ oddevenData, myCurrentBets }) => {
  const { placeBet, setPlaceBet, betData, setBetData } =
    useContext(PlaceBetUseContext);
  // const alternateOddEven = (data) => {
  //   const oddItems = data.filter((item) => item?.rname?.includes("odd"));
  //   const evenItems = data.filter((item) => item?.rname?.includes("even"));
  //   const alternatedArray = [];

  //   const maxLength = Math.max(oddItems.length, evenItems.length);
  //   for (let i = 0; i < maxLength; i++) {
  //     if (oddItems[i]) alternatedArray.push(oddItems[i]);
  //     if (evenItems[i]) alternatedArray.push(evenItems[i]);
  //   }

  //   return alternatedArray;
  // };
  // const alternatedData = alternateOddEven(oddevenData);

  const divideArrayInHalf = (arr) => {
    const middleIndex = Math.ceil(arr.length / 2);
    const firstHalf = arr.slice(0, middleIndex);
    const secondHalf = arr.slice(middleIndex);
    return { firstHalf, secondHalf };
  };

  const { firstHalf, secondHalf } = divideArrayInHalf(oddevenData);

  return (
    <div className="w-full">
      <div className="bg-primaryBackground py-1 px-2 font-semibold mt-1 text-white flex justify-between">
        oddeven
      </div>
      <div>
        <div className="hidden md:block">
          {secondHalf?.length > 0 ? (
            <div className="w-full flex gap-4">
              <table className="w-full bg-gray-200">
                <thead>
                  <tr>
                    <td></td>
                    <td className="w-14"></td>
                    <td className="w-14"></td>
                    <td className="w-14"></td>
                  </tr>
                </thead>
                <tbody>
                  {firstHalf?.map((data, index) => (
                    <tr
                      key={index}
                      className="border-b border-gray-400 relative"
                    >
                      <td className="font-normal pl-2 w-full text-sm  md:text-sm normal-case">
                        <div className="flex justify-between">
                          <span>{data?.rname ?? "-"}</span>
                          {/* Profit/Loss ------------------>>>>>>>>>>> */}
                          <span className="text-red-600 font-bold">
                            {(() => {
                              const filteredBets =
                                myCurrentBets?.currentBets?.filter(
                                  (doc) =>
                                    doc.currentBet.oddType === "fancy" &&
                                    doc.currentBet.sid === data?.sid
                                );
                              return filteredBets?.length
                                ? filteredBets.reduce(
                                    (acc, doc) =>
                                      acc + Number(doc.currentBet.stake),
                                    0
                                  ) * -1
                                : null;
                            })()}
                          </span>
                          {/* <<<<<<<-------------   Profit/Loss */}
                        </div>
                      </td>
                      <td colSpan="3" className="relative p-0">
                        {[
                          "CLOSED",
                          "SUSPENDED",
                          "Starting Soon.",
                          "Ball Running",
                        ].includes(data?.status) ? (
                          <div className="absolute uppercase inset-0 bg-gray-700 text-[#ff0000] font-bold text-center opacity-95 flex items-center justify-center z-10 h-full text-sm">
                            {data?.status}
                          </div>
                        ) : null}
                        <div className="flex">
                          <div
                            className="text-center bg-[#72BBEF] border w-full cursor-pointer"
                            onClick={() => {
                              setPlaceBet(true),
                                setBetData({
                                  betName: data?.rname + " - Odd",
                                  boxColor: "bg-[#72BBEF]",
                                  matchOdd: data?.b1,
                                  stake: 0,
                                  sid: data?.sid,
                                  oddType: "fancy",
                                  oddCategory: "Odd",
                                  betStatus: true,
                                });
                            }}
                          >
                            <span className="font-bold text-sm md:text-base">
                              {data?.b1}
                            </span>
                            <br />
                            <span className="text-xs md:text-xs text-gray-600">
                              {data?.bs1}
                            </span>
                          </div>
                          <div
                            className="text-center bg-[#72BBEF] border w-full cursor-pointer"
                            onClick={() => {
                              setPlaceBet(true),
                                setBetData({
                                  betName: data?.rname + " - Even",
                                  boxColor: "bg-[#72BBEF]",
                                  matchOdd: data?.b1,
                                  stake: 0,
                                  sid: data?.sid,
                                  oddType: "fancy",
                                  oddCategory: "Even",
                                  betStatus: true,
                                });
                            }}
                          >
                            <span className="font-bold text-sm md:text-base">
                              {data?.l1}
                            </span>
                            <br />
                            <span className="text-xs md:text-xs text-gray-600">
                              {data?.ls1}
                            </span>
                          </div>
                          <div className="hidden md:block m-auto">
                            <div className="ml-2 mr-1 text-primaryBackground90 text-xs font-bold">
                              <span className="whitespace-nowrap">
                                Min: 100.0
                              </span>
                              <br />
                              <span>Max: 1L</span>
                            </div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <table className="w-full bg-gray-200">
                <thead>
                  <tr>
                    <td></td>
                    <td className="w-14"></td>
                    <td className="w-14"></td>
                    <td className="w-14"></td>
                  </tr>
                </thead>
                <tbody>
                  {secondHalf?.map((data, index) => (
                    <tr
                      key={index}
                      className="border-b border-gray-400 relative"
                    >
                      <td className="font-normal pl-2 w-full text-sm  md:text-sm normal-case">
                        <div className="flex justify-between">
                          <span>{data?.rname ?? "-"}</span>
                          {/* Profit/Loss ------------------>>>>>>>>>>> */}
                          <span className="text-red-600 font-bold">
                            {(() => {
                              const filteredBets =
                                myCurrentBets?.currentBets?.filter(
                                  (doc) =>
                                    doc.currentBet.oddType === "fancy" &&
                                    doc.currentBet.sid === data?.sid
                                );
                              return filteredBets?.length
                                ? filteredBets.reduce(
                                    (acc, doc) =>
                                      acc + Number(doc.currentBet.stake),
                                    0
                                  ) * -1
                                : null;
                            })()}
                          </span>
                          {/* <<<<<<<-------------   Profit/Loss */}
                        </div>
                      </td>
                      <td colSpan="3" className="relative p-0">
                        {[
                          "CLOSED",
                          "SUSPENDED",
                          "Starting Soon.",
                          "Ball Running",
                        ].includes(data?.status) ? (
                          <div className="absolute uppercase inset-0 bg-gray-700 text-[#ff0000] font-bold text-center opacity-95 flex items-center justify-center z-10 h-full text-sm">
                            {data?.status}
                          </div>
                        ) : null}
                        <div className="flex">
                          <div
                            className="text-center bg-[#72BBEF] border w-full cursor-pointer"
                            onClick={() => {
                              setPlaceBet(true),
                                setBetData({
                                  betName: data?.rname + " - Odd",
                                  boxColor: "bg-[#72BBEF]",
                                  matchOdd: data?.b1,
                                  stake: 0,
                                  sid: data?.sid,
                                  oddType: "fancy",
                                  oddCategory: "Odd",
                                  betStatus: true,
                                });
                            }}
                          >
                            <span className="font-bold text-sm md:text-base">
                              {data?.b1}
                            </span>
                            <br />
                            <span className="text-xs md:text-xs text-gray-600">
                              {data?.bs1}
                            </span>
                          </div>
                          <div
                            className="text-center bg-[#72BBEF] border w-full cursor-pointer"
                            onClick={() => {
                              setPlaceBet(true),
                                setBetData({
                                  betName: data?.rname + " - Even",
                                  boxColor: "bg-[#72BBEF]",
                                  matchOdd: data?.b1,
                                  stake: 0,
                                  sid: data?.sid,
                                  oddType: "fancy",
                                  oddCategory: "Even",
                                  betStatus: true,
                                });
                            }}
                          >
                            <span className="font-bold text-sm md:text-base">
                              {data?.l1}
                            </span>
                            <br />
                            <span className="text-xs md:text-xs text-gray-600">
                              {data?.ls1}
                            </span>
                          </div>
                          <div className="hidden md:block m-auto">
                            <div className="ml-2 mr-1 text-primaryBackground90 text-xs font-bold">
                              <span className="whitespace-nowrap">
                                Min: 100.0
                              </span>
                              <br />
                              <span>Max: 1L</span>
                            </div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="w-full">
              <table className="w-full bg-gray-200">
                <thead>
                  <tr>
                    <td className="w-72"></td>
                    <td className="w-[4.5rem]"></td>
                    <td className="w-[4.5rem]"></td>
                  </tr>
                </thead>
                <tbody>
                  {oddevenData?.map((data, index) => (
                    <tr
                      key={index}
                      className="border-b border-gray-400 relative"
                    >
                      <td className="pl-2 text-sm md:text-sm font-normal md:flex relative">
                        <div className="flex justify-between mr-2">
                          <span>{data?.rname ?? "-"}</span>
                          {/* Profit/Loss ------------------>>>>>>>>>>> */}
                          <span className="text-red-600 font-bold">
                            {(() => {
                              const filteredBets =
                                myCurrentBets?.currentBets?.filter(
                                  (doc) =>
                                    doc.currentBet.oddType === "fancy" &&
                                    doc.currentBet.sid === data?.sid
                                );
                              return filteredBets?.length
                                ? filteredBets.reduce(
                                    (acc, doc) =>
                                      acc + Number(doc.currentBet.stake),
                                    0
                                  ) * -1
                                : null;
                            })()}
                          </span>
                          {/* <<<<<<<-------------   Profit/Loss */}
                        </div>
                        <span className="md:w-14"></span>
                      </td>
                      <td colSpan="2" className="relative p-0">
                        {[
                          "CLOSED",
                          "SUSPENDED",
                          "Starting Soon.",
                          "Ball Running",
                        ].includes(data?.status) ? (
                          <div className="absolute uppercase inset-0 bg-gray-700 text-[#ff0000] font-bold text-center opacity-95 flex items-center justify-center z-10 h-full text-sm">
                            {data?.status}
                          </div>
                        ) : null}
                        <div className="flex">
                          <div
                            className="text-center bg-[#72BBEF] border w-full cursor-pointer"
                            onClick={() => {
                              setPlaceBet(true),
                                setBetData({
                                  betName: data?.rname + " - Odd",
                                  boxColor: "bg-[#72BBEF]",
                                  matchOdd: data?.b1,
                                  stake: 0,
                                  sid: data?.sid,
                                  oddType: "fancy",
                                  oddCategory: "Odd",
                                  betStatus: true,
                                });
                            }}
                          >
                            <span className="font-bold text-sm md:text-base">
                              {data?.rname?.includes("odd") ? data?.b1 : "-"}
                            </span>
                            <br />
                            <span className="text-xs md:text-xs text-gray-600">
                              {data?.rname?.includes("odd") ? data?.bs1 : null}
                            </span>
                          </div>
                          <div
                            className="text-center bg-[#72BBEF] border w-full cursor-pointer"
                            onClick={() => {
                              setPlaceBet(true),
                                setBetData({
                                  betName: data?.rname + " - Even",
                                  boxColor: "bg-[#72BBEF]",
                                  matchOdd: data?.b1,
                                  stake: 0,
                                  sid: data?.sid,
                                  oddType: "fancy",
                                  oddCategory: "Even",
                                  betStatus: true,
                                });
                            }}
                          >
                            <span className="font-bold text-sm md:text-base">
                              {data?.rname?.includes("even") ? data?.l1 : "-"}
                            </span>
                            <br />
                            <span className="text-xs md:text-xs text-gray-600">
                              {data?.rname?.includes("even") ? data?.ls1 : null}
                            </span>
                          </div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Mobile view */}
        <div className="block md:hidden bg-gray-200">
          <table>
            <thead>
              <tr>
                <td className="w-72"></td>
                <td className="w-[4.5rem]"></td>
                <td className="w-[4.5rem]"></td>
              </tr>
            </thead>
            <tbody>
              {oddevenData?.map((data, index) => (
                <tr key={index} className="border-b border-gray-400 relative">
                  <td className="pl-2 text-sm md:text-sm font-normal md:flex relative">
                    <div className="flex justify-between mr-2">
                      <span>{data?.rname ?? "-"}</span>
                      {/* Profit/Loss ------------------>>>>>>>>>>> */}
                      <span className="text-red-600 font-bold">
                        {(() => {
                          const filteredBets =
                            myCurrentBets?.currentBets?.filter(
                              (doc) =>
                                doc.currentBet.oddType === "fancy" &&
                                doc.currentBet.sid === data?.sid
                            );
                          return filteredBets?.length
                            ? filteredBets.reduce(
                                (acc, doc) =>
                                  acc + Number(doc.currentBet.stake),
                                0
                              ) * -1
                            : null;
                        })()}
                      </span>
                      {/* <<<<<<<-------------   Profit/Loss */}
                    </div>
                    <span className="md:w-14"></span>
                  </td>
                  <td colSpan="2" className="relative p-0">
                    {[
                      "CLOSED",
                      "SUSPENDED",
                      "Starting Soon.",
                      "Ball Running",
                    ].includes(data?.status) ? (
                      <div className="absolute uppercase inset-0 bg-gray-700 text-[#ff0000] font-bold text-center opacity-95 flex items-center justify-center z-10 h-full text-sm">
                        {data?.status}
                      </div>
                    ) : null}
                    <div className="flex">
                      <div
                        className="text-center bg-[#72BBEF] border w-full"
                        onClick={() => {
                          setPlaceBet(true),
                            setBetData({
                              betName: data?.rname + " - Odd",
                              boxColor: "bg-[#72BBEF]",
                              matchOdd: data?.b1,
                              stake: 0,
                              sid: data?.sid,
                              oddType: "fancy",
                              oddCategory: "Odd",
                              betStatus: true,
                            });
                        }}
                      >
                        <span className="font-bold text-sm md:text-base">
                          {data?.rname?.includes("odd") ? data?.b1 : "-"}
                        </span>
                        <br />
                        <span className="text-xs md:text-xs text-gray-600">
                          {data?.rname?.includes("odd") ? data?.bs1 : null}
                        </span>
                      </div>
                      <div
                        className="text-center bg-[#72BBEF] border w-full"
                        onClick={() => {
                          setPlaceBet(true),
                            setBetData({
                              betName: data?.rname + " - Even",
                              boxColor: "bg-[#72BBEF]",
                              matchOdd: data?.b1,
                              stake: 0,
                              sid: data?.sid,
                              oddType: "fancy",
                              oddCategory: "Even",
                              betStatus: true,
                            });
                        }}
                      >
                        <span className="font-bold text-sm md:text-base">
                          {data?.rname?.includes("even") ? data?.l1 : "-"}
                        </span>
                        <br />
                        <span className="text-xs md:text-xs text-gray-600">
                          {data?.rname?.includes("even") ? data?.ls1 : null}
                        </span>
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default MatchOddEven;
