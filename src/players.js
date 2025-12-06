// src/players.js
import messiImg from "./assets/messi.jpg";
import ronaldoImg from "./assets/ronaldo.jpg";
import mbappeImg from "./assets/mbappe.jpg";
import neymarImg from "./assets/neymar.jpg";

const players = [
  {
    name: "Lionel Messi",
    team: "Inter Miami",
    nationality: "Argentine",
    number: 10,
    age: 37,
    image: messiImg,
  },
  {
    name: "Cristiano Ronaldo",
    team: "Al Nassr",
    nationality: "Portugal",
    number: 7,
    age: 40,
    image: ronaldoImg,
  },
  {
    name: "Kylian Mbappé",
    team: "PSG",
    nationality: "France",
    number: 7,
    age: 26,
    image: mbappeImg,
  },
  {
    name: "Neymar Jr",
    team: "Al Hilal",
    nationality: "Brésil",
    number: 11,
    age: 33,
    image: neymarImg,
  },
];

export default players;
