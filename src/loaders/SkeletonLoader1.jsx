// SkeletonLoader.jsx
import React from "react";

const SkeletonLoader1 = () => {
  return (
    <div class="mx-auto w-full rounded-md border border-primaryBackground p-4">
      <div class="flex animate-pulse space-x-4">
        <div class="flex-1 space-y-6 py-1">
          <div class="space-y-3">
            <div class="grid grid-cols-3 gap-2">
              <div class="col-span-2 h-2 rounded bg-gray-200"></div>
              <div class="col-span-1 h-2 rounded bg-gray-200"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkeletonLoader1;
