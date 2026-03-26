import { MdDelete } from "react-icons/md";

const SelectedPlayers = ({
  selectedPlayers,
  setSelectedPlayers,
  setCoin,
  coin,
}) => {
  //   console.log(selectedPlayers, "selectedPlayers");

  const handleDeleteSelectedPlayer = (play) => {
    // console.log(selectedPlayers, "selectedPlayers");
    const filteredPlayers = selectedPlayers.filter(
      (selectPlayer) => selectPlayer.name != play.name,
    );
    // console.log(filteredPlayers, "filteredPlayers");
    setSelectedPlayers(filteredPlayers);
    setCoin(coin + play.price);
  };

  return (
    <div>
      {selectedPlayers.length === 0 ? (
        <div className="h-20 flex flex-col items-center justify-center space-y-3">
          <h2 className="text-2xl font-bold ">No Players Selected </h2>
          <p className="text-balance ">Go to Available Tab to Select Player</p>
        </div>
      ) : (
        selectedPlayers.map((play, i) => {
          //   console.log(play.name);
          return (
            <div key={i} className="py-2 px-5">
              <div className="flex items-center justify-between border rounded-2xl p-5">
                <div className="flex items-center gap-4">
                  <img
                    src={play.image}
                    alt={play.name}
                    className="w-16 h-16 object-cover rounded-xl"
                  />
                  <div>
                    <h6 className="text-2xl font-medium ">{play.name}</h6>
                    <p className="text-balance ">{play.battingStyle}</p>
                  </div>
                </div>

                <button
                  className="btn text-red-500 "
                  onClick={() => handleDeleteSelectedPlayer(play)}
                >
                  <MdDelete />
                </button>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
};

export default SelectedPlayers;
