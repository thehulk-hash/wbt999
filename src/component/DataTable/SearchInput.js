import React from "react";

const SearchInput = ({
  onChange,
  onClear,
  name,
  value,
  widthSize,
  type,
  placeholder,
}) => {
  return (
    <div
      className={`${widthSize} h-[5vh] border overflow-hidden rounded border-zinc-400 flex`}
    >
      <input
        type={type || "text"}
        placeholder={placeholder || "Search"}
        className="w-full h-full p-3 outline-none border-none"
        onChange={onChange}
        value={value}
      />
      <div
        onClick={onClear}
        className={`xpointer-events-auto h-full w-10 cursor-pointer m-auto flex items-center justify-center bg-red-500`}
      >
        <i className="ri-close-large-line text-white font-bold text-lg"></i>
      </div>
    </div>
  );
};

export default SearchInput;
