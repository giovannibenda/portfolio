function createArticle (track) {
    let article = document.getElementById("article");
    article.innerHTML = `
        <div class="article_grid">
            <div class="video_card_preview" onclick="openPlayer()">
                <div class="video_card_overlay">
                    <img src="${track.preview ? track.preview : 'assets/default-thumbnail.jpg'}" alt="${track.title}" class="video_thumbnail">
                    <div class="play_button"></div> 
                </div>
            </div>
            <div class="video_card_info">
                <div class="category">Lavori</div>
                <div class="title">${track.title}</div>
                <div class="description">${track.description}</div>
            </div>
        </div>
        <div id="video_card_description" class="description"></div>
        <div id="popup_video_overlay" class="popup_video_overlay">
            <div id="video_player_card" class="video_player_card">
                <button class="close-popup-btn" onclick="closePlayer()">&times;</button>
                <div class="video_player">
                    <div id="video_container" class="video_container"></div>
                    <div id="video_functions" class="video_functions">
                        <div class="timeline">
                            <input type="range" min="0" max="100" step="0.1" value="0" id="timeline" class="video_timeline" oninput="scrubTimeline()" onchange="setTimeline()">
                        </div>
                        <div class="video_settings">
                            <button id="playpause_video" class="button_player" onclick="playpauseVideo()"></button>
                            <div class="video_duration">
                                <div id="initial_video" class="initial_video">00:00</div>
                                <div id="slash" class="slash"> / </div>
                                <div id="duration_video" class="duration_video">00:00</div>
                            </div>
                            <div id="volume_container" class="volume_container">
                                <i id="volume_icon" class="bi bi-volume-up-fill"></i>
                                <input type="range" min="0" max="100" value="50" id="volumeSlider" class="volumeSlider">
                            </div>
                            <div class=""></div>
                            <button id="settings_button" class="settings_button">
                                <i id="settings_icon" class="bi bi-sliders2-vertical"></i>
                                <div class="settings_container">
                                    <div id="autoplay_speed_container" class="autoplay_speed_container">
                                        <div class="speed_container">
                                            <p id="speed">1x</p>
                                            <div class="speed_slider">
                                                <div>Speed</div>
                                                <input type="range" min="0" max="5" value="2" id="speedSlider" class="speedSlider">
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </button>
                            <button id="fullscreen_button" class="" onclick="toggleFullscreen()">
                                <i class="bi bi-fullscreen"></i>
                            </button>
                        </div>
                    </div>
                    <div class="video_info">
                        <div id="video_title" class="video_title">${track.title}</div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
}

function caricaImmagine(src) {
    return new Promise((resolve) => {
        const img = new Image();
        img.src = src;
        img.onload = () => resolve(img);
        img.onerror = () => resolve(img);
    });
}

function estraiBloccoFisso(testo, limite) {
    if (testo.length <= limite) return { estratto: testo, rimanente: '' };
    let punto = testo.indexOf('.', limite);
    punto = (punto === -1) ? testo.length : punto + 1;
    return {
        estratto: testo.substring(0, punto).trim(),
        rimanente: testo.substring(punto).trim()
    };
}

async function initArticle() { 
    await loadTrackList(); 
    let trackIndex = localStorage.getItem("trackIndex") || 0; 
    let track = trackList[trackIndex]; 

    createArticle(track); 

    let articleContainer = document.getElementById("video_card_description"); 
    if (!articleContainer) return;

    const limiteFisso = 700; 
    let testoRimanente = (track.article || '').trim(); 
    const haImmagini = track.graphic && track.graphic.length > 0;
    
    if (haImmagini) { 
        let primoBlocco = estraiBloccoFisso(testoRimanente, limiteFisso);
        if (primoBlocco.estratto.length > 0) {
            let articleSection1 = document.createElement("div");
            articleSection1.className = "article_text_block";
            articleSection1.innerHTML = primoBlocco.estratto;
            articleContainer.appendChild(articleSection1);
            testoRimanente = primoBlocco.rimanente;
        }

        for (let i = 0; i < track.graphic.length; i++) { 
            let articleSubContainer = document.createElement("div");
            let imgSubContainer = document.createElement("div");
            articleSubContainer.className = "graphic_container";
            
            let articleGraphic = await caricaImmagine(track.graphic[i]);
            imgSubContainer.appendChild(articleGraphic);

            let nuovaSezione = document.createElement("div");
            nuovaSezione.className = "graphic_text";

            if (i % 2 === 0) {
                articleSubContainer.appendChild(nuovaSezione);
                articleSubContainer.appendChild(imgSubContainer); 
            } else {
                articleSubContainer.appendChild(imgSubContainer);
                articleSubContainer.appendChild(nuovaSezione);
            }
            articleContainer.appendChild(articleSubContainer);

            if (testoRimanente.length > 0) {
                const altezzaMax = imgSubContainer.offsetHeight;
                
                let frasi = testoRimanente.match(/[^.!?]+[.!?]+|\s*[^.!?]+$/g) || [];
                let testoAccettato = "";
                let frasiUsate = 0;

                for (let j = 0; j < frasi.length; j++) {
                    let testoProva = testoAccettato + frasi[j];
                    nuovaSezione.innerHTML = testoProva.trim();

                    if (nuovaSezione.offsetHeight > altezzaMax && j > 0) {
                        nuovaSezione.innerHTML = testoAccettato.trim(); // Ripristina l'ultimo stato valido
                        break;
                    }
                    
                    testoAccettato = testoProva;
                    frasiUsate++;
                }

                testoRimanente = frasi.slice(frasiUsate).join('').trim();
            }

            if (testoRimanente.length > 0) {
                let bloccoSep = estraiBloccoFisso(testoRimanente, limiteFisso);
                if (bloccoSep.estratto.length > 0) {
                    let sezioneSeparata = document.createElement("div");
                    sezioneSeparata.className = "article_text_block"; 
                    sezioneSeparata.innerHTML = bloccoSep.estratto;
                    articleContainer.appendChild(sezioneSeparata);
                    testoRimanente = bloccoSep.rimanente;
                }
            }
        } 

        while (testoRimanente.length > 0) {
            let bloccoFinale = estraiBloccoFisso(testoRimanente, limiteFisso);
            if (bloccoFinale.estratto.length > 0) {
                let sezioneFinale = document.createElement("div");
                sezioneFinale.className = "article_text_block";
                sezioneFinale.innerHTML = bloccoFinale.estratto;
                articleContainer.appendChild(sezioneFinale);
                testoRimanente = bloccoFinale.rimanente;
            }
        }

    } else { 
        let articleSection = document.createElement("div");
        articleSection.innerHTML = testoRimanente; 
        articleContainer.appendChild(articleSection);
    } 
}

window.addEventListener("DOMContentLoaded", initArticle);