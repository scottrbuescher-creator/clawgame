// Simple claw machine game with open/close mechanic

document.addEventListener('DOMContentLoaded', function() {
    const claw = document.getElementById('claw');
    const clawButton = document.getElementById('clawButton');
    const statusText = document.getElementById('status');
    
    let isOpen = false;
    
    clawButton.addEventListener('click', function() {
        // Toggle claw state
        isOpen = !isOpen;
        
        // Update UI based on state
        if (isOpen) {
            claw.classList.add('open');
            statusText.textContent = 'Claw is OPEN!';
            clawButton.textContent = 'Close Claw';
        } else {
            claw.classList.remove('open');
            statusText.textContent = 'Claw is CLOSED!';
            clawButton.textContent = 'Open Claw';
        }
        
        // Add visual feedback
        clawButton.classList.add('active');
        setTimeout(() => {
            clawButton.classList.remove('active');
        }, 300);
    });
    
    // Optional: Add keyboard support
    document.addEventListener('keydown', function(e) {
        if (e.key === ' ') { // Space bar
            e.preventDefault();
            clawButton.click();
        }
    });
});