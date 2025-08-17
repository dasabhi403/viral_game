// Cuddle Critters' Playdate - game.js

// This event listener ensures that the game script runs only after the entire
// HTML document has been loaded and parsed.
window.onload = function() {
    // Get the canvas element from the DOM
    const canvas = document.getElementById('gameCanvas');
    const ctx = canvas.getContext('2d');

    // Set the canvas dimensions to fill the entire window
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        // Center the Cuddle Critter
        cuddleCritter.x = canvas.width / 2;
        cuddleCritter.y = canvas.height / 2;

        // Position the thought bubble next to the critter
        thoughtBubble.x = cuddleCritter.x + cuddleCritter.radius + 40;
        thoughtBubble.y = cuddleCritter.y - cuddleCritter.radius;

        // Position the hiding spot on the left side of the screen
        hidingSpot.x = canvas.width / 4;
        hidingSpot.y = canvas.height / 2 - hidingSpot.height / 2;
    }

    // Call resizeCanvas initially and whenever the window is resized
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    // --- Game State Management ---
    // The 'gameState' variable will determine which part of the game is active.
    // e.g., 'startScreen', 'playroom', 'peekaboo_game'
    let gameState = 'startScreen';
    let critterIsHidden = false;

    // --- Game Objects ---
    const cuddleCritter = {
        x: 0, // Will be set in resizeCanvas
        y: 0, // Will be set in resizeCanvas
        radius: 50,
        color: '#ffb3ba', // A soft pink color
        eyeColor: '#5e4338', // A friendly dark brown
        cheekColor: '#ff8a95' // A slightly darker pink for cheeks
    };

    const thoughtBubble = {
        x: 0,
        y: 0,
        radius: 25,
        color: 'white',
        iconColor: '#888'
    };

    const hidingSpot = {
        x: 0,
        y: 0,
        width: 200,
        height: 300,
        color: '#8B4513' // A simple brown color for a wooden block
    };


    // Function to draw the Cuddle Critter
    function drawCritter() {
        // Body
        ctx.fillStyle = cuddleCritter.color;
        ctx.beginPath();
        ctx.arc(cuddleCritter.x, cuddleCritter.y, cuddleCritter.radius, 0, Math.PI * 2);
        ctx.fill();

        // Eyes
        const eyeXOffset = cuddleCritter.radius * 0.3;
        const eyeYOffset = cuddleCritter.radius * 0.2;
        const eyeRadius = cuddleCritter.radius * 0.1;
        ctx.fillStyle = cuddleCritter.eyeColor;
        ctx.beginPath();
        ctx.arc(cuddleCritter.x - eyeXOffset, cuddleCritter.y - eyeYOffset, eyeRadius, 0, Math.PI * 2); // Left eye
        ctx.arc(cuddleCritter.x + eyeXOffset, cuddleCritter.y - eyeYOffset, eyeRadius, 0, Math.PI * 2); // Right eye
        ctx.fill();

        // Cheeks
        const cheekXOffset = cuddleCritter.radius * 0.5;
        const cheekYOffset = cuddleCritter.radius * 0.1;
        const cheekRadius = cuddleCritter.radius * 0.15;
        ctx.fillStyle = cuddleCritter.cheekColor;
        ctx.beginPath();
        ctx.arc(cuddleCritter.x - cheekXOffset, cuddleCritter.y + cheekYOffset, cheekRadius, 0, Math.PI * 2); // Left cheek
        ctx.arc(cuddleCritter.x + cheekXOffset, cuddleCritter.y + cheekYOffset, cheekRadius, 0, Math.PI * 2); // Right cheek
        ctx.fill();
    }

    function drawThoughtBubble() {
        // Bubble
        ctx.fillStyle = thoughtBubble.color;
        ctx.beginPath();
        ctx.arc(thoughtBubble.x, thoughtBubble.y, thoughtBubble.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ccc';
        ctx.stroke();

        // Icon for "peek-a-boo" (a simple block)
        ctx.fillStyle = hidingSpot.color;
        ctx.fillRect(thoughtBubble.x - 10, thoughtBubble.y - 10, 20, 20);
    }

    function drawHidingSpot() {
        ctx.fillStyle = hidingSpot.color;
        ctx.fillRect(hidingSpot.x, hidingSpot.y, hidingSpot.width, hidingSpot.height);
    }


    // --- Game Assets (Placeholders) ---
    // In the future, we will load images and sounds here.

    // --- Main Game Loop ---
    function gameLoop() {
        // The game loop will be called on every frame.
        update(); // Update game logic
        draw();   // Render the game visuals

        // requestAnimationFrame tells the browser that we wish to perform an
        // animation and requests that the browser call a specified function
        // to update an animation before the next repaint.
        requestAnimationFrame(gameLoop);
    }

    // --- Update Function ---
    // This function will handle the game's logic, such as player input
    // and character movements.
    function update() {
        // Game logic will be added here based on the gameState.
        // For now, it's empty.
    }

    // --- Draw Function ---
    // This function will handle all the rendering on the canvas.
    function draw() {
        // Clear the entire canvas on each frame
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw the background (a soft blue, as defined in our CSS)
        // We can also draw it here if we want more complex backgrounds.
        ctx.fillStyle = '#a0e0ff'; // Same as CSS for consistency
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // --- Drawing based on Game State ---
        if (gameState === 'startScreen') {
            // Draw a simple "Tap to Start" message
            ctx.fillStyle = 'white';
            ctx.font = '30px Arial';
            ctx.textAlign = 'center';
            ctx.fillText('Cuddle Critters\' Playdate', canvas.width / 2, canvas.height / 2 - 40);
            ctx.font = '20px Arial';
            ctx.fillText('Tap anywhere to start', canvas.width / 2, canvas.height / 2);
        } else if (gameState === 'playroom') {
            // Draw our main character and the thought bubble
            drawCritter();
            drawThoughtBubble();
        } else if (gameState === 'peekaboo_game') {
            drawHidingSpot();

            if (critterIsHidden) {
                // Prompt to find the critter
                ctx.fillStyle = 'white';
                ctx.font = '24px Arial';
                ctx.textAlign = 'center';
                ctx.fillText('Where is the critter?', canvas.width / 2, 50);
            } else {
                // Reveal the critter
                cuddleCritter.x = hidingSpot.x + hidingSpot.width / 2;
                cuddleCritter.y = hidingSpot.y + cuddleCritter.radius;
                drawCritter();

                // Success message
                ctx.fillStyle = '#4CAF50'; // A happy green color
                ctx.font = '30px Arial';
                ctx.textAlign = 'center';
                ctx.fillText('You found me!', canvas.width / 2, 50);
            }
        }
    }

    // --- Input Handling ---
    // Helper function to get correct click/touch coordinates on the canvas
    function getInteractionCoords(event) {
        const rect = canvas.getBoundingClientRect();
        const x = (event.clientX || event.touches[0].clientX) - rect.left;
        const y = (event.clientY || event.touches[0].clientY) - rect.top;
        return { x, y };
    }

    function handleInteraction(event) {
        const coords = getInteractionCoords(event);

        if (gameState === 'startScreen') {
            gameState = 'playroom';
            console.log('Game state changed to: playroom');
        } else if (gameState === 'playroom') {
            // Check if the click is inside the thought bubble
            const dx = coords.x - thoughtBubble.x;
            const dy = coords.y - thoughtBubble.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < thoughtBubble.radius) {
                gameState = 'peekaboo_game';
                critterIsHidden = true; // Hide the critter when the game starts
                console.log('Game state changed to: peekaboo_game');
            }
        } else if (gameState === 'peekaboo_game') {
            // Check if the click is on the hiding spot
            if (
                critterIsHidden &&
                coords.x > hidingSpot.x &&
                coords.x < hidingSpot.x + hidingSpot.width &&
                coords.y > hidingSpot.y &&
                coords.y < hidingSpot.y + hidingSpot.height
            ) {
                critterIsHidden = false;
                console.log('Critter found!');

                // After a short delay, return to the playroom
                setTimeout(() => {
                    gameState = 'playroom';
                    // Reset the critter's position
                    cuddleCritter.x = canvas.width / 2;
                    cuddleCritter.y = canvas.height / 2;
                    console.log('Returning to playroom...');
                }, 2000); // 2-second delay
            }
        }
    }

    // Add event listeners for touch and mouse input
    // Use 'mousedown' and 'touchstart' to feel more responsive
    canvas.addEventListener('mousedown', handleInteraction);
    canvas.addEventListener('touchstart', handleInteraction);


    // --- Start the Game ---
    // The gameLoop is the entry point of our game's continuous execution.
    console.log("Starting Cuddle Critters' Playdate...");
    gameLoop();
};
