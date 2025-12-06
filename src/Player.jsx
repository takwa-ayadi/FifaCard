// src/Player.jsx
import React from "react";

const Player = ({ name, team, nationality, number, age, image }) => {
  return (
    <div className="bg-white shadow-lg rounded-lg p-4 m-4 w-72">
      <img
        src={image}
        alt={name}
        className="w-full h-48 object-cover rounded-md"
      />
      <h2 className="text-xl font-bold mt-2">{name}</h2>
      <p className="text-gray-600">Équipe : {team}</p>
      <p className="text-gray-600">Nationalité : {nationality}</p>
      <p className="text-gray-600">Numéro : {number}</p>
      <p className="text-gray-600">Âge : {age}</p>
    </div>
  );
};

// Props par défaut
Player.defaultProps = {
  name: "Unknown Player",
  team: "Unknown Team",
  nationality: "Unknown",
  number: 0,
  age: "N/A",
  image: "https://via.placeholder.com/150"
};

export default Player;
