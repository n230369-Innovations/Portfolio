
// TECHNICAL SKILLS ARRAY
const skills = [

    {
        name: "HTML",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg"
    },

    {
        name: "CSS",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg"
    },

    {
        name: "JavaScript",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg"
    },

    {
        name: "Python",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg"
    },

    {
        name: "Flask",
        logo: "https://cdn.simpleicons.org/flask/674D66"
    },

    {
        name: "Java",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg"
    },

    {
        name: "NumPy",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/numpy/numpy-original.svg"
    },

    {
        name: "Pandas",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pandas/pandas-original.svg"
    }

];


// TOOLS ARRAY
const tools = [

    {
        name: "Git",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg"
    },

    {
        name: "GitHub",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg"
    },

    {
        name: "Netlify",
        logo: "https://cdn.simpleicons.org/netlify/00C7B7"
    },

    {
        name: "Vercel",
        logo: "https://cdn.simpleicons.org/vercel/674D66"
    },

    {
        name: "Render",
        logo: "https://cdn.simpleicons.org/render/674D66"
    }

];


// GENERATE SKILL CARDS
const skillsGrid = document.getElementById("skillsGrid");

skillsGrid.innerHTML = skills.map(skill => `

    <div class="skill-card">
        <img
            src="${skill.logo}"
            alt="${skill.name}"
        >
     <p>${skill.name}</p>
    </div>

`).join("");

const toolsList = document.getElementById("toolsList");
toolsList.innerHTML = tools.map(tool => `
    <div class="tool-card">
        <img
            src="${tool.logo}"
            alt="${tool.name}"
        >
        <p>${tool.name}</p>
    </div>

`).join("");
