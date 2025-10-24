AOS.init();

const dataEvent = new Date("Dec 12, 2025 19:00:00");
const timeStampEvent = dataEvent.getTime();

const countHour = setInterval(function(){
    const now = new Date();
    const timeStampNow = now.getTime();

    const timeLeft = timeStampEvent - timeStampNow;

    const dayInMs = 1000 * 60 * 60 * 24;
    const hourInMs = 1000 * 60 * 60;
    const minuteInMs = 1000 * 60;
    const secondInMs = 1000;

    const daysLeft = Math.floor(timeLeft / dayInMs);
    const hoursLeft = Math.floor((timeLeft % dayInMs) / hourInMs);
    const minutesLeft = Math.floor((timeLeft % hourInMs) / minuteInMs);
    const secondsLeft = Math.floor((timeLeft % minuteInMs) / secondInMs);

    document.getElementById("contador").innerHTML = `${daysLeft}d ${hoursLeft}h ${minutesLeft}m ${secondsLeft}s`;

    if (timeLeft < 0) {
        clearInterval(countHour);
        document.getElementById("contador").innerHTML = 'Evento Expirado';
    }


}, 1000);