function updateClock() {
    const now = new Date();
    
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    // Pad single digits with leading zeros (e.g., 5 becomes 05)
    hours = hours < 10 ? '0' + hours : hours;
    minutes = minutes < 10 ? '0' + minutes : minutes;
    seconds = seconds < 10 ? '0' + seconds : seconds;

    // Combine into a readable time string
    const timeString = `${hours}:${minutes}:${seconds}`;

    // Update the DOM element
    document.getElementById('clock').textContent = timeString;
}

// Call function immediately so clock doesn't show 00:00:00 on load
updateClock();

// Update the clock every 1000 milliseconds (1 second)
setInterval(updateClock, 1000);