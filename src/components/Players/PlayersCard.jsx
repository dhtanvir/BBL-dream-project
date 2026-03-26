import React from "react";
import PlayerAvailable from "./PlayerAvailable";

const PlayersCard = ({ Players, setCoin, coin, setSelectedPlayers ,selectedPlayers}) => {
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  items-center justify-between gap-4 pb-10">
        {Players.map((player) => (
          <PlayerAvailable
            key={player.id}
            player={player}
            setCoin={setCoin}
            coin={coin}
            setSelectedPlayers={setSelectedPlayers}
            selectedPlayers={selectedPlayers}
          />
        ))}
      </div>
    </div>
  );
};

export default PlayersCard;
