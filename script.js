/* --- GLOBAL CONFIG --- */
const VALID_PASSWORD = "december"; // Change this to your actual password (lowercase)
const REDIRECT_DELAY = 1000;

// Initialize visuals on load
document.addEventListener('DOMContentLoaded', () => {
    createHearts();
    checkPageLogic();
});

/* --- FLOATING HEARTS BG --- */
function createHearts() {
    const container = document.querySelector('.heart-bg');
    if (!container) return;
    
    // Create 15 hearts
    for (let i = 0; i < 15; i++) {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDuration = Math.random() * 2 + 3 + "s";
        container.appendChild(heart);
    }
}

/* --- PAGE SPECIFIC LOGIC --- */
function checkPageLogic() {
    const path = window.location.pathname;

    // PASSWORD PAGE
    if (path.includes('password.html')) {
        const btn = document.getElementById('loginBtn');
        btn.addEventListener('click', () => {
            const input = document.getElementById('passInput').value.toLowerCase().trim();
            const msg = document.getElementById('errorMsg');
            
            if (input === VALID_PASSWORD) {
                localStorage.setItem('isAuthenticated', 'true');
                window.location.href = 'dashboard.html';
            } else {
                msg.textContent = "Hmm… are you sure you’re my bunny? 😜";
                msg.style.color = "red";
            }
        });
    }

    // DASHBOARD
    if (path.includes('dashboard.html')) {
        // Auth Check
        if (!localStorage.getItem('isAuthenticated')) {
            window.location.href = 'password.html';
            return;
        }

        updateDashboardProgress();
    }

    // CONTENT PAGES (Tracking)
    if (path.includes('memory.html')) markVisited('memories');
    if (path.includes('songs.html')) markVisited('songs');
    if (path.includes('reasons.html')) markVisited('reasons');
    if (path.includes('funny.html')) markVisited('funny');
    if (path.includes('timeline.html')) markVisited('timeline');

    // MEMORY SLIDER
    if (path.includes('memory.html')) {
        let slideIndex = 0;
        showSlides();
        function showSlides() {
            let slides = document.getElementsByClassName("slide");
            for (let i = 0; i < slides.length; i++) {
                slides[i].style.display = "none";  
            }
            slideIndex++;
            if (slideIndex > slides.length) {slideIndex = 1}    
            slides[slideIndex-1].style.display = "block";  
            setTimeout(showSlides, 3000); 
        }
    }

    // REASONS CARD FLIP
    if (path.includes('reasons.html')) {
        const cards = document.querySelectorAll('.flip-card');
        cards.forEach(card => {
            card.addEventListener('click', () => {
                card.classList.toggle('flipped');
            });
        });
    }

    // TIMELINE SCROLL
    if (path.includes('timeline.html')) {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if(entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        });
        document.querySelectorAll('.timeline-item').forEach(item => observer.observe(item));
    }

    // FINAL PAGE
    if (path.includes('final.html')) {
        const text = " My Dear Bunny, If I could pause the universe for just a moment, I would choose right now—just to look at you and let the reality of 'us' sink in. In a world that is so often loud and chaotic, you are my quiet certainty. You are the stillness in the storm and the brightest light in my darkest rooms.​I don’t think I ever truly understood what it meant to feel complete until our paths aligned. It feels as if every step I took before meeting you was just a journey to find my way to your heart. You aren’t just my Valentine; you are the keeper of my dreams, the soul that speaks the same language as mine, and the only person I want to wake up to for the rest of my life. Loving you isn’t something I do; it is who I am. It is as natural as breathing and as necessary as a heartbeat. Thank you for choosing me, for loving me, and for giving me a forever that looks more beautiful than I ever dared to imagine. I love you, endlessly and deeply.No matter what happens in life… I choose you. Every single day. You are my best friend, my love, and my home. Happy Valentine's Day. ❤️";
        const container = document.getElementById('typewriter-text');
        let i = 0;
        
        document.getElementById('start-btn').addEventListener('click', function() {
            this.style.display = 'none';
            document.getElementById('final-content').style.display = 'block';
            
            // Play Music (Mock function - requires actual file)
            // const audio = new Audio('your-song.mp3');
            // audio.play();

            function typeWriter() {
                if (i < text.length) {
                    container.innerHTML += text.charAt(i);
                    i++;
                    setTimeout(typeWriter, 50);
                }
            }
            typeWriter();
            
            // Confetti
            startConfetti();
        });
    }
}

/* --- HELPERS --- */
function markVisited(pageKey) {
    localStorage.setItem('visited_' + pageKey, 'true');
}

function updateDashboardProgress() {
    const pages = ['memories', 'songs', 'reasons', 'funny', 'timeline'];
    let allVisited = true;

    pages.forEach(page => {
        if (!localStorage.getItem('visited_' + page)) {
            allVisited = false;
        }
    });

    if (allVisited) {
        const finalCard = document.getElementById('final-card');
        finalCard.classList.remove('locked');
        finalCard.onclick = () => window.location.href = 'final.html';
        finalCard.querySelector('h3').textContent = "Open Your Final Surprise ❤️";
    }
}

// Simple Confetti
function startConfetti() {
    const colors = ['#ff4d6d', '#ffb6c1', '#fff'];
    for(let i=0; i<100; i++) {
        const conf = document.createElement('div');
        conf.style.position = 'fixed';
        conf.style.top = '-10px';
        conf.style.left = Math.random() * 100 + '%';
        conf.style.width = '10px';
        conf.style.height = '10px';
        conf.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        conf.style.animation = `float ${Math.random() * 3 + 2}s linear infinite`;
        document.body.appendChild(conf);
    }
}