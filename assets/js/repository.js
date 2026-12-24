function createRepositoryTable(list) {
  
    const ITEMS_PER_PAGE = 5;
    const track = document.getElementById("repoTrack");
    const prev = document.getElementById("repoPrev");
    const next = document.getElementById("repoNext");
    const pagination = document.getElementById("repoPagination");
    const repoCounter = document.getElementById("repoCounter");
    const errorBox = document.getElementById("repoError");
  
    if(!track || !prev || !next || !pagination) {
      return;
    }
  
    let currentPage = 0;
    const totalPages = Math.ceil(list.length / ITEMS_PER_PAGE);
  
    function createRepositoryRow(list, absoluteIndex) {
  
      const row = document.createElement("a");
      row.className = "repo-row";
      row.href = list.repository;
      row.target = "_blank";
      row.rel = "noopener noreferrer";
      const name = document.createElement("span");
      name.className = "repo-name";
      name.textContent = list.title;
      const language = document.createElement("span");
      language.className = "repo-language";
      language.textContent = list.language;
      const description = document.createElement("span");
      description.className = "repo-description";
      description.textContent = list.description;
      const arrow = document.createElement("span");
      arrow.className = "repo-arrow";
      arrow.textContent = "↗";
      row.append(name, language, description, arrow);
  
      return row;
    }

    function renderPage() {
  
      track.innerHTML = "";
      const start = currentPage * ITEMS_PER_PAGE;
      const end = Math.min(start + ITEMS_PER_PAGE, list.length);
      const page = document.createElement("div");
      page.className = "repo-page";
  
      for (let i = start; i < end; i++) {
  
        page.appendChild(createRepositoryRow(list[i], i));
  
      }
  
      track.appendChild(page);
      updateControls();
      updateCounter();
    }
  
    function buildPagination() {
  
      pagination.innerHTML = "";
      
      for(let i = 0; i < totalPages; i++) {
  
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "repo-dot";
        dot.setAttribute("aria-label",`Vai alla pagina ${i + 1}`);
        dot.addEventListener("click", () => {
          currentPage = i;
          renderPage();
          }
        );
        pagination.appendChild(dot);
      }
    }
  
    function updateControls() {
      prev.disabled = currentPage === 0;
      next.disabled = currentPage === totalPages - 1;
    
      const dots = pagination.querySelectorAll(".repo-dot");
      dots.forEach((dot, index) => {
        dot.classList.toggle("active", index === currentPage);
        dot.setAttribute("aria-current", index === currentPage ? "page" : "false");
      });
    }
    
    function updateCounter() {
      if (!repoCounter) return;
      repoCounter.textContent = `${currentPage + 1}/${totalPages}`;
    }
    
    prev.addEventListener("click", () => {
      if (currentPage <= 0) return;
      currentPage--;
      renderPage();
    });
    
    next.addEventListener("click", () => {
      if (currentPage >= totalPages - 1) return;
      currentPage++;
      renderPage();
    });
    
    document.addEventListener("keydown", (event) => {
      const tag = document.activeElement?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea") return;
    
      if (event.key === "ArrowLeft") prev.click();
      if (event.key === "ArrowRight") next.click();
    });
    
    try {
      buildPagination();
      renderPage();
    } catch (error) {
      console.error("Repository carousel:", error);
      if (errorBox) {
        errorBox.style.display = "block";
        errorBox.textContent = "Impossibile caricare le repository.";
      }
    }
  }

async function initList() {
  await loadTrackList();
  createRepositoryTable(trackList);
}

window.addEventListener("DOMContentLoaded", initList);