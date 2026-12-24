function createInfo () {
    let projectsBinary = document.getElementById("projects_binary");
    let projectsTitle = document.getElementById("projects_title");
    let projectsDescription = document.getElementById("projects_description");
    let category = localStorage.getItem("selectedCategory");

    if (category) {

        const dashesToSpace = category.replaceAll("-", " ");
        const formattedCategory = dashesToSpace.charAt(0).toUpperCase() + dashesToSpace.slice(1);

        projectsBinary.innerHTML = formattedCategory + " / Binary stream";

        projectsTitle.innerHTML = formattedCategory;

        if (projectsDescription && category == "web-development") {
            projectsDescription.innerHTML = "Siti, applicazioni web e progetti frontend/backend."
        } else if (projectsDescription && category == "computer-music") {
            projectsDescription.innerHTML = "Sintesi, composizione algoritmica, DSP, live coding e sperimentazione sonora."
        }
    }
}