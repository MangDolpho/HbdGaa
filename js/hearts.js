function spawnHeart(box) {
    const boxW = box.clientWidth;
    const boxH = box.clientHeight;

    // Random position inside the box (avoid edges)
    const x = 20 + Math.random() * (boxW - 40);
    const y = 20 + Math.random() * (boxH - 40);

    // Create heart element
    const heart = document.createElement('div');
    heart.className = 'heart-particle';
    heart.textContent = '❤️';
    heart.style.left = x + 'px';
    heart.style.top = y + 'px';
    box.appendChild(heart);

    // Create particle dots (sparkle burst)
    const colors = ['#8B5CF6', '#87CEEB', '#e91e63', '#ff6b9d', '#a78bfa'];
    for (let i = 0; i < 6; i++) {
        const dot = document.createElement('div');
        dot.className = 'particle-dot';
        const angle = (Math.PI * 2 * i) / 6 + Math.random() * 0.5;
        const dist = 30 + Math.random() * 40;
        dot.style.left = x + 'px';
        dot.style.top = y + 'px';
        dot.style.setProperty('--dx', Math.cos(angle) * dist + 'px');
        dot.style.setProperty('--dy', Math.sin(angle) * dist + 'px');
        dot.style.background = colors[Math.floor(Math.random() * colors.length)];
        box.appendChild(dot);
    }

    // Remove elements after animation
    setTimeout(() => {
        heart.remove();
        document.querySelectorAll('.particle-dot').forEach(d => d.remove());
    }, 900);
}

// Spawn hearts randomly in each image box + onclick
document.addEventListener('DOMContentLoaded', function() {
    const boxes = document.querySelectorAll('.image-box');
    boxes.forEach(box => {
        // Spawn immediately
        spawnHeart(box);

        // Respawn at random intervals (1 to 3 seconds)
        setInterval(() => {
            spawnHeart(box);
        }, 1000 + Math.random() * 2000);

        // Spawn on click
        box.addEventListener('click', function(e) {
            // Spawn heart at the click position relative to the box
            const rect = box.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // Create heart element
            const heart = document.createElement('div');
            heart.className = 'heart-particle';
            heart.textContent = '❤️';
            heart.style.left = x + 'px';
            heart.style.top = y + 'px';
            box.appendChild(heart);

            // Create particle dots (sparkle burst)
            const colors = ['#8B5CF6', '#87CEEB', '#e91e63', '#ff6b9d', '#a78bfa'];
            for (let i = 0; i < 6; i++) {
                const dot = document.createElement('div');
                dot.className = 'particle-dot';
                const angle = (Math.PI * 2 * i) / 6 + Math.random() * 0.5;
                const dist = 30 + Math.random() * 40;
                dot.style.left = x + 'px';
                dot.style.top = y + 'px';
                dot.style.setProperty('--dx', Math.cos(angle) * dist + 'px');
                dot.style.setProperty('--dy', Math.sin(angle) * dist + 'px');
                dot.style.background = colors[Math.floor(Math.random() * colors.length)];
                box.appendChild(dot);
            }

            // Remove elements after animation
            setTimeout(() => {
                heart.remove();
                document.querySelectorAll('.particle-dot').forEach(d => d.remove());
            }, 900);
        });
    });
});
