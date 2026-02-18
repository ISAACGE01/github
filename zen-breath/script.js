const container = document.getElementById('container');
const text = document.getElementById('text');
const gradientCircle = document.querySelector('.gradient-circle');

const totalTime = 7500; // 7.5 seconds total cycle
const breatheTime = 3000; // 3 seconds inhale
const holdTime = 1500;    // 1.5 seconds hold

// Start the animation loop
breathAnimation();

function breathAnimation() {
    // INHALE
    text.innerText = 'Breathe In';
    container.className = 'breathing-container container-grow';
    gradientCircle.style.transform = 'scale(1.1)';
    gradientCircle.style.transition = `transform ${breatheTime}ms ease-in-out`;
    
    setTimeout(() => {
        // HOLD
        text.innerText = 'Hold';
        
        setTimeout(() => {
            // EXHALE
            text.innerText = 'Breathe Out';
            container.className = 'breathing-container container-shrink';
            gradientCircle.style.transform = 'scale(1)';
            gradientCircle.style.transition = `transform ${totalTime - breatheTime - holdTime}ms ease-in-out`;
            
        }, holdTime);
        
    }, breatheTime);
}

// Loop the animation
setInterval(breathAnimation, totalTime);
