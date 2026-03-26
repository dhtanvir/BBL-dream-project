import React from "react";
import bgShadow from "../../assets/bg-shadow.png";
import bannerMain from "../../assets/banner-main.png";

const Banner = () => {
  return (
    <div>
      <div
        className="min-h-[80vh] rounded-2xl bg-cover bg-center bg-black mt-5 flex items-center justify-center"
        style={{ backgroundImage: `url(${bgShadow})` }}
      >
        <div className=" flex flex-col items-center justify-center gap-5">
          <img src={bannerMain} alt="" />
          <div className="text-center space-y-8 py-5">
            <h2 className="text-5xl text-amber-50 font-bold">Assemble Your Ultimate Dream 11 Cricket Team</h2>
            <h6 className="text-2xl text-gray-400">Beyond Boundaries Beyond Limits</h6>
          </div>
          {/* button */}
          <button class="neon-button">Claim Free Credit</button>
        </div>
      </div>
    </div>
  );
};

export default Banner;
