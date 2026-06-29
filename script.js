const olympicsDate = new Date("2028-07-14T00:00:00");

const days = document.querySelector("#days");
const hrs = document.querySelector("#hours");
const min = document.querySelector("#min");
const sec = document.querySelector("#sec");

function updateCountdown() {
    const now = new Date();
    const millisecondsLeft = olympicsDate - now;

    const daysLeft = Math.floor(millisecondsLeft / (1000 * 60 * 60 * 24));

    const hrsLeft = Math.floor(
        (millisecondsLeft % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minLeft = Math.floor(
        (millisecondsLeft % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const secLeft = Math.floor(
        (millisecondsLeft % (1000 * 60)) /
        1000
    );

    days.textContent = daysLeft;
    hrs.textContent = hrsLeft;
    min.textContent = minLeft;
    sec.textContent = secLeft;
}

updateCountdown(); // run immediately
setInterval(updateCountdown, 1000);