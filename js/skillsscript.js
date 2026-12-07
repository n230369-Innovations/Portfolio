const skills = [
    {name: "HTML", category: "Frontend"},
    {name: "CSS", category: "Frontend"},
    {name: "JavaScript", category: "Frontend"},
    {name: "Python", category: "Programming"},
    {name: "React", category: "Frontend"},
    {name: "Flask", category: "Backend"},
    {name: "MySQL", category: "Database"},
    {name: "Git", category: "Tools"}
];

const container = document.getElementById("skillContainer");

skills.forEach(skill => {
    container.innerHTML += `
        <div class="skill-card">
            <h3>${skill.name}</h3>
            <p>${skill.category}</p>
        </div>
    `;
});