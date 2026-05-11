import React from "react";
// import { CiSearch } from "react-icons/ci";

const Header = () => {
  return (
    <header className="max-w-[1240px] w-full mx-auto">
      <div className="flex items-center justify-between w-full">
        <span>
          <img src="/assets/logo.svg" alt="Logo" />
        </span>

        <div>
          {/* <CiSearch /> */}

          <input
            className="border px-4 py-2  rounded-[25px] w-[572px]"
            type="search store"
            placeholder="Search store"
          />
        </div>

        <button className="px-[28px] py-[14px] bg-[#534D4D] rounded-[20px]">
          sign in
        </button>
      </div>
    </header>
  );
};

export default Header;
