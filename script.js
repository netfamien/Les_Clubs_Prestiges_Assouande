document.addEventListener('DOMContentLoaded', () => {
    const sliderContainer = document.getElementById('fullscreen-slider-container');
    const sliderTrack = document.getElementById('slider-track');
    const slides = sliderTrack.querySelectorAll('.slider-image');
    const prevBtn = document.getElementById('prev-slide-btn');
    const nextBtn = document.getElementById('next-slide-btn');
    const dotsContainer = document.getElementById('slider-dots');
    const playPauseBtn = document.getElementById('play-pause-btn');
    const fullscreenBtn = document.getElementById('fullscreen-btn');
    const closeFullscreenBtn = document.getElementById('close-fullscreen-btn');
    const totalSlides = slides.length;
    let currentSlideIndex = 0;
    let isPlaying = true;

    // 1. Logique du Carrousel
    function updateSlider(index) {
        // S'assurer que l'index reste dans les limites
        if (index < 0) {
            index = totalSlides - 1;
        } else if (index >= totalSlides) {
            index = 0;
        }
        currentSlideIndex = index;

        // Calculer la translation CSS
        const offset = -currentSlideIndex * 100;
        sliderTrack.style.transform = `translateX(${offset}%)`;

        // Mettre à jour les indicateurs (dots)
        dotsContainer.querySelectorAll('.slider-dot').forEach((dot, i) => {
            dot.classList.toggle('active', i === currentSlideIndex);
        });
    }

    // Navigation Précédente/Suivante
    prevBtn.addEventListener('click', () => {
        updateSlider(currentSlideIndex - 1);
        pauseAutoplay();
    });

    nextBtn.addEventListener('click', () => {
        updateSlider(currentSlideIndex + 1);
        pauseAutoplay();
    });

    // Navigation par Dots
    dotsContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('slider-dot')) {
            const slideTo = parseInt(e.target.getAttribute('data-slide-to'));
            updateSlider(slideTo);
            pauseAutoplay();
        }
    });

    // 2. Logique Autoplay (Lecture/Pause)
    function playAutoplay() {
        if (!isPlaying) {
            sliderTrack.classList.add('is-playing');
            playPauseBtn.classList.remove('is-paused');
            playPauseBtn.setAttribute('aria-label', 'Mettre en pause le diaporama');
            isPlaying = true;
        }
    }

    function pauseAutoplay() {
        if (isPlaying) {
            sliderTrack.classList.remove('is-playing');
            playPauseBtn.classList.add('is-paused');
            playPauseBtn.setAttribute('aria-label', 'Reprendre le diaporama');
            isPlaying = false;
        }
    }

    playPauseBtn.addEventListener('click', () => {
        if (isPlaying) {
            pauseAutoplay();
        } else {
            playAutoplay();
        }
    });

    // 3. Logique Plein Écran
    fullscreenBtn.addEventListener('click', () => {
        // Demander le mode plein écran sur le conteneur du slider
        if (sliderContainer.requestFullscreen) {
            sliderContainer.requestFullscreen();
        } else if (sliderContainer.webkitRequestFullscreen) { /* Safari */
            sliderContainer.webkitRequestFullscreen();
        } else if (sliderContainer.msRequestFullscreen) { /* IE11 */
            sliderContainer.msRequestFullscreen();
        }
    });
    
    closeFullscreenBtn.addEventListener('click', () => {
        // Quitter le mode plein écran
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.webkitExitFullscreen) { /* Safari */
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) { /* IE11 */
            document.msExitFullscreen();
        }
    });

    // Gérer le changement d'état (Plein écran activé/désactivé)
    document.addEventListener('fullscreenchange', () => {
        const isFullscreen = document.fullscreenElement === sliderContainer;
        sliderContainer.classList.toggle('is-fullscreen', isFullscreen);
        
        // Cacher les flèches en mode plein écran pour une meilleure immersion si nécessaire
        prevBtn.style.display = isFullscreen ? 'none' : 'flex';
        nextBtn.style.display = isFullscreen ? 'none' : 'flex';
    });
});

