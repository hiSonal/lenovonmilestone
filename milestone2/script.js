function updateClock() {
    const now = new Date();

    // Extract hours, minutes, and seconds
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    // Determine AM or PM and convert to 12-hour format
    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12;
    hours = hours ? hours : 12; // Convert 0 to 12

    // Add leading zero for single-digit values
    hours = String(hours).padStart(2, "0");
    minutes = String(minutes).padStart(2, "0");
    seconds = String(seconds).padStart(2, "0");

    // Update the clock display in the DOM
    const clockElement = document.getElementById("clock");
    clockElement.innerText = `${hours}:${minutes}:${seconds} ${ampm}`;

    // Format and display the current date
    const options = { weekday: "long", year: "numeric", month: "long", day: "numeric" };
    const dateElement = document.getElementById("date");
    dateElement.innerText = now.toLocaleDateString("en-US", options);
}

// Call once immediately so there is no 1-second delay on load
updateClock();

// Update the clock every 1000 milliseconds (1 second)
setInterval(updateClock, 1000);