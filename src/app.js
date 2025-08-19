import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";


function generarCarta(){
  
  let palos = ["spade", "heart", "diamond", "club"];

  let simbolos = {
    spade: "♠",
    heart: "♥",
    diamond: "♦",
    club: "♣"
  }

  let valores = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];

  let palo = palos[Math.floor(Math.random() * palos.length)];
  let valor = valores[Math.floor(Math.random() * valores.length)];

  let carta = document.getElementsByClassName("card")[0];

  carta.className = `card ${palo}`;
  carta.innerHTML = `${valor}`;
  carta.setAttribute("data-type", simbolos[palo]);
}

window.onload = function() {
  generarCarta();
};

const generateBtn = document.getElementById("generate-card");

generateBtn.addEventListener("click", function() {
  generarCarta();
});
   