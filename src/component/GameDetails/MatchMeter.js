import React, { useContext } from "react";
import { PlaceBetUseContext } from "../../Context/placeBetContext";

const MatchMeter = ({ meterData, myCurrentBets }) => {
  const { placeBet, setPlaceBet, betData, setBetData } =
    useContext(PlaceBetUseContext);

  const divideArrayInHalf = (arr) => {
    const middleIndex = Math.ceil(arr.length / 2);
    const firstHalf = arr.slice(0, middleIndex);
    const secondHalf = arr.slice(middleIndex);
    return { firstHalf, secondHalf };
  };

  const { firstHalf, secondHalf } = divideArrayInHalf(meterData);

  return (
    <div className="w-full">
      <div className="bg-primaryBackground py-1 px-2 font-semibold mt-1 text-white flex justify-between">
        meter
      </div>
      <div>
        <div className="hidden md:block">
          {secondHalf?.length > 0 ? (
            <div className="w-full flex gap-4">
              <table className="w-full bg-gray-200">
                <thead>
                  <tr>
                    <td className="text-xs font-bold text-primaryBackground90 pl-2 w-14">
                      {" "}
                      Min:100.0 Max: 25k
                    </td>
                    <td></td>
                    <td>
                      <div className="text-center text-sm  md:text-base py-2 bg-[#FAA9BA] font-semibold w-14">
                        No
                      </div>
                    </td>
                    <td>
                      <div className="text-center text-sm  md:text-base py-2 bg-[#72BBEF] font-semibold w-14">
                        Yes
                      </div>
                    </td>
                  </tr>
                </thead>
                <tbody>
                  {firstHalf?.map((data, index) => (
                    <tr
                      key={index}
                      className="border-b border-t border-gray-400 relative"
                    >
                      <td className="pl-2 w-full text-sm md:text-sm font-normal">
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
                            className="text-center bg-[#FAA9BA] border w-full cursor-pointer"
                            onClick={() => {
                              if (Number(data?.l1) > 0) {
                                setPlaceBet(true),
                                  setBetData({
                                    betName: data?.rname,
                                    boxColor: "bg-[#FAA9BA]",
                                    matchOdd: data?.l1,
                                    stake: 0,
                                    sid: data?.sid,
                                    oddType: "fancy",
                                    oddCategory: "Yes",
                                  });
                              }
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
                          <div
                            className="text-center bg-[#72BBEF] border w-full cursor-pointer"
                            onClick={() => {
                              if (Number(data?.b1) > 0) {
                                setPlaceBet(true),
                                  setBetData({
                                    betName: data?.rname,
                                    boxColor: "bg-[#72BBEF]",
                                    matchOdd: data?.b1,
                                    stake: 0,
                                    sid: data?.sid,
                                    oddType: "fancy",
                                    oddCategory: "No",
                                  });
                              }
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
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <table className="w-full bg-gray-200">
                <thead>
                  <tr>
                    <td className="text-xs font-bold text-[#0D7A8E] pl-2 w-16">
                      {" "}
                      Min:100.0 Max: 25k
                    </td>
                    <td></td>
                    <td>
                      {" "}
                      <div className="text-center text-sm  md:text-base py-2 bg-[#FAA9BA] font-semibold w-16">
                        No
                      </div>
                    </td>
                    <td>
                      {" "}
                      <div className="text-center text-sm  md:text-base py-2 bg-[#72BBEF] font-semibold w-16">
                        Yes
                      </div>
                    </td>
                  </tr>
                </thead>
                <tbody>
                  {secondHalf?.map((data, index) => (
                    <tr
                      key={index}
                      className="border-b border-t border-gray-400 relative"
                    >
                      <td className="pl-2 w-full text-sm md:text-sm font-normal">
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
                            className="text-center bg-[#FAA9BA] border w-full cursor-pointer"
                            onClick={() => {
                              if (Number(data?.l1) > 0) {
                                setPlaceBet(true),
                                  setBetData({
                                    betName: data?.rname,
                                    boxColor: "bg-[#FAA9BA]",
                                    matchOdd: data?.l1,
                                    stake: 0,
                                    sid: data?.sid,
                                    oddType: "fancy",
                                    oddCategory: "Yes",
                                  });
                              }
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
                          <div
                            className="text-center bg-[#72BBEF] border w-full cursor-pointer"
                            onClick={() => {
                              if (Number(data?.b1) > 0) {
                                setPlaceBet(true),
                                  setBetData({
                                    betName: data?.rname,
                                    boxColor: "bg-[#72BBEF]",
                                    matchOdd: data?.b1,
                                    stake: 0,
                                    sid: data?.sid,
                                    oddType: "fancy",
                                    oddCategory: "No",
                                  });
                              }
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
                    <td className="text-xs font-bold text-[#0D7A8E] pl-2 w-14">
                      {" "}
                      Min:100.0 Max: 1L
                    </td>
                    <td></td>
                    <td>
                      <div className="text-center text-sm  md:text-base py-2 bg-[#FAA9BA] font-semibold w-14">
                        No
                      </div>
                    </td>
                    <td>
                      <div className="text-center text-sm  md:text-base py-2 bg-[#72BBEF] font-semibold w-14">
                        Yes
                      </div>
                    </td>
                  </tr>
                </thead>
                <tbody>
                  {firstHalf?.map((data, index) => (
                    <tr
                      key={index}
                      className="border-b border-t border-gray-400 relative"
                    >
                      <td className="font-normal pl-2 w-full text-sm md:text-sm lowercase">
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
                            className="text-center bg-[#FAA9BA] border w-full cursor-pointer"
                            onClick={() => {
                              if (Number(data?.l1) > 0) {
                                setPlaceBet(true),
                                  setBetData({
                                    betName: data?.rname,
                                    boxColor: "bg-[#FAA9BA]",
                                    matchOdd: data?.l1,
                                    stake: 0,
                                    sid: data?.sid,
                                    oddType: "fancy",
                                    oddCategory: "No",
                                  });
                              }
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
                          <div
                            className="text-center bg-[#72BBEF] border w-full cursor-pointer"
                            onClick={() => {
                              if (Number(data?.b1) > 0) {
                                setPlaceBet(true),
                                  setBetData({
                                    betName: data?.rname,
                                    boxColor: "bg-[#72BBEF]",
                                    matchOdd: data?.b1,
                                    stake: 0,
                                    sid: data?.sid,
                                    oddType: "fancy",
                                    oddCategory: "Yes",
                                  });
                              }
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
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="block md:hidden bg-gray-200">
          <table>
            <thead>
              <tr>
                <td className="text-xs font-bold text-[#0D7A8E] pl-2 w-72">
                  {" "}
                  Min:100.0 Max: 1L
                </td>
                <td></td>
                <td>
                  <div className="text-center text-sm  md:text-base py-2 bg-[#FAA9BA] font-semibold w-[4.5rem]">
                    No
                  </div>
                </td>
                <td>
                  <div className="text-center text-sm  md:text-base py-2 bg-[#72BBEF] font-semibold w-[4.5rem]">
                    Yes
                  </div>
                </td>
              </tr>
            </thead>
            <tbody>
              {meterData?.map((data, index) => (
                <tr
                  key={index}
                  className="border-b border-t border-gray-400 relative"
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
                        className="text-center bg-[#FAA9BA] border w-full cursor-pointer"
                        onClick={() => {
                          if (Number(data?.l1) > 0) {
                            setPlaceBet(true),
                              setBetData({
                                betName: data?.rname,
                                boxColor: "bg-[#FAA9BA]",
                                matchOdd: data?.l1,
                                stake: 0,
                                sid: data?.sid,
                                oddType: "fancy",
                                oddCategory: "Yes",
                              });
                          }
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
                      <div
                        className="text-center bg-[#72BBEF] border w-full cursor-pointer"
                        onClick={() => {
                          if (Number(data?.b1) > 0) {
                            setPlaceBet(true),
                              setBetData({
                                betName: data?.rname,
                                boxColor: "bg-[#72BBEF]",
                                matchOdd: data?.b1,
                                stake: 0,
                                sid: data?.sid,
                                oddType: "fancy",
                                oddCategory: "No",
                              });
                          }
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

export default MatchMeter;
