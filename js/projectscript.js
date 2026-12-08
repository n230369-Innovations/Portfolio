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
    },
    {
    title: "Guess It",
    about: "An interactive number guessing game where players test their intuition and make guesses..",
    image: "images/guess-it.png",
    url: "https://guess-it-uwk0.onrender.com/"
    },
    {
    title: "National Mathematics Day 2025",
    about: "A creative website celebrating National Mathematics Day, featuring mathematical concepts, interesting facts and activities to make mathematics more engaging and enjoyable.",
    image: "images/maths-day.png",
    url: "https://digitaldynamic38.github.io/MathsDay2k25/"
    },
    {
    title: "Ugadi Digital Celebration",
    about: "A festive digital experience celebrating Ugadi with traditional elements, vibrant visuals and interactive features, bringing the joy of the Telugu New Year online.",
    image: "images/ugadi.png",
    url: "https://ugadidigital-celebration.vercel.app/"
    },
    {
    title: "DateStack",
    about: "A date-based digital tool designed to organize and manage dates with a simple, user-friendly interface, making date-related tasks easier and more convenient.",
    image: "images/datestack.png",
    url: "https://digitaldynamic38.github.io/DateStack/"
    },
    {
    title: "Vacation VISA",
    about: "A travel-themed website showcasing vacation destinations and visa-related information.",
    image: "images/vacation-visa.png",
    url: "https://digitaldynamic38.github.io/Vacation_VISA/"
    },
    {
    title: "Jai Sri Ram",
    about: "A devotional website celebrating Lord Rama with a spiritual and traditional design.",
    image: "images/jai-sri-ram.png",
    url: "https://digitaldynamic38.github.io/Jai-Sri-RAM/"
    },
    {
    title: "ActionHub",
    about: "Its a mini digital notes",
    image: "images/actionhub.png",
    url: "https://digitaldynamic38.github.io/actionHub/"
    },
    {
    title: "Azadi 80",
    about: "A digital celebration of India's freedom,learnig the meaning of 24spokes.",
    image: "images/azadi80.png",
    url: "https://digitaldynamic38.github.io/azadi80/"
    },
    {
    title: "Nalini Mam Birthday",
    about: "A heartfelt digital birthday surprise featuring memories, photos and wishes to express gratitude and appreciation.",
    image: "images/nalini-mam.png",
    url: "https://nalini-mam-2k26.netlify.app/"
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
