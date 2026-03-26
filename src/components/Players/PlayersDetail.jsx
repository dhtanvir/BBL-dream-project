import React, { use, useState } from "react";
import PlayersCard from "./PlayersCard";
import SelectedPlayers from "./SelectedPlayers";

const PlayersDetail = ({ PlayersPromise, setCoin, coin }) => {
  const Players = use(PlayersPromise);

  //   console.log(Players);

  const [selectType, setSelectType] = useState("available");
  const [selectedPlayers, setSelectedPlayers] = useState([]);

  return (
    <div>
      <div className="grid grid-cols-2 items-center  py-10">
        {selectType === "available" ? (
          <h6 className="text-2xl font-medium text-black">Available Players</h6>
        ) : (
          <h6 className="text-2xl font-medium text-black">
            Selected Players ({selectedPlayers.length}/{Players.length})
          </h6>
        )}

        <div className="join join-vertical lg:join-horizontal flex place-content-end ">
          <button
            onClick={() => setSelectType("available")}
            className={`btn join-item ${selectType === "available" ? "bg-[#E7FE29]" : ""}`}
          >
            Available
          </button>
          <button
            onClick={() => setSelectType("Selected")}
            className={`btn join-item ${selectType === "Selected" ? "bg-[#E7FE29]" : " "}`}
          >
            Selected ({selectedPlayers.length})
          </button>
        </div>
      </div>

      {selectType === "available" ? (
        <PlayersCard
          Players={Players}
          setCoin={setCoin}
          coin={coin}
          setSelectedPlayers={setSelectedPlayers}
          selectedPlayers={selectedPlayers}
        />
      ) : (
        <SelectedPlayers
          selectedPlayers={selectedPlayers}
          setSelectedPlayers={setSelectedPlayers}
          setCoin={setCoin}
          coin={coin}
        />
      )}
    </div>
  );
};

export default PlayersDetail;
