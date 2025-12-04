// SkeletonLoader.jsx
import React from "react";

const SkeletonLoader2 = () => {
  return (
    <div class="mx-auto w-full h-full md:h-36 rounded-md border border-primaryBackground p-4">
      <div class="flex animate-pulse space-x-4 h-full">
        <div class="flex-1 space-y-6 py-1 align-bottom m-auto">
          <div class="space-y-3">
            <div class="flex flex-col items-center space-y-2">
              {/* <!-- Circle --> */}
              <div class="md:w-24 md:h-24 w-12 h-12 rounded-full bg-gray-200"></div>
              {/* <!-- Bottom Line --> */}
              <div class="w-full h-2 rounded bg-gray-200"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkeletonLoader2;
