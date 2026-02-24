let count = 0;

const countDisplay = document.getElementById('count');
const button = document.getElementById('incrementBtn');
const resetButton = document.getElementById('resetBtn');

// Add 1 to count button
button.addEventListener("click", function() {
    count = count + 1;
    countDisplay.textContent = count;
});

// Reset count button
resetButton.addEventListener("click", function() {
    count = 0;
    countDisplay.textContent = count;
})