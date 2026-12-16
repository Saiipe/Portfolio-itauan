import "./style.css";

// Idioma (PT/EN)
// O texto em português fica no próprio HTML; aqui ficam só as traduções em inglês.
const translations = {
    en: {
        "nav.sobre": "About",
        "nav.competencias": "Skills",
        "nav.projetos": "Projects",
        "nav.contato": "Contact",
        "theme.title": "Change theme",
        "top.title": "Back to top",

        "hero.bio": "Full Stack Developer at FIEB, with experience in Python (Django), C#/.NET and Java (Spring Boot) on the back-end and React and Angular on the front-end. I build and consume REST APIs, work with relational databases, Docker and CI/CD every day, and bring an edge in API security, with a Pentest residency at RNP.",
        "hero.cv": '<i class="fa-solid fa-download"></i> VIEW RESUME',
        "hero.fetchRole": "Role:",
        "hero.fetchRoleVal": "Junior Full Stack Dev @ FIEB",
        "hero.fetchHometown": "Hometown:",
        "hero.fetchSec": "Security:",
        "hero.fetchUptime": "Graduated in Systems Analysis",

        "profile.title": 'ABOUT <span class="gradient-text">ME</span>',
        "profile.tabAbout": "About",
        "profile.tabLang": "Languages",
        "profile.tabInterests": "Interests",
        "profile.aboutFile": "about.txt",
        "profile.aboutText": "I am a full stack developer working at FIEB, where I build and maintain internal applications in Python (Django) and C#, create and consume REST APIs, write SQL queries and take part in CI/CD pipelines and deployments. I have a solid foundation in OOP, data structures and best practices such as SOLID and layered architecture. My Pentest residency at RNP gave me a security mindset for the applications I build.",
        "profile.keyName": "name:",
        "profile.keyRole": "role:",
        "profile.valRole": "Full Stack Developer @ FIEB",
        "profile.keyLocation": "hometown:",
        "profile.valCountry": "Brazil",
        "profile.keyEducation": "education:",
        "profile.valEducation": "Graduated in Systems Analysis &amp; Development (UCSAL)",
        "profile.langPt": "Portuguese",
        "profile.langEn": "English",
        "profile.levelNative": "Native",
        "profile.levelIntermediate": "Intermediate",
        "profile.interestsDir": "interests",
        "profile.int1": "Software architecture",
        "profile.int2": "Security &amp; Pentest",
        "profile.int3": "Reverse engineering &amp; CVEs",
        "profile.int4": "REST APIs",
        "profile.int5": "DevOps &amp; containers",
        "profile.int6": "Linux &amp; terminal",
        "profile.int7": "Software Engineering",
        "profile.int8": "Technology",
        "profile.int9": "Movies",
        "profile.hist1": "Backend Java certification from Santander Open Academy.",
        "profile.hist2Title": "Degree in Systems Analysis · UCSAL",
        "profile.hist2": "Technology degree in Systems Analysis and Development at Universidade Católica do Salvador, completed in Dec/2026.",
        "profile.hist3Title": "IT Intern · FIEB",
        "profile.hist3": "Web applications and Python automations used daily by the institution's workforce, plus bug fixes and new features.",
        "profile.hist4Title": "Cybersecurity Residency (Pentest) · RNP",
        "profile.hist4": "Supervised penetration tests in real environments, analyzing the security of web applications and APIs with a Black Box approach.",
        "profile.hist5Title": "Full Stack Developer · FIEB",
        "profile.hist5": "Internal applications in Python (Django) and C#, REST APIs, SQL Server, CI/CD pipelines, Docker and Kubernetes.",
        "profile.hist6Title": "Nexus (Final Project)",
        "profile.hist6": "AI-powered web platform with human validation, being built with Django and Angular.",

        "nav.carreira": "Career",
        "career.dir": "career",
        "career.title": 'MY <span class="gradient-text">CAREER</span>',
        "career.fieb": "Federation of Industries of the State of Bahia",
        "career.fieb2": "Federation of Industries of the State of Bahia",
        "career.rnp": "National Education and Research Network",
        "career.job1Title": "Junior Developer",
        "career.job1Date": "Apr/2026 to Present",
        "career.job1a": "I build and maintain internal applications in Python (Django) and C#, creating and consuming REST APIs.",
        "career.job1b": "I fix bugs, refactor legacy systems and implement improvements following best practices and code quality.",
        "career.job1c": "I write SQL queries to read and manipulate data in SQL Server.",
        "career.job1d": "I take part in CI/CD pipelines, deployments and requirements gathering with business teams.",
        "career.job1e": "I work with Docker, Kubernetes, Git/GitLab and Linux environments through the terminal.",
        "career.job2Title": "Cybersecurity Resident (Pentest)",
        "career.job2Date": "Sep/2025 to Feb/2026",
        "career.job2a": "Performed supervised penetration tests in real environments, including security analysis of web applications and APIs.",
        "career.job2b": "Identified vulnerabilities, collected technical evidence and wrote the test documentation.",
        "career.job2c": "Applied the Black Box methodology, building analytical thinking focused on offensive security.",
        "career.job3Title": "IT Intern",
        "career.job3Date": "Aug/2024 to Mar/2026",
        "career.job3a": "Built web applications and Python automations used daily by the institution's workforce.",
        "career.job3b": "Fixed bugs and implemented new features, helping improve internal processes.",
        "career.job3c": "Developed communication, logical reasoning and problem solving in a real corporate environment.",
        "career.tagAutomation": "Automation",

        "skills.cmd": "ls -la ~/skills",
        "tech.langs": "languages",
        "tech.db": "databases",
        "tech.devops": "devops",

        "projects.cmd": "cd ~/projects &amp;&amp; ls",
        "projects.title": "PROJECTS",
        "projects.p1Title": "Nexus (Final Project)",
        "projects.p1": "AI-powered web platform with human validation to support demand gathering, requirements, prototyping and post-delivery technical support.",
        "projects.tagAi": "AI (Gemini)",
        "projects.p2Title": "Portfolio",
        "projects.p2": "This portfolio, inspired by the Linux terminal, with black/white themes, Portuguese and English versions and smooth navigation for recruiters and visitors.",

        "contact.cmd": "contact",
        "contact.title": 'GET IN <span class="gradient-text">TOUCH</span>',
        "contact.sub": "Want to talk about an opportunity, a project or technology? Reach me on any of these channels.",
        "contact.location": "Location"
    }
};

const i18nElements = document.querySelectorAll("[data-i18n]");
const i18nTitles = document.querySelectorAll("[data-i18n-title]");
const langButtons = document.querySelectorAll(".lang-switch button");
const originalTitle = document.title;

// guarda o português original para poder voltar
i18nElements.forEach(el => el.dataset.pt = el.innerHTML);
i18nTitles.forEach(el => el.dataset.ptTitle = el.title);

function setLanguage(lang) {
    const dict = translations[lang];

    i18nElements.forEach(el => {
        el.innerHTML = (dict && dict[el.dataset.i18n]) || el.dataset.pt;
    });
    i18nTitles.forEach(el => {
        el.title = (dict && dict[el.dataset.i18nTitle]) || el.dataset.ptTitle;
    });

    document.title = (dict && dict.title) || originalTitle;
    document.documentElement.lang = lang === "en" ? "en" : "pt-br";

    langButtons.forEach(button => {
        const active = button.dataset.lang === lang;
        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", active);
    });

    try {
        localStorage.setItem("lang", lang);
    } catch (e) { }
}

langButtons.forEach(button => {
    button.onclick = () => setLanguage(button.dataset.lang);
});

let savedLang = "pt";
try {
    savedLang = localStorage.getItem("lang") || "pt";
} catch (e) { }
setLanguage(savedLang);

// Tema black / white
const themeToggle = document.getElementById("themeToggle");
const themeIcon = themeToggle.querySelector("i");

function updateThemeIcon() {
    themeIcon.className = document.documentElement.dataset.theme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
}

themeToggle.onclick = () => {
    const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    updateThemeIcon();
    try {
        localStorage.setItem("theme", theme);
    } catch (e) { }
};

updateThemeIcon();

// Menu no celular
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function setMenu(open) {
    navLinks.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", open);
    menuToggle.querySelector("i").className = open ? "fa-solid fa-xmark" : "fa-solid fa-bars";
}

menuToggle.onclick = () => setMenu(!navLinks.classList.contains("open"));
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => setMenu(false)));

// Terminal do topo: digita o comando e mostra a saída, como um cat
const typed = document.getElementById("typed");
const typedLine = document.getElementById("typedLine");
const heroOutput = document.getElementById("heroOutput");
const command = "cat hello_world.txt";
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function showOutput() {
    typedLine.classList.add("finished");
    heroOutput.classList.add("done");
}

if (reduceMotion) {
    typed.textContent = command;
    showOutput();
} else {
    let i = 0;
    const type = () => {
        typed.textContent = command.slice(0, ++i);
        if (i < command.length) setTimeout(type, 70);
        else setTimeout(showOutput, 350);
    };
    setTimeout(type, 500);
}

// Elementos aparecem ao entrar na tela
const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    revealElements.forEach(el => observer.observe(el));
} else {
    revealElements.forEach(el => el.classList.add("visible"));
}

// Botão voltar ao topo com progresso de rolagem
const buttonTopo = document.getElementById("buttonTopo");
const ringBar = document.querySelector(".progress-ring-bar");
const topoPercent = document.querySelector(".topo-percent");
const ringLength = 2 * Math.PI * 27;

ringBar.style.strokeDasharray = ringLength;

function updateScroll() {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? Math.min(window.scrollY / maxScroll, 1) : 0;

    ringBar.style.strokeDashoffset = ringLength * (1 - progress);
    topoPercent.textContent = Math.round(progress * 100) + "%";
    buttonTopo.classList.toggle("show", window.scrollY > 300);
}

window.addEventListener("scroll", updateScroll, { passive: true });
window.addEventListener("resize", updateScroll);
updateScroll();

buttonTopo.onclick = function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
};

// Anel que segue o mouse (só em computador, com mouse)
const cursorRing = document.querySelector(".cursor-ring");

if (window.matchMedia("(pointer: fine)").matches && !reduceMotion) {
    let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

    window.addEventListener("pointermove", e => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursorRing.classList.add("visible");
    });
    document.documentElement.addEventListener("mouseleave", () => cursorRing.classList.remove("visible"));
    document.addEventListener("pointerover", e => {
        cursorRing.classList.toggle("hover", !!e.target.closest("a, button, [role='tab']"));
    });
    window.addEventListener("pointerdown", () => cursorRing.classList.add("down"));
    window.addEventListener("pointerup", () => cursorRing.classList.remove("down"));

    const follow = () => {
        ringX += (mouseX - ringX) * 0.2;
        ringY += (mouseY - ringY) * 0.2;
        cursorRing.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
        requestAnimationFrame(follow);
    };
    follow();
} else {
    cursorRing.remove();
}

// Abas do terminal "sobre mim"
const tabs = document.querySelectorAll(".terminal-tabs .tab");

tabs.forEach(tab => {
    tab.onclick = () => {
        tabs.forEach(t => {
            const active = t === tab;
            t.classList.toggle("active", active);
            t.setAttribute("aria-selected", active);
            document.getElementById(t.dataset.tab).hidden = !active;
        });
    };
});
