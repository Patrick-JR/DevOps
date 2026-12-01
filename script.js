//can you make that when I click the button, it will change the background color of the page to a random color?Sure! You can achieve that by adding an event listener to the button and changing the background color of the page to a random color when the button is clicked. Here's an example of how you can do it:```javascript
// Get the button element
const button = document.getElementById('changeColorButton');

// Function to generate a random color
function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}