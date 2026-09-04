"use strict";

const THEMES = {
  ubuntu: { name: "Ubuntu", browserColor: "#100b11" },
  arch: { name: "Arch", browserColor: "#071016" },
  matrix: { name: "Matrix", browserColor: "#010603" },
  dracula: { name: "Dracula", browserColor: "#171822" },
};

const COMMANDS = [
  "help",
  "about",
  "experience",
  "education",
  "certifications",
  "achievements",
  "skills",
  "projects",
  "fetch",
  "theme",
  "clear",
  "ls",
  "cd",
  "pwd",
  "ssh",
  "git",
  "cv",
  "resume",
  "contact",
  "whoami",
  "sudo",
];

class Terminal {
  constructor() {
    this.content = document.getElementById("terminalContent");
    this.form = document.getElementById("commandForm");
    this.input = document.getElementById("commandInput");
    this.suggestion = document.getElementById("commandSuggestion");
    this.livePrompt = document.getElementById("livePrompt");
    this.container = document.querySelector(".terminal-container");
    this.pageLoadTime = Date.now();
    this.commandHistory = [];
    this.historyIndex = -1;
    this.currentSuggestion = "";
    this.activeCommand = "";
    this.currentPath = "/home/igornunes";
    this.homeDir = "/home/igornunes";
    this.sudoAttempts = 0;
    this.sudoLocked = false;
    this.typingTimers = new Set();

    this.fileSystem = {
      "/": ["home", "usr", "var", "etc"],
      "/home": ["igornunes"],
      "/home/igornunes": ["projects", "certifications", "documents"],
      "/home/igornunes/projects": ["api-task", "front-task", "rent-api", "coffee-api"],
      "/home/igornunes/projects/api-task": ["README.md", "pom.xml", "Dockerfile", "src"],
      "/home/igornunes/projects/front-task": ["README.md", "package.json", "src"],
      "/home/igornunes/projects/rent-api": ["README.md", "pom.xml", "src"],
      "/home/igornunes/projects/coffee-api": ["README.md", "pom.xml", "src"],
      "/home/igornunes/certifications": ["java", "spring-cloud", "flutter", "golang"],
      "/home/igornunes/documents": [],
      "/home/igornunes/downloads": [],
      "/usr": ["bin", "local"],
      "/usr/bin": [],
      "/usr/local": [],
      "/var": ["log", "cache"],
      "/var/log": [],
      "/var/cache": [],
      "/etc": [],
    };

    this.socialNetworks = {
      github: "https://github.com/nun-es",
      linkedin: "https://www.linkedin.com/in/igor-nunes-1392782b4/",
    };
    this.email = "igornunesle@gmail.com";

    this.loadTheme();
    this.bindEvents();
    this.renderWelcome();
    this.updatePrompt();
    this.input.focus({ preventScroll: true });
  }

  bindEvents() {
    this.form.addEventListener("submit", (event) => {
      event.preventDefault();
      this.executeCommand();
    });

    this.input.addEventListener("keydown", (event) => {
      if (event.key === "ArrowUp" || event.key === "ArrowDown") {
        event.preventDefault();
        this.navigateHistory(event.key === "ArrowUp" ? "up" : "down");
      } else if (event.key === "Tab") {
        event.preventDefault();
        this.acceptSuggestion();
      } else if (event.key === "Escape") {
        this.input.value = "";
        this.updateSuggestion();
      }
    });

    this.input.addEventListener("input", () => this.updateSuggestion());

    this.content.addEventListener("click", (event) => {
      const chip = event.target.closest("[data-command]");
      if (chip) {
        this.input.value = chip.dataset.command;
        this.executeCommand();
      } else {
        this.input.focus({ preventScroll: true });
      }
    });

    document.querySelectorAll("[data-action]").forEach((button) => {
      button.addEventListener("click", () => this.handleWindowAction(button.dataset.action));
    });

    window.addEventListener("resize", () => this.updateSuggestion());
  }

  renderWelcome() {
    const welcome = document.createElement("section");
    welcome.className = "boot-screen";
    welcome.setAttribute("aria-labelledby", "portfolioName");
    welcome.innerHTML = `
      <div class="boot-copy">
        <p class="eyebrow">&gt;_ software-developer.profile</p>
        <h1 id="portfolioName">Igor Nunes</h1>
        <p class="role">Software Developer <span>/</span> Java &amp; Spring Boot <span>/</span> Backend Development</p>
        <p class="intro">Software developer with professional experience building and maintaining web and mobile applications, REST APIs, integrations, databases, and production systems — currently specializing in backend development with Java and Spring Boot.</p>
        <div class="hero-stack" aria-label="Primary technologies">
          <span>Java</span><span>Spring Boot</span><span>REST APIs</span><span>PostgreSQL</span><span>Docker</span>
        </div>
        <div class="quick-actions" aria-label="Command shortcuts">
          <button class="command-chip" type="button" data-command="experience">experience</button>
          <button class="command-chip" type="button" data-command="projects">projects</button>
          <button class="command-chip" type="button" data-command="skills">skills</button>
        </div>
        <nav class="hero-links" aria-label="Professional profiles">
          <a href="https://github.com/nun-es" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
          <a href="https://www.linkedin.com/in/igor-nunes-1392782b4/" target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
          <a href="mailto:${this.email}">Email <span aria-hidden="true">↗</span></a>
        </nav>
      </div>`;

    const note = document.createElement("p");
    note.className = "welcome-note";
    note.innerHTML = `<span aria-hidden="true">✓</span> system ready — use a shortcut or type <code>help</code>`;
    this.content.append(welcome, note);
  }

  handleWindowAction(action) {
    if (action === "clear") {
      this.cmdClear();
    } else if (action === "minimize") {
      this.container.classList.toggle("is-minimized");
    } else if (action === "maximize") {
      if (!document.fullscreenElement) {
        this.container.requestFullscreen?.().catch(() => {});
      } else {
        document.exitFullscreen?.().catch(() => {});
      }
    }
  }

  updateSuggestion() {
    const typed = this.input.value;
    const normalized = typed.toLowerCase();
    let completion = "";

    if (normalized) {
      if (normalized.startsWith("theme ")) {
        const partial = normalized.slice(6);
        const match = Object.keys(THEMES).find((theme) => theme.startsWith(partial));
        completion = match ? `theme ${match}` : "";
      } else if (normalized.startsWith("ssh ")) {
        const partial = normalized.slice(4);
        const match = Object.keys(this.socialNetworks).find((network) => network.startsWith(partial));
        completion = match ? `ssh ${match}` : "";
      } else if (normalized.startsWith("git ")) {
        completion = "log".startsWith(normalized.slice(4)) ? "git log" : "";
      } else if (normalized.startsWith("cd ")) {
        const partial = normalized.slice(3);
        const match = (this.fileSystem[this.currentPath] || []).find((item) => item.startsWith(partial));
        completion = match ? `cd ${match}` : "";
      } else {
        completion = COMMANDS.find((command) => command.startsWith(normalized)) || "";
      }
    }

    this.currentSuggestion = completion;
    const remaining = completion.slice(typed.length);
    this.suggestion.textContent = remaining;
    this.suggestion.style.transform = `translateX(${this.measureText(typed)}px)`;
  }

  measureText(text) {
    if (!text) return 0;
    const canvas = this.measureCanvas || (this.measureCanvas = document.createElement("canvas"));
    const context = canvas.getContext("2d");
    context.font = getComputedStyle(this.input).font;
    return context.measureText(text).width;
  }

  acceptSuggestion() {
    if (!this.currentSuggestion) return;
    this.input.value = this.currentSuggestion;
    this.input.setSelectionRange(this.input.value.length, this.input.value.length);
    this.updateSuggestion();
  }

  navigateHistory(direction) {
    if (!this.commandHistory.length) return;
    this.historyIndex = direction === "up"
      ? Math.min(this.historyIndex + 1, this.commandHistory.length - 1)
      : Math.max(this.historyIndex - 1, -1);
    this.input.value = this.historyIndex === -1 ? "" : this.commandHistory[this.historyIndex];
    this.updateSuggestion();
  }

  executeCommand() {
    const rawCommand = this.input.value.trim();
    if (!rawCommand) return;

    this.activeCommand = rawCommand;
    this.commandHistory.unshift(rawCommand);
    this.historyIndex = -1;
    this.displayCommand(rawCommand);
    this.input.value = "";
    this.updateSuggestion();

    const [rawName, ...argumentParts] = rawCommand.split(/\s+/);
    const name = rawName.toLowerCase();
    const args = argumentParts.join(" ").toLowerCase();

    const aliases = {
      projetos: "projects",
      contato: "contact",
      work: "experience",
      career: "experience",
      certificates: "certifications",
      awards: "achievements",
      resume: "cv",
      cls: "clear",
    };
    const command = aliases[name] || name;
    const handlers = {
      help: () => this.cmdHelp(),
      about: () => this.cmdAbout(),
      experience: () => this.cmdExperience(),
      education: () => this.cmdEducation(),
      certifications: () => this.cmdCertifications(),
      achievements: () => this.cmdAchievements(),
      skills: () => this.cmdSkills(),
      projects: () => this.cmdProjects(),
      fetch: () => this.cmdFetch(),
      theme: () => this.cmdTheme(args),
      clear: () => this.cmdClear(),
      ls: () => this.cmdLs(args),
      cd: () => this.cmdCd(args),
      pwd: () => this.typeOutput(`⌁  ${this.currentPath}`),
      ssh: () => this.cmdSsh(args),
      git: () => this.cmdGit(args),
      cv: () => this.cmdCv(),
      contact: () => this.cmdContact(),
      whoami: () => this.typeOutput("Igor Nunes — Software Developer | Java & Spring Boot | Backend Development | REST APIs | Docker | SQL"),
      sudo: () => this.cmdSudo(args),
    };

    if (handlers[command]) handlers[command]();
    else this.typeOutput(`command not found: ${rawName}\nType "help" to see the available commands.`, "error");

    this.input.focus({ preventScroll: true });
  }

  displayCommand(command) {
    const row = document.createElement("div");
    row.className = "command-line";
    const line = document.createElement("div");
    line.className = "command-input-display";
    const prompt = document.createElement("span");
    prompt.className = "command-prompt";
    prompt.textContent = `igornunes@portfolio:${this.displayPath()}$ `;
    const text = document.createElement("span");
    text.className = "command-text";
    text.textContent = command;
    line.append(prompt, text);
    row.append(line);
    this.content.append(row);
    this.scrollToBottom();
  }

  typeOutput(text, state = "", animate = true) {
    const row = document.createElement("div");
    row.className = "command-line has-rich-response";

    const panel = document.createElement("section");
    panel.className = `terminal-response terminal-response--plain${state ? ` is-${state}` : ""}`;

    const header = document.createElement("header");
    header.className = "response-header response-header--compact";
    const prompt = document.createElement("span");
    prompt.className = "response-prompt";
    prompt.textContent = `$ ${this.activeCommand || "output"}`;
    header.append(prompt);

    const output = document.createElement("pre");
    output.className = `command-output${state ? ` is-${state}` : ""}`;
    const content = text.trim();
    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    output.textContent = animate && !reduceMotion ? "" : content;
    panel.append(header, output);
    row.append(panel);
    this.content.append(row);

    if (animate && !reduceMotion) {
      output.classList.add("is-typing");
      const characters = Array.from(content);
      let index = 0;
      const timer = window.setInterval(() => {
        output.textContent += characters[index] ?? "";
        index += 1;
        this.scrollToBottom();

        if (index >= characters.length) {
          window.clearInterval(timer);
          this.typingTimers.delete(timer);
          output.classList.remove("is-typing");
        }
      }, 4);
      this.typingTimers.add(timer);
    }

    this.scrollToBottom();
  }

  renderResponse(markup, variant) {
    const row = document.createElement("div");
    row.className = "command-line has-rich-response";

    const panel = document.createElement("section");
    panel.className = `terminal-response terminal-response--${variant}`;
    panel.innerHTML = markup;
    row.append(panel);
    this.content.append(row);

    const elements = panel.querySelectorAll("[data-reveal]");
    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    elements.forEach((element, index) => {
      if (reduceMotion) {
        element.classList.add("is-visible");
        return;
      }

      const timer = window.setTimeout(() => {
        element.classList.add("is-visible");
        this.typingTimers.delete(timer);
        this.scrollToBottom();
      }, 60 + index * 55);
      this.typingTimers.add(timer);
    });

    this.scrollToBottom();
  }

  cmdHelp() {
    this.renderResponse(`
      <header class="response-header" data-reveal>
        <span class="response-prompt">$ help</span>
        <h2>Available commands</h2>
        <p>Start with the sections recruiters usually need first.</p>
      </header>
      <div class="command-grid">
        <div class="command-item" data-reveal><code>experience</code><span>Professional web, mobile, and backend work</span></div>
        <div class="command-item" data-reveal><code>projects</code><span>Verified Java and Spring Boot projects</span></div>
        <div class="command-item" data-reveal><code>skills</code><span>Technical skills organized by domain</span></div>
        <div class="command-item" data-reveal><code>about</code><span>Profile and current career direction</span></div>
        <div class="command-item" data-reveal><code>education</code><span>Degree and academic achievement</span></div>
        <div class="command-item" data-reveal><code>certifications</code><span>Java, Spring, Flutter, and Go training</span></div>
        <div class="command-item" data-reveal><code>achievements</code><span>Academic recognition</span></div>
        <div class="command-item" data-reveal><code>contact</code><span>GitHub, LinkedIn, and professional email</span></div>
        <div class="command-item" data-reveal><code>fetch</code><span>Quick system-style profile</span></div>
        <div class="command-item" data-reveal><code>theme &lt;name&gt;</code><span>Switch the terminal color scheme</span></div>
        <div class="command-item" data-reveal><code>clear</code><span>Clear the current terminal session</span></div>
      </div>
      <footer class="response-footer" data-reveal>
        <span><kbd>Tab</kbd> autocomplete</span>
        <span><kbd>↑</kbd><kbd>↓</kbd> command history</span>
        <span><code>ls</code> · <code>cd</code> · <code>pwd</code> · <code>git log</code> · <code>ssh</code> · <code>cv</code></span>
      </footer>`, "help");
  }

  cmdAbout() {
    this.renderResponse(`
      <header class="response-header" data-reveal>
        <span class="response-prompt">$ about --me</span>
        <h2>Professional experience across web and mobile.<br><em>A clear direction toward Java backend.</em></h2>
      </header>
      <p class="about-lead" data-reveal>
        I'm a software developer with hands-on experience building and maintaining web and mobile applications. My work has involved interfaces, business rules, REST APIs, integrations, databases, infrastructure, deployments, and production maintenance.
      </p>
      <p class="about-lead about-lead--secondary" data-reveal>
        That cross-stack foundation now supports my main professional direction: backend development with Java and Spring Boot, with an emphasis on API design, software architecture, testing, SQL, and maintainable code.
      </p>
      <div class="about-facts">
        <div class="fact" data-reveal><span class="fact-label">location</span><strong>Crato, Ceará, Brazil</strong></div>
        <div class="fact fact--primary" data-reveal><span class="fact-label">current focus</span><strong>Java · Spring Boot · Backend</strong></div>
        <div class="fact" data-reveal><span class="fact-label">professional base</span><strong>PHP/Laravel · Flutter/Dart</strong></div>
        <div class="fact" data-reveal><span class="fact-label">core interests</span><strong>REST APIs · Architecture · Databases</strong></div>
      </div>`, "about");
  }

  cmdExperience() {
    this.renderResponse(`
      <header class="response-header" data-reveal>
        <span class="response-prompt">$ experience --professional</span>
        <h2>Experience that transfers directly to backend engineering</h2>
        <p>Production work across application layers, languages, and delivery environments.</p>
      </header>
      <div class="timeline-list">
        <article class="timeline-item" data-reveal>
          <div class="timeline-marker" aria-hidden="true"></div>
          <div class="timeline-body">
            <div class="timeline-heading"><div><h3>Full Stack Mobile &amp; Web Developer</h3><p>Eres Informática</p></div><span>Professional experience</span></div>
            <ul class="detail-list">
              <li>Develop and maintain web applications with PHP/Laravel and mobile applications with Flutter/Dart.</li>
              <li>Implement REST APIs, system integrations, business rules, and SQL/MySQL data access.</li>
              <li>Maintain and evolve existing Delphi systems, applying Java and Kotlin when relevant to project needs.</li>
              <li>Work with Git, Docker, Linux, deployment, and infrastructure using tools such as Coolify and Hostinger.</li>
              <li>Apply SOLID principles, code organization, and application architecture to production systems.</li>
            </ul>
            <div class="tag-list"><span>PHP</span><span>Laravel</span><span>Flutter</span><span>Dart</span><span>Delphi</span><span>MySQL</span><span>Docker</span><span>Linux</span></div>
          </div>
        </article>
        <article class="timeline-item" data-reveal>
          <div class="timeline-marker" aria-hidden="true"></div>
          <div class="timeline-body">
            <div class="timeline-heading"><div><h3>Web Developer</h3><p>NexTI / UniFAP</p></div><span>Professional experience</span></div>
            <ul class="detail-list">
              <li>Contributed to an internship management system using Python and Django.</li>
              <li>Implemented functionality, business rules, APIs, database access, maintenance, and system evolution.</li>
              <li>Built backend endpoints for a medicine donation/disposal project using Go and Gin.</li>
              <li>Worked with REST APIs, JSON payloads, data integration, and backend business logic across different ecosystems.</li>
            </ul>
            <div class="tag-list"><span>Python</span><span>Django</span><span>Go</span><span>Gin</span><span>REST APIs</span><span>JSON</span><span>Databases</span></div>
          </div>
        </article>
      </div>
      <footer class="response-footer" data-reveal>Current direction: applying this production experience to Java and Spring Boot backend development.</footer>`, "experience");
  }

  cmdSkills() {
    const groups = [
      ["backend", [["Java", true], ["Spring Boot", true], ["PHP"], ["Laravel"], ["Python"], ["Django"], ["Go"], ["Gin"], ["Kotlin"]]],
      ["mobile", [["Flutter"], ["Dart"]]],
      ["databases", [["PostgreSQL", true], ["SQL", true], ["MySQL"], ["MongoDB"]]],
      ["infra / devops", [["Docker", true], ["Linux"], ["Git"], ["Coolify"], ["Hostinger"]]],
      ["engineering", [["REST APIs", true], ["OOP"], ["SOLID"], ["Clean Architecture"], ["Automated Testing"], ["Software Architecture"]]],
    ];
    const stack = groups.map(([name, skills]) => `
      <div class="stack-group" data-reveal>
        <span class="stack-label">${name}</span>
        <div class="tag-list">${skills.map(([skill, primary]) => `<span${primary ? ' class="tag--primary"' : ""}>${skill}</span>`).join("")}</div>
      </div>`).join("");

    this.renderResponse(`
      <header class="response-header" data-reveal>
        <span class="response-prompt">$ skills --stack</span>
        <h2>Technical toolkit</h2>
        <p>Professional and practical experience, organized by domain. Highlighted items represent my current backend focus.</p>
      </header>
      <div class="stack-list">${stack}</div>
      <footer class="response-footer" data-reveal>Primary direction: Java · Spring Boot · REST APIs · PostgreSQL / SQL · Docker</footer>`, "skills");
  }

  cmdProjects() {
    this.renderResponse(`
      <header class="response-header" data-reveal>
        <span class="response-prompt">$ projects --featured</span>
        <h2>Java backend projects</h2>
        <p>Selected public repositories reviewed from their source structure and documentation.</p>
      </header>
      <div class="project-list">
        <article class="project-card project-card--featured" data-reveal>
          <div class="project-topline"><span class="project-number">01 / FEATURED</span><span class="project-kind">Full Stack</span></div>
          <div class="project-body">
            <h3>Task Manager</h3>
            <p class="project-summary">A secure task management application for creating, organizing, filtering, and tracking work through a Spring Boot REST API and an Angular interface.</p>
            <ul class="detail-list project-highlights">
              <li>Layered backend with controllers, services, repositories, DTOs, and MapStruct mapping.</li>
              <li>JWT authentication, Spring Security, task ownership, validation, filtering, and pagination.</li>
              <li>PostgreSQL persistence with Spring Data JPA and Flyway database migrations.</li>
              <li>JUnit/Mockito test suites plus Docker and Docker Compose configuration.</li>
              <li>Angular 17 frontend with route guards, token interceptor, services, reusable components, and tests.</li>
            </ul>
            <div class="tag-list"><span class="tag--primary">Java 21</span><span class="tag--primary">Spring Boot</span><span class="tag--primary">REST API</span><span class="tag--primary">PostgreSQL</span><span>Angular 17</span><span>JWT</span><span>Flyway</span><span>Docker</span><span>JUnit</span></div>
            <div class="project-links">
              <a href="https://github.com/nun-es/api-task" target="_blank" rel="noopener noreferrer">Backend repository <span aria-hidden="true">↗</span></a>
              <a href="https://github.com/nun-es/front-task" target="_blank" rel="noopener noreferrer">Frontend repository <span aria-hidden="true">↗</span></a>
            </div>
            <figure class="project-preview">
              <img src="https://github.com/user-attachments/assets/57d48a83-5e71-4a44-b204-08d978b096c9" alt="Task Manager dashboard with task filters, search, completion status, and add-task controls" loading="lazy" decoding="async">
            </figure>
          </div>
        </article>
        <article class="project-card project-card--featured" data-reveal>
          <div class="project-topline"><span class="project-number">02 / FEATURED</span><span class="project-kind">Backend API</span></div>
          <div class="project-body">
            <h3>Rent Management API</h3>
            <p class="project-summary">A REST API that models the property rental lifecycle across owners, tenants, properties, contracts, and monthly payments.</p>
            <ul class="detail-list project-highlights">
              <li>Business rules cover contract lifecycle, property availability, installment generation, and payment confirmation.</li>
              <li>Layered controllers, services, repositories, entities, DTOs, and MapStruct mappers.</li>
              <li>PostgreSQL persistence with JPA/Hibernate and versioned Flyway migrations.</li>
              <li>Hypermedia responses with HATEOAS and interactive documentation with OpenAPI/Swagger.</li>
              <li>Service-level tests implemented with JUnit and Mockito.</li>
            </ul>
            <div class="tag-list"><span class="tag--primary">Java 21</span><span class="tag--primary">Spring Boot 3</span><span class="tag--primary">REST API</span><span class="tag--primary">PostgreSQL</span><span>JPA</span><span>HATEOAS</span><span>OpenAPI</span><span>Flyway</span><span>JUnit</span></div>
            <div class="project-links"><a href="https://github.com/nun-es/rent-api" target="_blank" rel="noopener noreferrer">View repository <span aria-hidden="true">↗</span></a></div>
          </div>
        </article>
        <article class="project-card project-card--compact" data-reveal>
          <div class="project-topline"><span class="project-number">03</span><span class="project-kind">Backend API</span></div>
          <div class="project-body">
            <h3>Coffee API</h3>
            <p class="project-summary">A Spring Boot REST API for users, coffee catalog data, and purchases, with stock and account-balance business rules.</p>
            <div class="tag-list"><span class="tag--primary">Java</span><span class="tag--primary">Spring Boot</span><span class="tag--primary">PostgreSQL</span><span>JPA</span><span>MapStruct</span><span>Maven</span></div>
            <div class="project-links"><a href="https://github.com/nun-es/coffee-api" target="_blank" rel="noopener noreferrer">View repository <span aria-hidden="true">↗</span></a></div>
          </div>
        </article>
      </div>
      <footer class="response-footer" data-reveal>Repositories are presented as public technical projects; no live demo is claimed where none was verified.</footer>`, "projects");
  }

  cmdEducation() {
    this.renderResponse(`
      <header class="response-header" data-reveal>
        <span class="response-prompt">$ education</span>
        <h2>Information Systems</h2>
        <p>Centro Universitário Paraíso · 2024–2026 · Near completion</p>
      </header>
      <div class="education-body" data-reveal>
        <p>The degree supports my professional foundation in software development, systems analysis, application architecture, and problem solving.</p>
        <div class="achievement-inline"><span>Achievement</span><strong>2nd Place — UNIFAP Internal Competition</strong></div>
      </div>`, "education");
  }

  cmdCertifications() {
    this.renderResponse(`
      <header class="response-header" data-reveal>
        <span class="response-prompt">$ certifications --relevant</span>
        <h2>Continuous backend development</h2>
        <p>Java and Spring learning receive priority while complementary technologies remain part of the journey.</p>
      </header>
      <div class="certification-list">
        <article class="certification-item certification-item--primary" data-reveal><span>Rocketseat</span><h3>Microservices with Spring Cloud</h3><p>Java · Spring · Spring Boot · Spring Cloud · Microservices · Distributed architecture</p></article>
        <article class="certification-item certification-item--primary" data-reveal><span>DIO</span><h3>GFT Start #7 — Java</h3><p>Java development track</p></article>
        <article class="certification-item certification-item--primary" data-reveal><span>Udemy</span><h3>Complete Java — Object-Oriented Programming + Projects</h3><p>Java · OOP · Practical projects</p></article>
        <article class="certification-item" data-reveal><span>Alura</span><h3>Flutter: NFC Integrations</h3><p>Flutter · Mobile integrations · NFC</p></article>
        <article class="certification-item" data-reveal><span>Udemy</span><h3>Golang with a Complete Application</h3><p>Go · Backend development</p></article>
      </div>`, "certifications");
  }

  cmdAchievements() {
    this.renderResponse(`
      <header class="response-header" data-reveal>
        <span class="response-prompt">$ achievements</span>
        <h2>Academic achievement</h2>
      </header>
      <div class="achievement-card" data-reveal><span class="achievement-rank">02</span><div><h3>2nd Place</h3><p>UNIFAP Internal Competition</p></div></div>`, "achievements");
  }

  cmdFetch() {
    const totalSeconds = Math.floor((Date.now() - this.pageLoadTime) / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const uptime = minutes ? `${minutes}m ${totalSeconds % 60}s` : `${totalSeconds}s`;
    const info = `igor@portfolio\n────────────────────────────────\nRole       Software Developer\nFocus      Java & Spring Boot Backend\nCore       REST APIs · SQL · PostgreSQL\nDelivery   Docker · Linux · Git\nExperience PHP/Laravel · Flutter/Dart\nTheme      ${THEMES[this.currentTheme].name}\nUptime     ${uptime}\nViewport   ${window.innerWidth} × ${window.innerHeight}\nLocation   Crato · CE · Brazil`;

    this.typeOutput(info);
  }

  cmdTheme(themeName) {
    if (!themeName || themeName === "help") {
      const list = Object.entries(THEMES)
        .map(([key, theme]) => `  ◉ ${key.padEnd(9)} ${theme.name}${key === this.currentTheme ? "  [active]" : ""}`)
        .join("\n");
      this.typeOutput(`AVAILABLE THEMES\n────────────────────\n${list}\n\nUsage: theme <name>`);
      return;
    }

    if (!THEMES[themeName]) {
      this.typeOutput(`theme not found: ${themeName}\nUse "theme" to see the available options.`, "error");
      return;
    }

    this.applyTheme(themeName);
    this.typeOutput(`✓ ${THEMES[themeName].name} theme applied.`, "success");
  }

  applyTheme(themeName) {
    this.currentTheme = themeName;
    document.body.classList.remove(...Object.keys(THEMES).map((name) => `theme-${name}`));
    document.body.classList.add(`theme-${themeName}`);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEMES[themeName].browserColor);
    try {
      localStorage.setItem("terminalTheme", themeName);
    } catch (_) {
      // The theme still works when browser storage is unavailable.
    }
  }

  loadTheme() {
    let savedTheme = "ubuntu";
    try {
      savedTheme = localStorage.getItem("terminalTheme") || savedTheme;
    } catch (_) {
      // Use the default theme when localStorage is unavailable.
    }
    this.applyTheme(THEMES[savedTheme] ? savedTheme : "ubuntu");
  }

  cmdClear() {
    this.typingTimers.forEach((timer) => window.clearInterval(timer));
    this.typingTimers.clear();
    this.content.replaceChildren();
    this.scrollToBottom();
  }

  cmdLs(args) {
    const items = this.fileSystem[this.currentPath];
    if (!items) {
      this.typeOutput(`ls: cannot access '${this.currentPath}'`, "error");
      return;
    }
    if (!items.length) {
      this.typeOutput("(empty directory)");
      return;
    }

    if (args && args !== "-la") {
      this.typeOutput(`ls: invalid option: ${args}\nSupported options: ls, ls -la`, "error");
      return;
    }

    if (args === "-la") {
      const rows = items.map((item) => {
        const path = this.joinPath(this.currentPath, item);
        const isDirectory = Object.hasOwn(this.fileSystem, path);
        return `${isDirectory ? "drwxr-xr-x" : "-rw-r--r--"}  igornunes  ${item}${isDirectory ? "/" : ""}`;
      });
      this.typeOutput(`total ${items.length + 2}\ndrwxr-xr-x  igornunes  ./\ndrwxr-xr-x  igornunes  ../\n${rows.join("\n")}`);
    } else {
      const rows = items.map((item) => {
        const isDirectory = Object.hasOwn(this.fileSystem, this.joinPath(this.currentPath, item));
        return `${isDirectory ? "▸" : "·"} ${item}${isDirectory ? "/" : ""}`;
      });
      this.typeOutput(rows.join("\n"));
    }
  }

  cmdCd(target) {
    const destination = target || this.homeDir;
    const nextPath = this.resolvePath(destination);
    if (!Object.hasOwn(this.fileSystem, nextPath)) {
      this.typeOutput(`cd: directory not found: ${destination}`, "error");
      return;
    }
    this.currentPath = nextPath;
    this.updatePrompt();
  }

  resolvePath(target) {
    if (target === "~") return this.homeDir;
    const base = target.startsWith("/") ? [] : this.currentPath.split("/").filter(Boolean);
    const relativeTarget = target.startsWith("/") ? target.slice(1) : target;
    const parts = relativeTarget.split("/").filter(Boolean);
    for (const part of parts) {
      if (part === ".") continue;
      if (part === "..") base.pop();
      else base.push(part);
    }
    return `/${base.join("/")}` || "/";
  }

  joinPath(base, item) {
    return base === "/" ? `/${item}` : `${base}/${item}`;
  }

  displayPath() {
    return this.currentPath.startsWith(this.homeDir)
      ? `~${this.currentPath.slice(this.homeDir.length)}`
      : this.currentPath;
  }

  updatePrompt() {
    this.livePrompt.textContent = `igornunes@portfolio:${this.displayPath()}$`;
    document.querySelector(".terminal-title").textContent = `igornunes@portfolio: ${this.displayPath()}`;
  }

  cmdSsh(network) {
    if (!this.socialNetworks[network]) {
      this.typeOutput(`usage: ssh <github|linkedin>`, "error");
      return;
    }
    this.typeOutput(`◇ resolving ${network}...\n◇ authenticating public key...\n✓ connection established; opening profile.`, "success");
    const externalWindow = window.open(this.socialNetworks[network], "_blank", "noopener,noreferrer");
    if (externalWindow) externalWindow.opener = null;
  }

  cmdGit(subcommand) {
    if (subcommand !== "log") {
      this.typeOutput('usage: git log', "error");
      return;
    }
    this.cmdExperience();
  }

  cmdContact() {
    this.renderResponse(`
      <header class="response-header" data-reveal>
        <span class="response-prompt">$ contact</span>
        <h2>Let's talk about software and backend opportunities</h2>
        <p>Professional channels for recruiting, collaboration, and technical conversations.</p>
      </header>
      <div class="contact-list">
        <a href="https://www.linkedin.com/in/igor-nunes-1392782b4/" target="_blank" rel="noopener noreferrer" data-reveal><span>LinkedIn</span><strong>Professional profile</strong><b aria-hidden="true">↗</b></a>
        <a href="https://github.com/nun-es" target="_blank" rel="noopener noreferrer" data-reveal><span>GitHub</span><strong>Public repositories</strong><b aria-hidden="true">↗</b></a>
        <a href="mailto:${this.email}" data-reveal><span>Email</span><strong>${this.email}</strong><b aria-hidden="true">↗</b></a>
      </div>`, "contact");
  }

  cmdCv() {
    this.typeOutput(`A résumé file is not currently available in this portfolio.\nPlease use LinkedIn or email ${this.email} to request the latest version.`);
  }

  cmdSudo(args) {
    if (this.sudoLocked) {
      this.typeOutput("sudo: access locked after 3 attempts.", "error");
      return;
    }
    if (args !== "-i" && args !== "su") {
      this.typeOutput('usage: sudo -i', "error");
      return;
    }

    const password = window.prompt("[sudo] password for igornunes (hint: linux):");
    if (password === null) return;
    if (["linux", "1337", "igornunes"].includes(password)) {
      this.sudoAttempts = 0;
      this.applyTheme("matrix");
      this.typeOutput(String.raw`
╔════════════════════════════════════════╗
║  ACCESS GRANTED                       ║
║  secret layer unlocked_               ║
║                                        ║
║  $ whoami                              ║
║  someone who learns by building       ║
╚════════════════════════════════════════╝`, "success");
      return;
    }

    this.sudoAttempts += 1;
    this.sudoLocked = this.sudoAttempts >= 3;
    this.typeOutput(this.sudoLocked ? "sudo: 3 incorrect attempts; access locked." : "sudo: incorrect password.", "error");
  }

  scrollToBottom() {
    requestAnimationFrame(() => {
      this.content.scrollTop = this.content.scrollHeight;
    });
  }
}

document.addEventListener("DOMContentLoaded", () => new Terminal());
