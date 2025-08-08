const numberHours = document.querySelector('.number-hours');
const barSeconds = document.querySelector('.bar-seconds');

// Create hour numbers
for (let i = 1; i <= 12; i++) {
    numberHours.insertAdjacentHTML("beforeend", `<span style="--index:${i};"><p>${i}</p></span>`);
}

// Create second bars
for (let i = 1; i <= 60; i++) {
    barSeconds.insertAdjacentHTML("beforeend", `<span style="--index:${i};"><p></p></span>`);
}

const handHours = document.querySelector('.hand.hours');
const handMinutes = document.querySelector('.hand.minutes');
const handSeconds = document.querySelector('.hand.seconds');

function getCurrentTime() {
    const date = new Date();
    let hours = date.getHours() % 12;
    let minutes = date.getMinutes();
    let seconds = date.getSeconds();

    // Calculate angles
    const hourDeg = hours * 30 + minutes * 0.5;
    const minuteDeg = minutes * 6 + seconds * 0.1;
    const secondDeg = seconds * 6;

    // Rotate hands
    handHours.style.transform = `rotate(${hourDeg}deg)`;
    handMinutes.style.transform = `rotate(${minuteDeg}deg)`;
    handSeconds.style.transform = `rotate(${secondDeg}deg)`;
}

// Set clock on load
getCurrentTime();
// Update clock every second
setInterval(getCurrentTime, 1000);
