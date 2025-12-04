import React from "react";

const MatchTied = () => {
  return (
    <div className="w-full relative">
      <div className="bg-primaryBackground py-1 md:py-2 px-4 font-semibold md:mt-1 text-white">
        TIED_MATCH
      </div>
      <div>
      <div>
        <div className="bg-gray-200 w-full">
          <table className="w-full">
            <thead>
              <tr className="">
                <td className="text-xs font-bold text-primaryBackground90 pl-2 md:w-14">
                  Max: 1.00
                </td>
                <td>
                  <div className="md:w-14"></div>
                </td>
                <td>
                  <div className="md:w-14"></div>
                </td>
                <td>
                  <div className="text-center text-sm  py-1 md:py-2 bg-[#72BBEF] font-semibold md:w-14">
                    Back
                  </div>
                </td>
                <td>
                  <div className="text-center text-sm py-1 md:py-2 bg-[#FAA9BA] font-semibold md:w-14">
                    Lay
                  </div>
                </td>
                <td>
                  <div className="md:w-14"></div>
                </td>
                <td>
                  <div className="md:w-14"></div>
                </td>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-t border-gray-400 ">
                <td className="font-bold pl-2 w-full text-sm md:text-sm">
                  Yes
                </td>
                <td
                  onClick={() => setBetOpen(true)}
                  className="cursor-pointer bg-[#B2D6F0] text-center"
                >
                  <span className="font-semibold text-sm md:text-base ">
                    1.01
                  </span>
                  <br />
                  <span className="text-xs text-gray-600">229678.2</span>
                </td>
                <td className="bg-[#92C9F0] text-center">
                  <span className="font-semibold  text-sm md:text-base">
                    1.01
                  </span>
                  <br />
                  <span className="text-xs text-gray-600">229678.2</span>
                </td>
                <td className="bg-[#72BBEF] text-center">
                  <span className="font-semibold text-sm md:text-base">
                    1.01
                  </span>
                  <br />

                  <span className="text-xs text-gray-600">229678.2</span>
                </td>
                <td className="bg-[#FAA9BA] text-center">
                  <span className="font-semibold text-sm md:text-base">
                    1.01
                  </span>
                  <br />

                  <span className="text-xs text-gray-600">229678.2</span>
                </td>
                <td className="bg-[#F8BCC8] text-center">
                  <span className="font-semibold text-sm md:text-base">
                    1.01
                  </span>
                  <br />

                  <span className="text-xs text-gray-600">229678.2</span>
                </td>
                <td className="bg-[#F6CDD6] text-center">
                  <span className="font-semibold text-sm md:text-base">
                    1.01
                  </span>
                  <br />

                  <span className="text-xs text-gray-600">229678.2</span>
                </td>
              </tr>

              <tr className="border-b border-t border-gray-400 ">
                <td className="font-bold pl-2 w-full text-sm md:text-sm">
                  No
                </td>

                <td className="bg-[#B2D6F0] text-center">
                  <span className="font-semibold text-sm md:text-base">
                    1.01
                  </span>
                  <br />
                  <span className="text-xs text-gray-600">229678.2</span>
                </td>
                <td className="bg-[#92C9F0] text-center">
                  <span className="font-semibold  text-sm md:text-base">
                    1.01
                  </span>
                  <br />
                  <span className="text-xs text-gray-600">229678.2</span>
                </td>
                <td className="bg-[#72BBEF] text-center">
                  <span className="font-semibold text-sm md:text-base">
                    1.01
                  </span>
                  <br />

                  <span className="text-xs text-gray-600">229678.2</span>
                </td>
                <td className="bg-[#FAA9BA] text-center">
                  <span className="font-semibold text-sm md:text-base">
                    1.01
                  </span>
                  <br />

                  <span className="text-xs text-gray-600">229678.2</span>
                </td>
                <td className="bg-[#F8BCC8] text-center">
                  <span className="font-semibold text-sm md:text-base">
                    1.01
                  </span>
                  <br />

                  <span className="text-xs text-gray-600">229678.2</span>
                </td>
                <td className="bg-[#F6CDD6] text-center">
                  <span className="font-semibold text-sm md:text-base">
                    1.01
                  </span>
                  <br />

                  <span className="text-xs text-gray-600">229678.2</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      </div>
    </div>
  );
};

export default MatchTied;
