import React, { useState } from "react";
import { FaUserAlt } from "react-icons/fa";
import { IoFlag } from "react-icons/io5";
import { toast } from "react-toastify";

const PlayerAvailable = ({
  player,
  setCoin,
  coin,
  setSelectedPlayers,
  selectedPlayers,
}) => {
  const { name, country, image, role, battingStyle, price, rating } = player;

  const [isSelected, setIsSelected] = useState(false);

  const handleChoosePlayer = () => {
    let newCoin = coin - player.price;
    if (newCoin >= 0) {
      setCoin(coin - player.price);
    } else {
      toast.error(" not enough coin to purchase this Player");
    }

    toast.success(`${player.name} is Selected`);
    setIsSelected(true);
    setSelectedPlayers([...selectedPlayers, player]);
  };

  return (
    <>
      <div className="w-full bg-white rounded-2xl shadow-md p-4 ">
        {/* Image */}
        <img
          src={image}
          alt=""
          className="w-full h-56 object-contain rounded-xl"
        />

        {/* Name */}
        <div className="flex items-center gap-2 mt-4">
          <FaUserAlt className="text-gray-500" />
          <h2 className="text-lg font-semibold">{name}</h2>
        </div>

        {/* Country + Role */}
        <div className="flex items-center justify-between mt-2 text-sm text-gray-500">
          <div className="flex items-center gap-1">
            <IoFlag />
            <span>{country}</span>
          </div>
          <span className="bg-gray-100 px-3 py-1 rounded-full text-xs">
            {role}
          </span>
        </div>

        <hr className="my-4" />

        {/* Info */}
        <div className="space-y-2 text-sm">
          <p className="font-semibold">Rating ({rating})</p>

          <div className="flex justify-between">
            <span className="font-semibold">Batting</span>
            <span className="text-gray-500">{battingStyle}</span>
          </div>

          <div className="flex justify-between items-center mt-2">
            <span className="font-semibold">Price: ${price}</span>

            <button
              onClick={handleChoosePlayer}
              disabled={isSelected ? true : false}
              className="btn"
            >
              {isSelected === true ? "Selected" : "Choose Player"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default PlayerAvailable;
