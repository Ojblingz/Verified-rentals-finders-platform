

const screen1 = document.getElementById("screen1");
const screen2 = document.getElementById("screen2");
const screen3 = document.getElementById("screen3");
const screen4 = document.getElementById("screen4");

function showScreen(currentScreen, nextScreen) {
    currentScreen.classList.remove("active");
    nextScreen.classList.add("active");
}

screen1.classList.add("active");

// Screen 1 to Screen 2
setTimeout(() => {
    showScreen(screen1, screen2);

    // Screen 2 to Screen 3
    setTimeout(() => {
        showScreen(screen2, screen3);

        // Screen 3 to Screen 4
        setTimeout(() => {
            showScreen(screen3, screen4);
        }, 2000);

    }, 2000);

}, 1000);




// Get Screen 5
const screen5 = document.getElementById("screen5");

// Get the Get Started button
const getStartedButton = document.querySelector(".get-started-btn");

// Move from Screen 4 to Screen 5
getStartedButton.addEventListener("click", function() {
    showScreen(screen4, screen5);
});

// Get the two options
const findPlace = document.getElementById("findPlace");
const listProperty = document.getElementById("listProperty");

// Select an option
findPlace.addEventListener("click", function() {
    findPlace.classList.add("selected");
    listProperty.classList.remove("selected");
});

listProperty.addEventListener("click", function() {
    listProperty.classList.add("selected");
    findPlace.classList.remove("selected");
});


