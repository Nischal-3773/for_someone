// script.js

// Global variables
let noButtonClickCount = 0;
let musicPlaying = false;

// Function to handle button click events
function selectOption(option) {
    // Check which option was clicked
    if (option === 'yes') {
        // Flash rainbow colors
        flashRainbowColors(function() {
            document.getElementById('question').style.display = 'none'; // Hide the question
            document.getElementById('options').style.display = 'none'; // Hide options
            displayCatHeart(); // Display the cat-heart.gif
            showLoveMessage(); // Show "I Love You Baby" message
        });
    } else if (option === 'no') {
        noButtonClickCount++;
        // Change text on the "No" button to "You sure?"
        document.getElementById('no-button').innerText = 'You sure?'; 
        // Increase font size of "Yes" button
        var yesButton = document.getElementById('yes-button');
        var currentFontSize = window.getComputedStyle(yesButton).getPropertyValue('font-size');
        var newSize = parseFloat(currentFontSize) * 1.5; // Increase font size
        yesButton.style.fontSize = newSize + 'px';
        // Move the no button
        moveNoButton();
    } else {
        // If neither "Yes" nor "No" was clicked, show an alert message
        alert('Invalid option!');
    }
}

// Function to move the "No" button to a random position
function moveNoButton() {
    const noButton = document.getElementById('no-button');
    const container = document.getElementById('container');
    
    // Get viewport dimensions
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    
    // Get button dimensions
    const buttonWidth = noButton.offsetWidth;
    const buttonHeight = noButton.offsetHeight;
    
    // Calculate random position within safe bounds
    const maxX = viewportWidth - buttonWidth - 20;
    const maxY = viewportHeight - buttonHeight - 20;
    
    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;
    
    // Make button absolutely positioned
    noButton.style.position = 'fixed';
    noButton.style.left = randomX + 'px';
    noButton.style.top = randomY + 'px';
}

// Add hover event listener to "No" button
document.addEventListener('DOMContentLoaded', function() {
    const noButton = document.getElementById('no-button');
    
    noButton.addEventListener('mouseenter', function() {
        moveNoButton();
    });
    
    // Also move on touch devices
    noButton.addEventListener('touchstart', function(e) {
        e.preventDefault();
        moveNoButton();
    });
});

// Function to flash rainbow colors and then execute a callback function
function flashRainbowColors(callback) {
    var colors = ['#ff0000', '#ff7f00', '#ffff00', '#00ff00', '#0000ff', '#4b0082', '#9400d3'];
    var i = 0;
    var interval = setInterval(function() {
        document.body.style.background = colors[i];
        i = (i + 1) % colors.length;
    }, 200); // Change color every 200 milliseconds
    setTimeout(function() {
        clearInterval(interval);
        document.body.style.background = ''; // Reset background
        if (callback) {
            callback();
        }
    }, 2000); // Flash colors for 2 seconds
}

// Function to display the cat.gif initially
function displayCat() {
    // Get the container where the image will be displayed
    var imageContainer = document.getElementById('image-container');
    // Create a new Image element for the cat
    var catImage = new Image();
    // Set the source (file path) for the cat image
    catImage.src = 'cat.gif'; // Assuming the cat image is named "cat.gif"
    // Set alternative text for the image (for accessibility)
    catImage.alt = 'Cat';
    // When the cat image is fully loaded, add it to the image container
    catImage.onload = function() {
        imageContainer.appendChild(catImage);
    };
}

// Function to display the cat-heart.gif
function displayCatHeart() {
    // Clear existing content in the image container
    document.getElementById('image-container').innerHTML = '';
    // Get the container where the image will be displayed
    var imageContainer = document.getElementById('image-container');
    // Create a new Image element for the cat-heart
    var catHeartImage = new Image();
    // Set the source (file path) for the cat-heart image
    catHeartImage.src = 'cat-heart.gif'; // Assuming the cat-heart image is named "cat-heart.gif"
    // Set alternative text for the image (for accessibility)
    catHeartImage.alt = 'Cat Heart';
    // When the cat-heart image is fully loaded, add it to the image container
    catHeartImage.onload = function() {
        imageContainer.appendChild(catHeartImage);
    };
}

// Function to show "I Love You Baby" message with animations
function showLoveMessage() {
    const loveMessage = document.getElementById('love-message');
    loveMessage.style.display = 'block';
    
    // Generate floating hearts around the text
    generateFloatingHearts();
    
    // Add sparkles continuously
    setInterval(generateSparkles, 500);
}

// Function to generate floating hearts
function generateFloatingHearts() {
    const heartsContainer = document.getElementById('floating-hearts');
    
    setInterval(function() {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.innerText = '❤️';
        
        // Random horizontal position
        const randomX = Math.random() * 400 - 200; // -200px to 200px
        heart.style.left = `calc(50% + ${randomX}px)`;
        heart.style.bottom = '0';
        
        heartsContainer.appendChild(heart);
        
        // Remove heart after animation completes
        setTimeout(function() {
            heart.remove();
        }, 3000);
    }, 300);
}

// Function to generate sparkle effects
function generateSparkles() {
    const particlesContainer = document.getElementById('particles-container');
    
    for (let i = 0; i < 3; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        
        // Random position around the love message
        const randomX = Math.random() * window.innerWidth;
        const randomY = Math.random() * window.innerHeight;
        
        sparkle.style.left = randomX + 'px';
        sparkle.style.top = randomY + 'px';
        
        particlesContainer.appendChild(sparkle);
        
        // Remove sparkle after animation
        setTimeout(function() {
            sparkle.remove();
        }, 2000);
    }
}

// Function to create falling flower petals
function createFallingPetals() {
    const petalsContainer = document.getElementById('petals-container');
    const petalTypes = ['🌸', '🌺', '🌹', '💖', '💕', '🌼'];
    
    // Create initial petals
    for (let i = 0; i < 15; i++) {
        createPetal();
    }
    
    // Continue creating petals
    setInterval(createPetal, 2000);
    
    function createPetal() {
        const petal = document.createElement('div');
        petal.className = 'petal';
        petal.innerText = petalTypes[Math.floor(Math.random() * petalTypes.length)];
        
        // Random horizontal position
        petal.style.left = Math.random() * 100 + '%';
        
        // Random animation duration (slower fall)
        const duration = 10 + Math.random() * 10; // 10-20 seconds
        petal.style.animationDuration = duration + 's';
        
        // Random delay
        petal.style.animationDelay = Math.random() * 5 + 's';
        
        petalsContainer.appendChild(petal);
        
        // Remove petal after animation completes
        setTimeout(function() {
            petal.remove();
        }, (duration + 5) * 1000);
    }
}

// Function to create particle effects
function createParticleEffects() {
    const particlesContainer = document.getElementById('particles-container');
    const particleTypes = ['💕', '💗', '💓', '✨', '⭐'];
    
    for (let i = 0; i < 10; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.innerText = particleTypes[Math.floor(Math.random() * particleTypes.length)];
        
        // Random position
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        
        // Random animation delay
        particle.style.animationDelay = Math.random() * 4 + 's';
        
        particlesContainer.appendChild(particle);
    }
}

// Function to toggle music
function toggleMusic() {
    const music = document.getElementById('background-music');
    const musicButton = document.getElementById('music-toggle');
    
    if (musicPlaying) {
        music.pause();
        musicButton.classList.remove('playing');
        musicButton.innerText = '🎵';
        musicPlaying = false;
    } else {
        // Note: Music will only play if a source is added
        music.play().catch(function(error) {
            console.log('No music source available');
        });
        musicButton.classList.add('playing');
        musicButton.innerText = '🎶';
        musicPlaying = true;
    }
}

// Initialize on page load
window.addEventListener('DOMContentLoaded', function() {
    displayCat(); // Display the cat.gif initially
    createFallingPetals(); // Start falling petals animation
    createParticleEffects(); // Create particle effects
});
