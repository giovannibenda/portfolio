function createArticleCard(track) {

    let projectsTitle = document.getElementById("projects_title");
    let projectsImage = document.getElementById("projects_image");
    let projectsCategory = localStorage.getItem("selectedCategory");
    let article_cards = document.getElementById("article_cards");
    let card = document.createElement("a");
    let formattedTitle = projectsCategory.replaceAll("-", " ");
    projectsTitle.innerHTML = formattedTitle.charAt(0).toUpperCase() + formattedTitle.slice(1);
    projectsImage.src = "/assets/images/" + projectsCategory + ".jpg";
    card.className = "article_card_preview slide-item";
    card.setAttribute("data-track-id", track.id);
    card.setAttribute("href", "article.html?" + track.title);
    card.setAttribute("onclick", "setTrackID(" + track.id + ")");

    card.innerHTML = `
        <div class="cover">
            <img src="${track.preview ? track.preview : 'assets/images/video_cover.jpg'}" alt="${track.title}" class="article_card_image_preview">
        </div>
        <div class="article_card_info">
        <div class="article_card_title">${track.title}</div>
    `;

    article_cards.appendChild(card);
}

function renderArticleCards(list) {
    createArticlesGallery(list);

    list.forEach((track) => {
        if (track.category == localStorage.getItem("selectedCategory")) {
            createArticleCard(track);
        }
    })
}

function setTrackID(element) {
    localStorage.setItem("trackIndex", element);
}

async function initList() {
    await loadTrackList();
    renderArticleCards(trackList);
    createInfo();
}

window.addEventListener("DOMContentLoaded", initList);
