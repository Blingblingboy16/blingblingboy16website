// Generate random stars
function createStars() {
    const starsContainer = document.getElementById('starsContainer');
    const numberOfStars = 200;

    for (let i = 0; i < numberOfStars; i++) {
        const star = document.createElement('div');
        star.className = 'star';

        // Random position
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';

        // Random animation delay and duration
        star.style.animationDelay = Math.random() * 3 + 's';
        star.style.animationDuration = (Math.random() * 2 + 2) + 's';

        // Alternate between red and grey stars
        if (Math.random() > 0.5) {
            star.classList.add('grey-star');
        }

        starsContainer.appendChild(star);
    }
}

// Generate spirals
function createSpirals() {
    const spiralsContainer = document.getElementById('spiralsContainer');
    const numberOfSpirals = 12;

    for (let i = 0; i < numberOfSpirals; i++) {
        const spiral = document.createElement('div');
        spiral.className = 'spiral';
        
        // Random position
        spiral.style.left = Math.random() * 90 + '%';
        spiral.style.top = Math.random() * 90 + '%';
        
        // Random size
        const size = Math.random() * 100 + 80;
        spiral.style.width = size + 'px';
        spiral.style.height = size + 'px';
        
        // Random animation duration and direction
        const duration = Math.random() * 20 + 15;
        spiral.style.animationDuration = duration + 's';
        
        // Some spirals spin counterclockwise
        if (Math.random() > 0.5) {
            spiral.style.animationDirection = 'reverse';
        }
        
        // Random opacity - increased visibility
        spiral.style.opacity = Math.random() * 0.4 + 0.4;
        
        spiralsContainer.appendChild(spiral);
    }
}

// Initialize on page load
window.addEventListener('load', () => {
    createStars();
    createSpirals();
    playBackgroundMusic();
});

// Function to handle background music
function playBackgroundMusic() {
    // YouTube autoplay may be blocked by browser policies
    // The iframe is set to autoplay, but browsers often require user interaction
    // A play button will appear if needed

    // Check if music is playing after a short delay
    setTimeout(() => {
        // Since we can't easily detect if YouTube iframe is playing,
        // we'll create a play button as a fallback
        createPlayButton();
    }, 2000);
}

// Create a play button for manual music control
function createPlayButton() {
    // Remove existing button if it exists
    const existingButton = document.getElementById('musicPlayButton');
    if (existingButton) return;

    const playButton = document.createElement('button');
    playButton.id = 'musicPlayButton';
    playButton.innerHTML = '🎵 Play "Lonely Day"';
    playButton.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        padding: 10px 20px;
        background: rgba(139, 0, 0, 0.8);
        color: #DC143C;
        border: 2px solid #8B0000;
        border-radius: 5px;
        cursor: pointer;
        font-family: 'Special Elite', cursive;
        font-size: 16px;
        z-index: 1000;
        box-shadow: 0 0 10px rgba(139, 0, 0, 0.5);
        transition: all 0.3s ease;
    `;

    playButton.addEventListener('click', () => {
        const iframe = document.getElementById('musicPlayer');
        // Reload iframe with autoplay to start playing
        iframe.src = iframe.src.replace('autoplay=1', 'autoplay=1&t=0');
        playButton.innerHTML = '🎵 Playing...';
        playButton.style.opacity = '0.7';
        setTimeout(() => playButton.style.display = 'none', 3000);
    });

    playButton.addEventListener('mouseenter', () => {
        playButton.style.transform = 'scale(1.05)';
    });

    playButton.addEventListener('mouseleave', () => {
        playButton.style.transform = 'scale(1)';
    });

    document.body.appendChild(playButton);
}

// Add parallax effect to spirals on mouse move
document.addEventListener('mousemove', (e) => {
    const spirals = document.querySelectorAll('.spiral');
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;
    
    spirals.forEach((spiral, index) => {
        const speed = (index + 1) * 10;
        const xOffset = (x - 0.5) * speed;
        const yOffset = (y - 0.5) * speed;
        
        spiral.style.transform = `translate(${xOffset}px, ${yOffset}px) rotate(${spiral.style.animationDirection === 'reverse' ? '-' : ''}${Date.now() / 100}deg)`;
    });
});
