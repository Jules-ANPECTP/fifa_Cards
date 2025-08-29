// src/PlayersList.js
import React from "react";
import players from "./players";
import Player from "./Player";

const PlayersList = () => {
  const listStyle = {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center"
  };

  return (
    <div style={listStyle}>
      {players.map((player, index) => (
        <Player key={index} {...player} />
      ))}
    </div>
  );
};

export default PlayersList;
