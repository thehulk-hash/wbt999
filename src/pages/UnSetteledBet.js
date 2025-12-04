import React from "react";

const UnSetteledBet = () => {
  return (
    <div className="w-full md:mr-1">
      <div>
        <h2 className="mb-4 text-xl py-2 px-4 font-semibold bg-[#04303E] text-white">
          UnSetteled Bet
        </h2>
        <div className="px-2 md:px-0">
          <div className="flex gap-4 ">
            <div className="flex items-center">
              <input
                type="radio"
                className="p-2  md:ml-6 mr-1 md:mr-2 rounded-full text-2xl"
              />
              <span className=" text-sm md:text-base">Matched</span>
            </div>
            <div className="flex items-center">
              <input
                type="radio"
                className="p-2  md:ml-6 mr-1 md:mr-2 rounded-full text-2xl"
              />
              <span className=" text-sm md:text-base">Un-Matched</span>
            </div>
            <div className="flex items-center">
              <input
                type="radio"
                className="p-2  md:ml-6 mr-1 md:mr-2 rounded-full text-2xl"
              />
              <span className=" text-sm md:text-base">Delete</span>
            </div>
          </div>

          <div className="w-full overflow-x-scroll">
            <table className="w-full my-4">
              <thead className="bg-gray-200 text-[#04303E] border border-[#989898] ">
                <tr className="whitespace-nowrap">
                  <th className=" px-1 py-2 md:p-4 border-r border-[#989898] whitespace-nowrap">
                    No
                  </th>
                  <th className="px-1 py-2 md:p-4 border-r border-[#989898] whitespace-nowrap">
                    Event Name
                  </th>
                  <th className="px-1 py-2 md:p-4 border-r border-[#989898] whitespace-nowrap">
                    Nation
                  </th>
                  <th className="px-1 py-2 md:p-4 border-r border-[#989898] whitespace-nowrap">
                    Event Type
                  </th>
                  <th className="px-1 py-2 md:p-4 border-r border-[#989898] whitespace-nowrap">
                    Market Name
                  </th>
                  <th className="px-1 py-2 md:p-4 border-r border-[#989898] whitespace-nowrap">
                    Side
                  </th>
                  <th className="px-1 py-2 md:p-4 border-r border-[#989898] whitespace-nowrap">
                    Rate
                  </th>
                  <th className="px-1 py-2 md:p-4 border-r border-[#989898] whitespace-nowrap">
                    Amount
                  </th>
                  <th className="px-1 py-2 md:p-4 border-r border-[#989898] whitespace-nowrap">
                    Place Date
                  </th>
                  <th className="px-1 py-2 md:p-4 border-r border-[#989898] whitespace-nowrap">
                    Match Date
                  </th>
                </tr>
              </thead>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UnSetteledBet;
