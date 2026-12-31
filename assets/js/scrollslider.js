let currentStep = 1;
let totalSteps = 0;
let lengthCategory = 0;
let itemsPerView = 1;
let prev = null;
let next = null;

const desktopQuery = window.matchMedia('(min-width: 768px)');

function getItemsPerView() {
    return desktopQuery.matches ? 2 : 1;
}

function createArticlesGallery(list) {
    currentStep = 1;
    lengthCategory = 0;
    itemsPerView = getItemsPerView();

    let previewContainer = document.getElementById('preview-container');
    const selectedCategory = localStorage.getItem('selectedCategory');

    list.forEach((track) => {
        if (track.category == selectedCategory) {
            lengthCategory++;
        }
    });

    // Calcola il numero di click totali (dimezzato e arrotondato per eccesso su schermi grandi)
    totalSteps = Math.ceil(lengthCategory / itemsPerView);

    // Mostra i controlli solo se c'è più di una "pagina" da scorrere
    if (totalSteps > 1) {
        previewContainer.innerHTML = `
            <div class="slider-wrapper">
                <div id="article_cards" class="slider-track"></div>
                <div id="slider_counter" class="slider-counter">${currentStep} di ${totalSteps}</div>
                <div class="slider-controls">
                    <button class="nav-btn prev" onclick="scrollSlider(-1)"><i class="bi bi-chevron-left"></i></button>
                    <button class="nav-btn next" onclick="scrollSlider(1)"><i class="bi bi-chevron-right"></i></button>
                </div>
            </div>`;

        prev = document.querySelector('.prev');
        next = document.querySelector('.next');
        prev.style.color = 'grey';

        if (currentStep === totalSteps) {
            next.style.color = 'grey';
        }
    } else if (lengthCategory === 2) {
        previewContainer.innerHTML = `
            <div class="wrapper">
                <div id="article_cards" class="slider-track"></div>
            </div>`;
    } else {
        previewContainer.innerHTML = `
            <div id="article_cards" class="slider-track" style="justify-content: center;"></div>`;
    }
}

function scrollSlider(direction) {
    const sliderCounter = document.getElementById('slider_counter');
    const track = document.getElementById('article_cards');
    const firstItem = track.querySelector('.slide-item');

    if (!firstItem) return;

    if (direction === 1 && currentStep < totalSteps) {
        if (currentStep === 1) {
            prev.style.color = '#001391';
        }
        currentStep += direction;
        if (currentStep === totalSteps) {
            next.style.color = 'grey';
        }
    } else if (direction === -1 && currentStep >= 2) {
        if (currentStep === totalSteps) {
            next.style.color = '#001391';
        }
        currentStep += direction;
        if (currentStep === 1) {
            prev.style.color = 'grey';
        }
    } else {
        return; // Esce se si clicca oltre i limiti
    }

    sliderCounter.innerHTML = `${currentStep} di ${totalSteps}`;
    
    // Moltiplica la larghezza della singola card (incluso il gap di 16px) per 1 o 2
    const step = (firstItem.offsetWidth + 16) * itemsPerView;
    track.scrollBy({ left: direction * step, behavior: 'smooth' });
}

// Opzionale: aggiorna automaticamente se l'utente ruota lo schermo o ridimensiona la finestra
desktopQuery.addEventListener('change', () => {
    const track = document.getElementById('article_cards');
    if (!track) return;
    
    itemsPerView = getItemsPerView();
    totalSteps = Math.ceil(lengthCategory / itemsPerView);
    currentStep = 1;
    track.scrollTo({ left: 0, behavior: 'instant' });
    
    const sliderCounter = document.getElementById('slider_counter');
    if (sliderCounter) {
        sliderCounter.innerHTML = `${currentStep} di ${totalSteps}`;
        prev.style.color = 'grey';
        next.style.color = totalSteps > 1 ? '#001391' : 'grey';
    }
});
