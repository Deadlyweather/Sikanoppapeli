let diceState = 1;

function Toggle_Dices() {
    if (diceState === 1) {
        document.getElementById("dice").src = "Dice_2.png";
        diceState = 2;
    } else {
        document.getElementById("dice").src = "Dice_1.png";
        diceState = 1;
    }
}

function Create_Players() {
    document.getElementById("Name_list").innerHTML = "";
    const Amount = document.getElementById("Players").value;
    for (let i = 1; i <= Amount; i++) {
        document.getElementById("Name_list").innerHTML += `<input type="text" class="Name" value="Pelaaja ${i}"><br>`;
    }
}

function Start_Game() {
    localStorage.setItem("DiceAmount", diceState);
    const Amount = document.getElementById("Players").value;
    localStorage.setItem("PlayerAmount", Amount);
    let Names = [];
    for (let i = 0; i < Amount; i++) {
        Names.push(document.querySelectorAll('.Name')[i].value);
    }
    localStorage.setItem("PlayerNames", JSON.stringify(Names));
    window.location.href = "peli.html";
}