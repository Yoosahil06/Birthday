// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Get elements
    const loadingScreen = document.getElementById('premium-loading-screen');
    const premiumOverlay = document.getElementById('premium-animation-overlay');
    const introSection = document.getElementById('intro-section');
    const memorySection = document.getElementById('memory-section');
    const giftSection = document.getElementById('gift-section');
    const blessingSection = document.getElementById('blessing-section');
    const yesBtn = document.getElementById('yes-btn');
    const noBtn = document.getElementById('no-btn');
    const responseMessage = document.getElementById('response-message');
    const musicBtn = document.getElementById('music-btn');
    
    // Variables for tracking
    let currentSection = 'intro';
    let noBtnClickCount = 0;
    let isTransitioning = false;
    let animationComplete = false;
    let musicPlaying = false;
    
    // Premium Loading Screen Control
    function initializeLoadingScreen() {
        // Hide all main content initially
        introSection.style.opacity = '0';
        introSection.style.visibility = 'hidden';
        premiumOverlay.style.display = 'none';
        
        // Start loading sequence
        setTimeout(() => {
            loadingScreen.classList.add('fade-out');
            
            setTimeout(() => {
                loadingScreen.style.display = 'none';
                initializePremiumAnimation();
            }, 1000);
        }, 3500); // Show loading for 3.5 seconds
    }
    
    // Premium Animation Control
    function initializePremiumAnimation() {
        // Show premium overlay
        premiumOverlay.style.display = 'flex';
        
        // Start the premium animation sequence
        setTimeout(() => {
            // After 5 seconds, start fading out the premium animation
            premiumOverlay.classList.add('fade-out');
            
            setTimeout(() => {
                // Hide premium overlay and show main content
                premiumOverlay.style.display = 'none';
                introSection.style.visibility = 'visible';
                introSection.style.opacity = '1';
                animationComplete = true;
                
                // Add entrance effect to main content
                introSection.style.transform = 'translateY(30px)';
                introSection.style.transition = 'all 1s ease-out';
                
                setTimeout(() => {
                    introSection.style.transform = 'translateY(0)';
                }, 100);
                
            }, 1500); // Wait for fade-out transition
        }, 5000); // Show premium animation for 5 seconds
    }
    
    // Initialize loading screen on page load
    initializeLoadingScreen();
    
    // Add click event to intro section for transition
    introSection.addEventListener('click', function() {
        if (currentSection === 'intro' && !isTransitioning && animationComplete) {
            transitionToMemorySection();
        }
    });
    
    // Add click event to memory section for transition
    memorySection.addEventListener('click', function() {
        if (currentSection === 'memory' && !isTransitioning) {
            transitionToGiftSection();
        }
    });
    
    // Add keyboard event for spacebar or enter to continue
    document.addEventListener('keydown', function(e) {
        if ((e.code === 'Space' || e.code === 'Enter') && !isTransitioning && animationComplete) {
            e.preventDefault();
            if (currentSection === 'intro') {
                transitionToMemorySection();
            } else if (currentSection === 'memory') {
                transitionToGiftSection();
            }
        }
    });
    
    // Transition to Memory Section
    function transitionToMemorySection() {
        isTransitioning = true;
        
        // Fade out intro section
        introSection.style.opacity = '0';
        introSection.style.transform = 'translateY(-50px)';
        
        setTimeout(() => {
            introSection.classList.remove('active');
            introSection.classList.add('hidden');
            
            // Show memory section
            memorySection.classList.remove('hidden');
            setTimeout(() => {
                memorySection.classList.add('active');
                currentSection = 'memory';
                isTransitioning = false;
                
                // Add entrance animations to memory section elements
                animateMemorySectionEntrance();
            }, 100);
        }, 1000);
    }
    
    // Transition to Gift Section
    function transitionToGiftSection() {
        isTransitioning = true;
        
        // Fade out current section
        const currentSectionElement = currentSection === 'intro' ? introSection : memorySection;
        currentSectionElement.style.opacity = '0';
        currentSectionElement.style.transform = 'translateY(-50px)';
        
        setTimeout(() => {
            currentSectionElement.classList.remove('active');
            currentSectionElement.classList.add('hidden');
            
            // Show gift section
            giftSection.classList.remove('hidden');
            setTimeout(() => {
                giftSection.classList.add('active');
                currentSection = 'gift';
                isTransitioning = false;
                
                // Add entrance animations to gift section elements
                animateGiftSectionEntrance();
            }, 100);
        }, 1000);
    }
    
    // Transition to Blessing Section
    function transitionToBlessingSection() {
        isTransitioning = true;
        
        // Fade out gift section
        giftSection.style.opacity = '0';
        giftSection.style.transform = 'translateY(-50px)';
        
        setTimeout(() => {
            giftSection.classList.remove('active');
            giftSection.classList.add('hidden');
            
            // Show blessing section
            blessingSection.classList.remove('hidden');
            setTimeout(() => {
                blessingSection.classList.add('active');
                currentSection = 'blessing';
                isTransitioning = false;
                
                // Add entrance animations to blessing section elements
                animateBlessingSectionEntrance();
            }, 100);
        }, 1000);
    }
    
    // Animate memory section entrance
    function animateMemorySectionEntrance() {
        const memoryElements = memorySection.querySelectorAll('.section-header, .memory-content, .continue-hint-container');
        
        memoryElements.forEach((element, index) => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
            
            setTimeout(() => {
                element.style.transition = 'all 0.8s ease-out';
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }, index * 200);
        });
        
        // Animate wish items individually
        const wishItems = memorySection.querySelectorAll('.wish-item');
        wishItems.forEach((item, index) => {
            item.style.opacity = '0';
            item.style.transform = 'translateX(-30px)';
            
            setTimeout(() => {
                item.style.transition = 'all 0.6s ease-out';
                item.style.opacity = '1';
                item.style.transform = 'translateX(0)';
            }, 800 + (index * 150));
        });
    }
    
    // Animate gift section entrance
    function animateGiftSectionEntrance() {
        const giftElements = giftSection.querySelectorAll('.luxury-gift-box, .gift-title-premium, .gift-message, .button-container-premium');
        
        giftElements.forEach((element, index) => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
            
            setTimeout(() => {
                element.style.transition = 'all 0.8s ease-out';
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }, index * 200);
        });
    }
    
    // Animate blessing section entrance
    function animateBlessingSectionEntrance() {
        const blessingElements = blessingSection.querySelectorAll('.blessing-icon, .blessing-title, .blessing-text, .final-message');
        
        blessingElements.forEach((element, index) => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
            
            setTimeout(() => {
                element.style.transition = 'all 0.8s ease-out';
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }, index * 300);
        });
        
        // Animate blessing list items
        const blessingItems = blessingSection.querySelectorAll('.blessing-list li');
        blessingItems.forEach((item, index) => {
            item.style.opacity = '0';
            item.style.transform = 'translateX(-20px)';
            
            setTimeout(() => {
                item.style.transition = 'all 0.5s ease-out';
                item.style.opacity = '1';
                item.style.transform = 'translateX(0)';
            }, 1000 + (index * 100));
        });
    }
    
    // Yes button functionality
    yesBtn.addEventListener('click', function() {
        // Add success animation
        yesBtn.style.transform = 'scale(0.95)';
        
        setTimeout(() => {
            yesBtn.style.transform = 'scale(1)';
        }, 150);
        
        // Show success message
        showResponseMessage("Thank you! Redirecting to call... 💕✨", 'success');
        
        // Add celebration effect
        createCelebrationEffect();
        
        // Redirect to phone call after a short delay
        setTimeout(() => {
            window.location.href = 'tel:+919662820908';
        }, 2000);
        
        // Hide buttons after response
        setTimeout(() => {
            document.querySelector('.button-container-premium').style.opacity = '0.3';
            yesBtn.disabled = true;
            noBtn.disabled = true;
        }, 1000);
    });
    
    // No button functionality with enhanced playful movement
    noBtn.addEventListener('click', function(e) {
        e.preventDefault();
        noBtnClickCount++;
        
        // Move the button to a random position
        moveNoButton();
        
        // Show different messages based on click count
        const messages = [
            "Are you absolutely sure? 🥺",
            "Please reconsider... my heart hopes you will 💔",
            "I promise it's something beautiful and meaningful! 🎁",
            "Just this once? It would mean everything to me 🙏",
            "You're making this quite challenging... but I understand 😅",
            "I respect your choice, but I'll keep hoping 😊",
            "Your persistence is admirable! Maybe that's a yes in disguise? 😉",
            "Okay, I get it... but you're still wonderful 💕"
        ];
        
        const messageIndex = Math.min(noBtnClickCount - 1, messages.length - 1);
        showResponseMessage(messages[messageIndex], 'playful');
        
        // After 5 attempts, make it extra difficult
        if (noBtnClickCount >= 5) {
            noBtn.style.fontSize = '0.9rem';
            noBtn.querySelector('.btn-text').textContent = 'Still no...';
        }
        
        // After 8 attempts, show special transition
        if (noBtnClickCount >= 8) {
            setTimeout(() => {
                showResponseMessage("You know what? Your determination is beautiful. Let me share something special with you anyway... 💖", 'special');
                setTimeout(() => {
                    transitionToBlessingSection();
                }, 3000);
            }, 1000);
        }
    });
    
    // Function to move the No button with enhanced physics
    function moveNoButton() {
        const container = document.querySelector('.button-container-premium');
        const containerRect = container.getBoundingClientRect();
        const btnRect = noBtn.getBoundingClientRect();
        
        // Calculate safe movement area
        const maxX = Math.min(200, containerRect.width - btnRect.width);
        const maxY = Math.min(100, containerRect.height - btnRect.height);
        
        // Generate random position with some physics
        const randomX = (Math.random() - 0.5) * maxX;
        const randomY = (Math.random() - 0.5) * maxY;
        
        // Apply movement with enhanced bounce effect
        noBtn.classList.add('moving');
        noBtn.style.position = 'relative';
        noBtn.style.left = `${randomX}px`;
        noBtn.style.top = `${randomY}px`;
        
        // Add enhanced shake effect
        noBtn.style.animation = 'shake 0.6s ease-in-out, wiggle 0.3s ease-in-out 0.6s';
        
        setTimeout(() => {
            noBtn.style.animation = '';
        }, 900);
    }
    
    // Function to show response messages with enhanced styling
    function showResponseMessage(message, type) {
        const responseElement = document.getElementById('response-message');
        responseElement.textContent = message;
        responseElement.className = `response-message-premium show ${type}`;
        
        // Apply different styles based on type
        switch(type) {
            case 'success':
                responseElement.style.color = '#28a745';
                responseElement.style.background = 'rgba(40, 167, 69, 0.1)';
                responseElement.style.border = '2px solid rgba(40, 167, 69, 0.3)';
                break;
            case 'playful':
                responseElement.style.color = '#fd7e14';
                responseElement.style.background = 'rgba(253, 126, 20, 0.1)';
                responseElement.style.border = '2px solid rgba(253, 126, 20, 0.3)';
                break;
            case 'special':
                responseElement.style.color = '#6f42c1';
                responseElement.style.background = 'rgba(111, 66, 193, 0.1)';
                responseElement.style.border = '2px solid rgba(111, 66, 193, 0.3)';
                responseElement.style.fontSize = '1.4rem';
                break;
            default:
                responseElement.style.color = '#d63384';
                responseElement.style.background = 'rgba(214, 51, 132, 0.1)';
                responseElement.style.border = '2px solid rgba(214, 51, 132, 0.3)';
        }
        
        // Enhanced entrance animation
        responseElement.style.transform = 'translateY(20px) scale(0.9)';
        setTimeout(() => {
            responseElement.style.transform = 'translateY(0) scale(1)';
        }, 100);
    }
    
    // Create enhanced celebration effect
    function createCelebrationEffect() {
        const celebration = document.createElement('div');
        celebration.style.position = 'fixed';
        celebration.style.top = '0';
        celebration.style.left = '0';
        celebration.style.width = '100%';
        celebration.style.height = '100%';
        celebration.style.pointerEvents = 'none';
        celebration.style.zIndex = '1000';
        
        // Create multiple celebration elements with variety
        const celebrationEmojis = ['🎉', '💕', '✨', '🌟', '💖', '🎊', '💫', '🌈', '🦋', '🌸'];
        
        for (let i = 0; i < 30; i++) {
            const particle = document.createElement('div');
            particle.innerHTML = celebrationEmojis[Math.floor(Math.random() * celebrationEmojis.length)];
            particle.style.position = 'absolute';
            particle.style.fontSize = (Math.random() * 15 + 15) + 'px';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            particle.style.animation = `celebrationFloat ${3 + Math.random() * 2}s ease-out forwards`;
            particle.style.animationDelay = Math.random() * 2 + 's';
            
            celebration.appendChild(particle);
        }
        
        document.body.appendChild(celebration);
        
        // Remove celebration after animation
        setTimeout(() => {
            if (document.body.contains(celebration)) {
                document.body.removeChild(celebration);
            }
        }, 6000);
    }
    
    // Create audio element for background music
    const backgroundMusic = new Audio('bid.mp3');
    backgroundMusic.loop = true;
    backgroundMusic.volume = 0.5; // Set volume to 50%
    
    // Music control functionality
    if (musicBtn) {
        musicBtn.addEventListener('click', function() {
            if (!musicPlaying) {
                // Start playing bid.mpe
                backgroundMusic.play().then(() => {
                    musicBtn.querySelector('.music-text').textContent = 'Pause Music';
                    musicBtn.querySelector('.music-icon').textContent = '🎵';
                    musicPlaying = true;
                    
                    // Add visual feedback
                    musicBtn.style.background = 'rgba(255, 215, 0, 0.3)';
                    musicBtn.style.borderColor = 'rgba(255, 215, 0, 0.5)';
                }).catch(error => {
                    console.log('Audio playback failed:', error);
                    // Fallback - still show visual feedback even if audio fails
                    musicBtn.querySelector('.music-text').textContent = 'Music Unavailable';
                    musicBtn.style.background = 'rgba(255, 0, 0, 0.2)';
                });
            } else {
                // Pause music
                backgroundMusic.pause();
                musicBtn.querySelector('.music-text').textContent = 'Play Music';
                musicBtn.querySelector('.music-icon').textContent = '🎵';
                musicPlaying = false;
                
                // Reset visual feedback
                musicBtn.style.background = 'rgba(255, 255, 255, 0.2)';
                musicBtn.style.borderColor = 'rgba(255, 255, 255, 0.3)';
            }
        });
        
        // Handle audio events
        backgroundMusic.addEventListener('ended', function() {
            // This shouldn't trigger since loop is true, but just in case
            musicPlaying = false;
            musicBtn.querySelector('.music-text').textContent = 'Play Music';
            musicBtn.style.background = 'rgba(255, 255, 255, 0.2)';
            musicBtn.style.borderColor = 'rgba(255, 255, 255, 0.3)';
        });
        
        backgroundMusic.addEventListener('error', function(e) {
            console.log('Audio error:', e);
            musicBtn.querySelector('.music-text').textContent = 'Music Error';
            musicBtn.style.background = 'rgba(255, 0, 0, 0.2)';
        });
    }
    
    // Add dynamic background particles with enhanced variety
    function createEnhancedBackgroundParticles() {
        const particleContainer = document.querySelector('.floating-hearts');
        const particleTypes = ['💕', '💖', '💗', '💝', '✨', '🌟', '💫'];
        
        setInterval(() => {
            const particle = document.createElement('div');
            particle.innerHTML = particleTypes[Math.floor(Math.random() * particleTypes.length)];
            particle.style.position = 'absolute';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = '100%';
            particle.style.fontSize = Math.random() * 8 + 12 + 'px';
            particle.style.opacity = Math.random() * 0.6 + 0.4;
            particle.style.animation = `floatUp ${8 + Math.random() * 4}s linear forwards`;
            particle.style.pointerEvents = 'none';
            
            if (particleContainer) {
                particleContainer.appendChild(particle);
                
                // Remove particle after animation
                setTimeout(() => {
                    if (particleContainer.contains(particle)) {
                        particleContainer.removeChild(particle);
                    }
                }, 12000);
            }
        }, 2000);
    }
    
    // Add enhanced CSS animations dynamically
    const style = document.createElement('style');
    style.textContent = `
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-8px) rotate(-2deg); }
            75% { transform: translateX(8px) rotate(2deg); }
        }
        
        @keyframes wiggle {
            0%, 100% { transform: rotate(0deg); }
            25% { transform: rotate(-3deg) scale(0.95); }
            75% { transform: rotate(3deg) scale(1.05); }
        }
        
        @keyframes celebrationFloat {
            0% {
                opacity: 1;
                transform: translateY(0) rotate(0deg) scale(1);
            }
            50% {
                opacity: 1;
                transform: translateY(-150px) rotate(180deg) scale(1.2);
            }
            100% {
                opacity: 0;
                transform: translateY(-300px) rotate(360deg) scale(0.3);
            }
        }
        
        @keyframes floatUp {
            0% {
                transform: translateY(0) rotate(0deg);
                opacity: 0.7;
            }
            50% {
                opacity: 1;
            }
            100% {
                transform: translateY(-120vh) rotate(360deg);
                opacity: 0;
            }
        }
        
        @keyframes heartBeat {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.1); }
        }
    `;
    document.head.appendChild(style);
    
    // Initialize enhanced background particles
    createEnhancedBackgroundParticles();
    
    // Add smooth scrolling behavior
    document.documentElement.style.scrollBehavior = 'smooth';
    
    // Enhanced touch support for mobile devices
    let touchStartY = 0;
    let touchStartX = 0;
    
    document.addEventListener('touchstart', function(e) {
        touchStartY = e.touches[0].clientY;
        touchStartX = e.touches[0].clientX;
    });
    
    document.addEventListener('touchend', function(e) {
        const touchEndY = e.changedTouches[0].clientY;
        const touchEndX = e.changedTouches[0].clientX;
        const diffY = touchStartY - touchEndY;
        const diffX = Math.abs(touchStartX - touchEndX);
        
        // If swipe up and not horizontal swipe, transition to next section
        if (diffY > 50 && diffX < 100 && !isTransitioning && animationComplete) {
            if (currentSection === 'intro') {
                transitionToMemorySection();
            } else if (currentSection === 'memory') {
                transitionToGiftSection();
            }
        }
    });
    
    // Add window resize handler for responsive behavior
    window.addEventListener('resize', function() {
        // Reset no button position on resize
        if (noBtnClickCount > 0 && noBtn) {
            noBtn.style.left = '0px';
            noBtn.style.top = '0px';
            noBtn.style.position = 'static';
        }
    });
    
    // Add intersection observer for section animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe all sections
    [introSection, memorySection, giftSection, blessingSection].forEach(section => {
        if (section) {
            sectionObserver.observe(section);
        }
    });
    
    // Add performance optimization
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (prefersReducedMotion.matches) {
        // Reduce animations for users who prefer reduced motion
        document.documentElement.style.setProperty('--animation-duration', '0.3s');
    }
    
    // Initialize page
    console.log('Enhanced Birthday wish page loaded successfully! 💕✨');
    
    // Add a heartbeat effect to the page title
    let titleHeartbeat = 0;
    setInterval(() => {
        titleHeartbeat = (titleHeartbeat + 1) % 3;
        const hearts = ['💕', '💖', '💗'];
        document.title = `Happy Birthday Jency ${hearts[titleHeartbeat]}`;
    }, 2000);
});
