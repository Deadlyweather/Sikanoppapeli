function Open_Settings() {
    localStorage.clear();
    window.location.href = "index.html";
}

function Open_Rules() {
    const rules = document.getElementById("Rule_Book");
    rules.hidden = !rules.hidden;
}

let names = JSON.parse(localStorage.getItem("PlayerNames"));
let vuoro = 0;
let johtaja = { nimi: null, määrä: 0 };

let pisteet = [];
let heitot = 0;
let parit = 0;
let hävisikö = false;

const diceImages = {
    1: "Dice_I.png",
    2: "Dice_II.png",
    3: "Dice_III.png",
    4: "Dice_IV.png",
    5: "Dice_V.png",
    6: "Dice_VI.png"
};

function Vuoro() {
    document.getElementById("Pelaaja").innerHTML = names[vuoro];
}

function Roll_Dice() {
    heitot++;
    let roll1 = Math.floor(Math.random() * 6) + 1;
    let roll2 = 0;
    const twoDice = localStorage.getItem("DiceAmount") === "2";

    if (twoDice) {
        roll2 = Math.floor(Math.random() * 6) + 1;
    }

    document.getElementById("Dice").src = diceImages[roll1];
    if (twoDice) document.getElementById("Secondary_Dice").src = diceImages[roll2];

    let onTupla = twoDice && roll1 === roll2;
    if (onTupla) {
        parit++;
        if (roll1 === 1) {
            pisteet.push(25);
        } else {
            pisteet.push((roll1 + roll2) * 2);
        }
        document.getElementById("Combo").innerHTML = `${parit}/3`;
        if (parit >= 3) {
            pisteet = [0];
            Näytä_Pisteet(true);
            Disable_Roll();
            document.getElementById("Ilmoitus").innerHTML = "Kolme tuplaa: Pisteet nollataan ja vuoro loppuu.";
            return;
        }
    } else {
        parit = 0;
        document.getElementById("Combo").innerHTML = `0/3`;
        if (roll1 === 1 || roll2 === 1) {
            pisteet = [0];
            Näytä_Pisteet(true);
            Disable_Roll();
            document.getElementById("Ilmoitus").innerHTML = "Ykkönen: pisteet nollataan ja vuoro loppuu.";
            hävisikö = true;
            return;
        }
        if (twoDice) {
            pisteet.push(roll1 + roll2);
        } else {
            pisteet.push(roll1);
        }
    }

    Näytä_Pisteet();
}

function Näytä_Pisteet(nolla = false) {
    let teksti = "(" + pisteet.join(" + ") + ") = ";
    let summa = nolla ? 0 : pisteet.reduce((a, b) => a + b, 0);
    document.getElementById("Pisteet").innerHTML = teksti + summa;
}

function Seuraava_Vuoro() {
    let summa = pisteet.reduce((a, b) => a + b, 0);
    if (!hävisikö && summa > johtaja.määrä) {
        johtaja.nimi = names[vuoro];
        johtaja.määrä = summa;
        Näytä_Johtaja();
    }

    hävisikö = false;
    pisteet = [];
    heitot = 0;
    parit = 0;
    document.getElementById("Pisteet").innerHTML = "(0)";
    document.getElementById("Ilmoitus").innerHTML = "";
    document.getElementById("Dice").onclick = Roll_Dice;
    document.getElementById("Dice").src = "Dice.png";
    document.getElementById("Secondary_Dice").src = "Dice.png";
    document.getElementById("Combo").innerHTML = `0/3`;

    vuoro++;
    if (vuoro >= names.length) vuoro = 0;

    Vuoro();
}

function Disable_Roll() {
    document.getElementById("Dice").onclick = null;
    document.getElementById("Ilmoitus").innerHTML = "Et voi heittää enään. Paina nuolta oikeassa yläkulmassa lopettaaksesi vuorosi.";
}

function Näytä_Johtaja() {
    document.getElementById("Johtava_Pelaaja").innerHTML = `nimi: ${johtaja.nimi} pisteet: ${johtaja.määrä}`;
    document.getElementById("Lopeta").hidden = false;
}

function Lopeta_Peli() {
    Voittaja();
}

function Voittaja() {
    document.getElementById("Voittaja").innerHTML = "Voittaja: " + johtaja.nimi + " Pisteet " + johtaja.määrä;

    setTimeout(() => {
        window.location.href = "peli.html";
    }, 10000);
}

window.onload = function () {
    if (localStorage.getItem("DiceAmount") === "2") {
        document.getElementById("Secondary_Dice").hidden = false;
    } else {
        document.getElementById("Combo").hidden = true;
    }
    Vuoro();
    document.getElementById("Dice").onclick = Roll_Dice;
    document.getElementById("Combo").innerHTML = `0/3`;
};