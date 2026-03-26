import React from "react";
import Currency from '../../assets/Currency.png'
import logo from '../../assets/logo.png'



const Navbar = ({coin}) => {
  return (
    <div>
      <div className="navbar  bg-base-100 shadow-sm py-2 ">
        <div className="flex-1">
          <a className=""><img src={logo} alt="" /></a>
        </div>
        <div className="flex-none ">
          <button className="btn  text-xl font-medium">
            {coin} Coin
            <img src={Currency} alt="" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
