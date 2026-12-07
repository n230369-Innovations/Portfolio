const projects = [
    {
          title: "Little Thanks",
          about: "A small interactive gratitude website I created on my birthday as a token of appreciation for those who wished me.",
          image: "images/little-thanks.png",
          url: "https://digitaldynamic38.github.io/Little-Thanks/"
    },
    {
        title: "Semester 1 Study Resources",
        about: "A web-based resource that organizes CSE Semester 1 study materials.",
        image: "images/sem1-content.png",
        url: "https://digitaldynamic38.github.io/Sem1content/CSE_%28E1-SEM1%29.html"
    },
    {
        title: "My Words",
        about: "A personal collection of original quotes, thoughts and creative wordplay, sharing reflections on life, growth, relationships and self-improvement.",
        image: "images/my-words.png",
        url: "https://my-words-38.netlify.app/"
    }
];

const projectsGrid = document.getElementById("projectsGrid");

projectsGrid.innerHTML = projects.map((project, index) => `
    <article class="project-card">
        <!-- Project Preview -->
        <img
            src="${project.image}"
            alt="${project.title} Project Preview"
            class="project-preview"
        >
        <!-- Project Number -->
        <span class="project-number">
            PROJECT 0${index + 1}
        </span>
        <!-- Project Title -->
        <h3>${project.title}</h3>
        <!-- Project Description -->
        <p>${project.about}</p>
        <!-- Project URL -->
        <a
            href="${project.url}"
            class="project-link"
            target="_blank"
            rel="noopener noreferrer"
        >
            View Project ↗
        </a>

    </article>

`).join("");
