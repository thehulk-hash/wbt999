import React from "react";
import scaner from "../assets/scaner.jpg";

const UPI = () => {
  return (
    <div className="w-full ">
      <h2 className="text-center py-4 mb-2">
        <span className="border-b px-4 py-1 mb-4">UPI</span>
      </h2>

      <div className="pb-4 flex">
        <div className="w-1/2 border-l-black border-r ">
          <div className="bg-slate-100 w-96 px-8 py-4 flex  flex-col gap-1 rounded-xl mx-auto">
            <div className="flex justify-between items-center">
              <p>
                Name : <span className="font-thin">Shashvat sen</span>
              </p>
              <i className="fa-solid fa-copy cursor-pointer"></i>
            </div>
            <div className="flex justify-between items-center">
              <p>
                UPI Id : <span className="font-thin">shdhsgfhsf@jkdgvyuv</span>
              </p>
              <i className="fa-solid fa-copy cursor-pointer"></i>
            </div>

            <div className="flex justify-between items-center">
              <p>
                Min Amount : <span className="font-thin">100</span>
              </p>
            </div>
            <div className="flex justify-between items-center">
              <p>
                Max Ammount : <span className="font-thin">20,000</span>
              </p>
            </div>

            <div className=" w-full ml-[75px]">
              <img src={scaner} className="w-[150px] h-[208px]" />
            </div>
          </div>

          <div className="w-96 mx-auto border rounded-full p-2 my-4">
            <p className="text-center text-sm text-amber-600 font-medium">
              HOW TO TRANSFER UPI TO BANK
              <br />
              CLICK HERE WWW.UPITOBANK.COM
            </p>
          </div>

          <div className="w-96 mx-auto border rounded-2xl p-1">
            <div className="text-center text-sm bg-[#008D05] font-medium flex   flex-col gap-4 py-4 rounded-2xl text-white">
              <p>FOR PAYMENT RELATED ISSUES CLICK HERE</p>
              <i class="fa-brands fa-whatsapp"></i>
            </div>
          </div>
        </div>
        <div className="px-8 w-1/2 ">
          <div className="flex flex-col ">
            <label className="font-bold">Unique Transaction Reference *</label>
            <input
              type="text"
              className="p-2 w-full border rounded-md focus:outline-none my-1"
              placeholder="6 to 12 Digit UTR Number"
            />
          </div>

          <div className="flex flex-col my-4">
            <label id="file" className="font-bold">
              Upload Your Payment Proof *
            </label>
            <input
              type="file"
              className="p-2 w-full border rounded-md focus:outline-none my-1"
              placeholder="6 to 12 Digit UTR Number"
            />
          </div>
          <div className="flex flex-col my-4">
            <label id="file" className="font-bold">
              Amount
            </label>
            <input
              type="text"
              value={"100"}
              className="p-2 w-full border rounded-md focus:outline-none my-1"
              placeholder="6 to 12 Digit UTR Number"
            />
          </div>
          <div className="flex items-start gap-2 border-b pb-6">
            <input
              type="checkbox"
              className="p-2  border  focus:outline-none my-1"
              placeholder="6 to 12 Digit UTR Number"
            />
            <label id="file" className="text-sm">
              I have read and agree with the{" "}
              <span className="hover:underline text-blue-800">
                terms of payment and withdrawal policy.
              </span>
            </label>
          </div>

          <button className="text-white bg-green-400 w-full py-3 hover:bg-green-500 my-4">
            Submit
          </button>
        </div>
      </div>
    </div>
  );
};

export default UPI;
