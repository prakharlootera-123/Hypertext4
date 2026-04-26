// 1. Project Data
const projects = [
    { title: "Mood Tracker", desc: "React-based app with dynamic UI.", link: "#" },
    { title: "Auth System", desc: "Secure JWT login implementation.", link: "#" },
    { title: "E-commerce UI", desc: "Responsive shop layout using CSS Grid.", link: "#" }
];

// 2. Render Projects
const container = document.getElementById('project-container');

projects.forEach(proj => {
    const card = document.createElement('div');
    card.className = 'project-card';
    card.innerHTML = `
        <h3>${proj.title}</h3>
        <p>${proj.desc}</p>
        <a href="${proj.link}">View Code</a>
    `;
    container.appendChild(card);
});

// 3. Dark Mode Toggle
const themeBtn = document.getElementById('theme-toggle');
themeBtn.addEventListener('click', () => {
    const currentTheme = document.body.getAttribute('data-theme');
    if (currentTheme === 'dark') {
        document.body.removeAttribute('data-theme');
        themeBtn.innerText = '🌙';
    } else {
        document.body.setAttribute('data-theme', 'dark');
        themeBtn.innerText = '☀️';
    }
});