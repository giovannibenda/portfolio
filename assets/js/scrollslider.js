function createArticlesGallery (list) {
    let previewContainer = document.getElementById("preview-container")
    let lengthCategory = 0;
    list.forEach((track) => {
        if (track.category == localStorage.getItem("selectedCategory")) {
            lengthCategory++;
        }
    })

    if (lengthCategory > 2) {
        previewContainer.innerHTML = `
            <div class="slider-wrapper">
                <button class="nav-btn prev" onclick="scrollSlider(-1)">&#10094;</button>
                <div id="article_cards" class="slider-track"></div>
                <button class="nav-btn next" onclick="scrollSlider(1)">&#10095;</button>
            </div>
        `
    } else if (lengthCategory === 2) {
        previewContainer.innerHTML = `
            <div class="slider-wrapper">
                <div id="article_cards" class="slider-track"></div>
            </div>
        `;
    } else {
        previewContainer.innerHTML = `
            <div id="article_cards" class="slider-track" style="justify-content: center;"></div>
        `
    }
}

function scrollSlider(direction) {
    const track = document.getElementById('article_cards');
    const firstItem = track.querySelector('.slide-item');

    const step = firstItem.offsetWidth + 16; 

    track.scrollBy({
        left: direction * step,
        behavior: 'smooth'
    });
}  