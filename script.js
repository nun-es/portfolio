/* ========================================
   LÓGICA DO TERMINAL - VANILLA JS
   ======================================== */

/**
 * SISTEMA DE LAYOUT INOVADOR - Múltiplos estilos elegantes para terminal
 * Escolha: 'classic', 'gradient', 'minimal', 'modern', 'modern-split'
 */

function gerarLayout(titulo, conteudo, estilo = "modern") {
  const linhas = conteudo.split("\n");
  const larguraMax = Math.max(...linhas.map((l) => l.length), titulo.length);
  const largura = larguraMax + 4;

  switch (estilo) {
    case "gradient":
      return gerarLayoutGradient(titulo, conteudo, largura);
    case "minimal":
      return gerarLayoutMinimal(titulo, conteudo, largura);
    case "modern":
      return gerarLayoutModern(titulo, conteudo, largura);
    case "modern-split":
      return gerarLayoutModernSplit(titulo, conteudo, largura);
    case "professional":
      return gerarLayoutProfessional(titulo, conteudo, largura);
    default:
      return gerarLayoutClassic(titulo, conteudo, largura);
  }
}

/**
 * Layout CLASSIC: Mantém compatibilidade com versão anterior
 */
function gerarLayoutClassic(titulo, conteudo, largura) {
  const linhas = conteudo.split("\n");
  const canto_tl = "╭";
  const canto_tr = "╮";
  const canto_bl = "╰";
  const canto_br = "╯";
  const h_line = "─";
  const v_line = "│";

  let resultado = "";
  resultado += canto_tl + h_line.repeat(largura - 2) + canto_tr + "\n";

  if (titulo) {
    const tituloFormatado = titulo.padEnd(largura - 2);
    resultado += v_line + tituloFormatado + v_line + "\n";
    resultado += v_line + h_line.repeat(largura - 2) + v_line + "\n";
  }

  for (const linha of linhas) {
    const linhaFormatada = (" " + linha).padEnd(largura - 1) + " ";
    resultado += v_line + linhaFormatada + v_line + "\n";
  }

  resultado += canto_bl + h_line.repeat(largura - 2) + canto_br;
  return resultado;
}

/**
 * Layout GRADIENT: Barra colorida no topo com conteúdo fluído
 */
function gerarLayoutGradient(titulo, conteudo, largura) {
  let resultado = "";

  // Barra de gradient com caracteres progressivos
  const gradientChars = ["░", "▒", "▓", "█"];
  const barra = gradientChars
    .map((c) => c.repeat(Math.floor(largura / 4)))
    .join("");

  resultado += barra.substring(0, largura - 2) + "\n";
  resultado += "█ " + titulo.padEnd(largura - 4) + " █\n";
  resultado += barra.substring(0, largura - 2) + "\n";
  resultado += "\n";

  // Conteúdo com espaçamento elegante
  for (const linha of conteudo.split("\n")) {
    resultado += "  " + linha + "\n";
  }

  resultado += "\n" + "▔".repeat(largura - 2);
  return resultado;
}

/**
 * Layout MINIMAL: Sem bordas, apenas separadores elegantes
 */
function gerarLayoutMinimal(titulo, conteudo, largura) {
  let resultado = "";

  // Título simples mas elegante
  resultado += "  ▸ " + titulo + "\n";
  resultado += "  " + "─".repeat(titulo.length + 2) + "\n";
  resultado += "\n";

  // Conteúdo com indentação suave
  for (const linha of conteudo.split("\n")) {
    resultado += "  " + linha + "\n";
  }

  resultado += "\n  " + "⋯ ".repeat(Math.floor((largura - 4) / 2));
  return resultado;
}

/**
 * Layout MODERN: Painéis com cantos arredondados e divisores
 */
function gerarLayoutModern(titulo, conteudo, largura) {
  let resultado = "";

  // Top bar decorativo
  resultado += "  ┏" + "━".repeat(largura - 4) + "┓\n";
  resultado += "  ┃ " + titulo.padEnd(largura - 5) + " ┃\n";
  resultado += "  ┣" + "━".repeat(largura - 4) + "┫\n";

  // Conteúdo com linhas laterais
  for (const linha of conteudo.split("\n")) {
    const linhaFormatada = (" " + linha).padEnd(largura - 3) + " ";
    resultado += "  ┃ " + linhaFormatada + "┃\n";
  }

  resultado += "  ┗" + "━".repeat(largura - 4) + "┛";
  return resultado;
}

/**
 * Layout MODERN-SPLIT: Duas colunas com divisor central
 */
function gerarLayoutModernSplit(titulo, conteudo, largura) {
  const linhas = conteudo.split("\n");
  const divisor = Math.floor(linhas.length / 2);

  let resultado = "";

  // Header completo
  resultado += "  ╔" + "═".repeat(largura - 4) + "╗\n";
  resultado += "  ║ " + titulo.padEnd(largura - 5) + " ║\n";
  resultado += "  ╠" + "═".repeat(largura - 4) + "╣\n";

  // Renderizar em split
  for (let i = 0; i < Math.max(divisor, linhas.length - divisor); i++) {
    const esq = linhas[i] || "";
    const dir = linhas[divisor + i] || "";
    const metade = Math.floor((largura - 6) / 2);

    const esqFormatado = (" " + esq).padEnd(metade);
    const dirFormatado = (" " + dir).padEnd(metade);

    resultado += "  ║" + esqFormatado + "║" + dirFormatado + "║\n";
  }

  resultado += "  ╚" + "═".repeat(largura - 4) + "╝";
  return resultado;
}

/**
 * Layout PROFESSIONAL: Estilo neofetch/professional system info
 */
function gerarLayoutProfessional(titulo, conteudo, largura) {
  let resultado = "";

  // Header decorativo tipo "== SECTION =="
  const padding = Math.floor((largura - titulo.length - 6) / 2);
  resultado +=
    "  " +
    "═".repeat(padding) +
    "  " +
    titulo +
    "  " +
    "═".repeat(padding) +
    "\n\n";

  // Conteúdo com bullet points elegantes
  for (const linha of conteudo.split("\n")) {
    if (linha.trim().length === 0) {
      resultado += "\n";
    } else if (linha.includes("[")) {
      // Linhas com status (já formatadas)
      resultado += "    " + linha + "\n";
    } else {
      // Outras linhas
      resultado += "    ► " + linha + "\n";
    }
  }

  resultado += "\n" + "  " + "═".repeat(largura - 4);
  return resultado;
}

/**
 * Função legada - redireciona para novo sistema
 */
function gerarMoldura(titulo, conteudo, autoWrap = true) {
  return gerarLayout(titulo, conteudo, "modern");
}

/**
 * Logos ASCII dos Sistemas Operacionais (Tema-Dinâmicos)
 */
const OS_LOGOS = {
  ubuntu: `
    ___
    \\u| \\u|
     \\u| \\u|
  `,
  arch: `
    /\\
   /  \\
  /    \\
  `,
  matrix: `
    [  ]
    [ ]
    []
  `,
  dracula: `
    /  \\
   { oo }
    \\ u /
  `,
};

/**
 * Personalidades ASCII por Tema
 */
const PERSONALITIES = {
  ubuntu: {
    name: "Ubuntu",
    ascii: `
    _______
   / O   O \\
  |    L    |
   \\ \\___/ /
    \\_____/
  `,
  },
  arch: {
    name: "Arch Linux",
    ascii: `
    ^____^
     ^   ^
      ^_^
    `,
  },
  matrix: {
    name: "Matrix",
    ascii: `
    |||
    |||
    |||
    `,
  },
  dracula: {
    name: "Dracula",
    ascii: `
    /\\___/\\
    (     )
    (  o  )
    (     )
    `,
  },
};

/**
 * Objeto com definição de temas disponíveis
 */
const THEMES = {
  ubuntu: {
    name: "Ubuntu",
    colors: {
      "--bg-color": "#300a24",
      "--text-color": "#ffffff",
      "--prompt-color": "#df4814",
      "--suggestion-color": "#888888",
      "--header-bg-start": "#2d0a22",
      "--header-border": "rgba(255, 165, 0, 0.2)",
      "--secondary-color": "#ffa500",
    },
  },
  arch: {
    name: "Arch Linux",
    colors: {
      "--bg-color": "#0f1419",
      "--text-color": "#e6e1cf",
      "--prompt-color": "#1793d1",
      "--suggestion-color": "#5c6773",
      "--header-bg-start": "#0a0e14",
      "--header-border": "rgba(23, 147, 209, 0.2)",
      "--secondary-color": "#1793d1",
    },
  },
  matrix: {
    name: "Matrix",
    colors: {
      "--bg-color": "#000000",
      "--text-color": "#00ff41",
      "--prompt-color": "#008f11",
      "--suggestion-color": "#003b00",
      "--header-bg-start": "#000000",
      "--header-border": "rgba(0, 255, 65, 0.2)",
      "--secondary-color": "#00ff41",
    },
  },
  dracula: {
    name: "Dracula",
    colors: {
      "--bg-color": "#282a36",
      "--text-color": "#f8f8f2",
      "--prompt-color": "#ff79c6",
      "--suggestion-color": "#6272a4",
      "--header-bg-start": "#21222c",
      "--header-border": "rgba(255, 121, 198, 0.2)",
      "--secondary-color": "#ff79c6",
    },
  },
};

/**
 * Classe Terminal - Gerencia toda a lógica do terminal
 */
class Terminal {
  constructor() {
    this.terminalContent = document.getElementById("terminalContent");
    this.commandInput = document.getElementById("commandInput");
    this.commandSuggestion = document.getElementById("commandSuggestion");
    this.commandHistory = [];
    this.historyIndex = -1;
    this.currentSuggestion = null; // Armazena a sugestão completa para Tab
    this.pageLoadTime = Date.now(); // Momento que a página foi carregada
    this.currentTheme = "ubuntu"; // Tema atual

    // Sistema de arquivos fictício
    this.fileSystem = {
      "/": {
        type: "dir",
        contents: ["home", "usr", "var", "etc"],
      },
      "/home": {
        type: "dir",
        contents: ["igornunes"],
      },
      "/home/igornunes": {
        type: "dir",
        contents: ["projetos", "documentos", "downloads"],
      },
      "/home/igornunes/projetos": {
        type: "dir",
        contents: ["power-sales-2", "barbershop-saas", "portfolio-website"],
      },
      "/home/igornunes/documentos": {
        type: "dir",
        contents: ["cv.pdf", "certificados"],
      },
      "/home/igornunes/downloads": {
        type: "dir",
        contents: [],
      },
      "/usr": {
        type: "dir",
        contents: ["bin", "local"],
      },
      "/var": {
        type: "dir",
        contents: ["log", "cache"],
      },
    };

    this.currentPath = "/home/igornunes"; // Diretório atual
    this.homeDir = "/home/igornunes"; // Diretório home

    // Social networks para SSH
    this.socialNetworks = {
      github: "https://github.com/nun-es",
      linkedin: "https://www.linkedin.com/in/igor-nunes-1392782b4/",
    };

    // Lista de comandos disponíveis
    this.availableCommands = [
      "help",
      "about",
      "skills",
      "projetos",
      "fetch",
      "theme",
      "clear",
      "ls",
      "cd",
      "pwd",
      "ssh",
      "git",
      "cv",
      "whoami",
      "sudo",
    ];

    // Estado para controlar modo sudo
    this.sudoMode = false;
    this.sudoAttempts = 0;
    this.sudoLocked = false;

    // Carrega o tema salvo do localStorage
    this.loadTheme();

    // Inicializa os event listeners
    this.initEventListeners();

    // Focus no input quando clica no terminal
    this.terminalContent.addEventListener("click", () => {
      this.commandInput.focus();
    });
  }

  /**
   * Inicializa todos os event listeners
   */
  initEventListeners() {
    // Enter to execute command
    this.commandInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        this.executeCommand();
      }
      // Arrow keys to navigate history
      else if (e.key === "ArrowUp") {
        e.preventDefault();
        this.navigateHistory("up");
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        this.navigateHistory("down");
      }
      // Tab to accept suggestion
      else if (e.key === "Tab") {
        e.preventDefault();
        this.acceptSuggestion();
      }
    });

    // Input to update suggestions in real time
    this.commandInput.addEventListener("input", () => {
      this.updateSuggestion();
    });
  }

  /**
   * Update visual suggestion based on typed text
   * Implements ghost text like zsh-autosuggestions
   */
  updateSuggestion() {
    const input = this.commandInput.value;
    const inputLower = input.toLowerCase();

    // Clear suggestion if no input
    if (!inputLower) {
      this.commandSuggestion.innerHTML = "";
      return;
    }

    // Store complete suggestion to use in Tab
    this.currentSuggestion = null;
    let suggestionText = null;
    let restLength = 0;

    // First, try to find a command that starts with typed text
    let suggestion = this.availableCommands.find((cmd) =>
      cmd.startsWith(inputLower),
    );

    // If found simple command suggestion
    if (suggestion) {
      const rest = suggestion.slice(inputLower.length);
      this.currentSuggestion = suggestion;
      suggestionText = rest;
      restLength = rest.length;
    }

    // Try to suggest arguments for specific commands
    if (!suggestionText && inputLower.startsWith("cd ")) {
      const currentDirContents =
        this.fileSystem[this.currentPath]?.contents || [];
      if (currentDirContents.length > 0) {
        const typed = inputLower.slice(3);
        const match = currentDirContents.find((d) => d.startsWith(typed));
        if (match) {
          this.currentSuggestion = input.slice(0, 3) + match;
          suggestionText = match.slice(typed.length);
          restLength = suggestionText.length;
        }
      }
    }

    if (!suggestionText && inputLower.startsWith("ssh ")) {
      const typed = inputLower.slice(4);
      const networks = Object.keys(this.socialNetworks);
      const match = networks.find((n) => n.startsWith(typed));
      if (match) {
        this.currentSuggestion = input.slice(0, 4) + match;
        suggestionText = match.slice(typed.length);
        restLength = suggestionText.length;
      }
    }

    if (!suggestionText && inputLower.startsWith("git ")) {
      const typed = inputLower.slice(4);
      const subcommands = ["log"];
      const match = subcommands.find((s) => s.startsWith(typed));
      if (match) {
        this.currentSuggestion = input.slice(0, 4) + match;
        suggestionText = match.slice(typed.length);
        restLength = suggestionText.length;
      }
    }

    if (!suggestionText && inputLower.startsWith("theme ")) {
      const typed = inputLower.slice(6);
      const themes = Object.keys(THEMES);
      const match = themes.find((t) => t.startsWith(typed));
      if (match) {
        this.currentSuggestion = input.slice(0, 6) + match;
        suggestionText = match.slice(typed.length);
        restLength = suggestionText.length;
      }
    }

    // Render ghost text (only the suggested part in gray)
    if (suggestionText) {
      this.commandSuggestion.innerHTML = `<span class="ghost-text">${this.escapeHtml(suggestionText)}</span>`;
      // Add padding for correct cursor positioning
      this.commandSuggestion.style.marginLeft = `${this.getTextWidth(input)}px`;
    } else {
      // If no suggestion found, clear
      this.commandSuggestion.innerHTML = "";
      this.currentSuggestion = null;
    }
  }

  /**
   * Calculate text width in pixels to position ghost text
   */
  getTextWidth(text) {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");
    context.font = window.getComputedStyle(this.commandInput).font;
    return context.measureText(text).width;
  }

  /**
   * Escape special HTML characters
   */
  escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  /**
   * Accept current suggestion (called when pressing Tab)
   */
  acceptSuggestion() {
    if (this.currentSuggestion) {
      // Transfer complete suggestion to input
      this.commandInput.value = this.currentSuggestion;
      // Update suggestion (which will be cleared)
      this.updateSuggestion();
      // Move cursor to end
      this.commandInput.focus();
    }
  }

  /**
   * Navigate through command history
   */
  navigateHistory(direction) {
    const historyLength = this.commandHistory.length;

    if (historyLength === 0) return;

    if (direction === "up") {
      this.historyIndex = Math.min(this.historyIndex + 1, historyLength - 1);
    } else if (direction === "down") {
      this.historyIndex = Math.max(this.historyIndex - 1, -1);
    }

    if (this.historyIndex === -1) {
      this.commandInput.value = "";
    } else {
      this.commandInput.value = this.commandHistory[this.historyIndex];
    }

    // Update suggestion after navigating history
    this.updateSuggestion();
  }

  /**
   * Execute typed command
   */
  executeCommand() {
    const command = this.commandInput.value.trim();

    // If command is empty, just render the prompt
    if (command === "") {
      this.displayCommand("");
      return;
    }

    // Add to history
    this.commandHistory.unshift(command);
    this.historyIndex = -1;

    // Display typed command
    this.displayCommand(command);

    // Process command
    const output = this.processCommand(command);

    // Clear input and suggestion
    this.commandInput.value = "";
    this.commandSuggestion.textContent = "";
  }

  /**
   * Display command in screen history
   */
  displayCommand(command) {
    const commandLine = document.createElement("div");
    commandLine.className = "command-line";

    const inputDisplay = document.createElement("div");
    inputDisplay.className = "command-input-display";

    const prompt = document.createElement("span");
    prompt.className = "command-prompt";

    // Format path for prompt (e.g., ~/projects$)
    let displayPath = this.currentPath;
    if (this.currentPath.startsWith(this.homeDir)) {
      displayPath = "~" + this.currentPath.slice(this.homeDir.length);
    }
    if (displayPath === "~") {
      displayPath = "~";
    }

    prompt.textContent = `igornunes@portfolio:${displayPath}$ `;

    const commandText = document.createElement("span");
    commandText.className = "command-text";
    commandText.textContent = command;

    inputDisplay.appendChild(prompt);
    inputDisplay.appendChild(commandText);
    commandLine.appendChild(inputDisplay);

    this.terminalContent.appendChild(commandLine);

    // Scroll to end
    this.scrollToBottom();

    return commandLine;
  }

  /**
   * Process typed command
   */
  processCommand(command) {
    const cmd = command.toLowerCase().trim();

    // Map available commands
    switch (cmd) {
      case "help":
        return this.cmdHelp();
      case "about":
        return this.cmdAbout();
      case "skills":
        return this.cmdSkills();
      case "projetos":
        return this.cmdProjetos();
      case "fetch":
        return this.cmdFetch();
      case "theme":
        return this.cmdTheme("");
      case "clear":
        return this.cmdClear();
      case "pwd":
        return this.cmdPwd();
      case "ls":
        return this.cmdLs("");
      case "cv":
        return this.cmdCv();
      case "whoami":
        return this.cmdWhoami();
      case "sudo":
        return this.cmdSudo("");
      default:
        // Check if command starts with "theme"
        if (cmd.startsWith("theme ")) {
          const themeName = cmd.slice(6).trim();
          return this.cmdTheme(themeName);
        }
        // Check if command starts with "cd"
        if (cmd.startsWith("cd ")) {
          const dirName = cmd.slice(3).trim();
          return this.cmdCd(dirName);
        }
        // Check if command starts with "ls"
        if (cmd.startsWith("ls")) {
          const args = cmd.slice(2).trim();
          return this.cmdLs(args);
        }
        // Check if command starts with "ssh"
        if (cmd.startsWith("ssh ")) {
          const network = cmd.slice(4).trim();
          return this.cmdSsh(network);
        }
        // Check if command starts with "git"
        if (cmd.startsWith("git ")) {
          const subcommand = cmd.slice(4).trim();
          return this.cmdGit(subcommand);
        }
        // Check if command starts with "sudo"
        if (cmd.startsWith("sudo ")) {
          const args = cmd.slice(5).trim();
          return this.cmdSudo(args);
        }
        return this.cmdNotFound();
    }
  }

  /**
   * Command: help
   * Display available commands
   */
  cmdHelp() {
    // [ASCII_ART_PLACEHOLDER_HELP]
    // Place your ASCII art here for the HELP section
    // Example: Book/Question Mark/Information Symbol
    // Tip: Use characters like: █ ▓ ▒ ░ ▄ ▀ ▌ ▐ ? ◆ ● ○ ◇ ┌─┐│└┘
    const asciiHelp = `
        ██╗  ██╗███████╗██╗     ██████╗ 
        ██║  ██║██╔════╝██║     ██╔══██╗
        ███████║█████╗  ██║     ██████╔╝
        ██╔══██║██╔══╝  ██║     ██╔═══╝ 
        ██║  ██║███████╗███████╗██║     
        ╚═╝  ╚═╝╚══════╝╚══════╝╚═╝     
    `;

    const output = `${asciiHelp}
  [?]  help          -> Display this command list
  [?]  about         -> Information about me
  [#]  skills        -> Technologies I master
  [*]  projects      -> My developed projects
  [!]  fetch         -> Display system information
  [*]  theme         -> Change terminal theme
  [-]  clear         -> Clear screen
  [e]  cv            -> Download your resume/curriculum
  [?]  whoami        -> Display current user information

  [*] FILE NAVIGATION:
     pwd            -> Show current directory
     ls             -> List files and directories
     ls -la         -> Detailed list
     cd <dir>       -> Change directory
     cd ..          -> Go up one level
     cd ~           -> Go to home

  [~] CONNECTIONS:
     ssh <network>  -> Connect to social network (github, linkedin)

  [*] GIT:
     git log        -> Display professional journey as commits
  
  [!] SECRET:
     sudo -i        -> Attempt to escalate privileges (has easter egg!)
     sudo su        -> Request superuser access (password protected)
  
  [i] TIPS:
     ↑ ↓  -> Navigate command history
     Tab  -> Accept suggestions (autocomplete)
     Type "theme" to see available themes

  [e] LAYOUTS:
     Each command uses a unique elegant design:
     • about     -> Professional format
     • skills    -> Professional format
     • projects  -> Professional format
     • theme     -> Professional format
`;
    this.typeOutput(output);
  }

  /**
   * Command: about
   * Present the developer
   */
  cmdAbout() {
    // [ASCII_ART_PLACEHOLDER_ABOUT]
    // Place your ASCII art here for the ABOUT ME section
    // Example: Avatar/Emoji/Symbol representing the developer
    // Tip: Use characters like: █ ▓ ▒ ░ ▄ ▀ ▌ ▐ ◆ ● ○ ◇
    const asciiAbout = `
       █████╗ ██████╗  ██████╗ ██╗   ██╗████████╗
      ██╔══██╗██╔══██╗██╔═══██╗██║   ██║╚══██╔══╝
      ███████║██████╔╝██║   ██║██║   ██║   ██║   
      ██╔══██║██╔══██╗██║   ██║██║   ██║   ██║   
      ██║  ██║██████╔╝╚██████╔╝╚██████╔╝   ██║   
      ╚═╝  ╚═╝╚═════╝  ╚═════╝  ╚═════╝    ╚═╝   
    `;

    const conteudoAbout = `${asciiAbout}
Hi! My name is Igor Nunes and I'm a
Full Stack Developer with passion
for backend and Linux.

======================================

[+] Solid experience in:
    - Development of robust applications
    - Backend systems architecture
    - Performance optimization
    - DevOps best practices

[+] Enthusiast of:
    - Linux and open-source technologies
    - Exploration of new tools
    - Code quality and efficiency
    - Impactful challenges

[e] Contact me:
    igor.nunes@example.com`;

    const moldura = gerarLayout("[*] ABOUT ME", conteudoAbout, "professional");
    this.typeOutput(moldura);
  }

  /**
   * Command: skills
   * List the technologies I master
   */
  cmdSkills() {
    // [ASCII_ART_PLACEHOLDER_SKILLS]
    // Place your ASCII art here for the SKILLS section
    // Example: Terminal/Computer/Code symbol
    // Tip: Use characters like: █ ▓ ▒ ░ ▄ ▀ ▌ ▐ ◆ ● ○ ◇ ░▒▓
    const asciiSkills = `
      ███████╗██╗  ██╗██╗██╗     ██╗     ███████╗
      ██╔════╝██║ ██╔╝██║██║     ██║     ██╔════╝
      ███████╗█████╔╝ ██║██║     ██║     ███████╗
      ╚════██║██╔═██╗ ██║██║     ██║     ╚════██║
      ███████║██║  ██╗██║███████╗███████╗███████║
      ╚══════╝╚═╝  ╚═╝╚═╝╚══════╝╚══════╝╚══════╝
    `;

    const conteudoSkills = `${asciiSkills}
[*] LANGUAGES:
    [+] Kotlin         -> Android Development
    [+] Python         -> Scripts and Automation
    [+] Java           -> Enterprise Applications
    [+] Go             -> Microservices
    [+] JavaScript     -> Web (Frontend & Backend)

[*] FRAMEWORKS & PLATFORMS:
    [#] Flutter        -> Mobile (iOS/Android)
    [#] React          -> Modern Web Interfaces
    [#] Laravel        -> PHP Applications
    [#] Spring Boot    -> Java Microservices
    [#] Node.js        -> JavaScript Backend

[*] TECHNOLOGIES:
    [~] Docker         -> Containerization & DevOps
    [~] PostgreSQL     -> Relational Database
    [~] MongoDB        -> NoSQL Database
    [~] Redis          -> Cache & Sessions
    [~] Linux          -> Systems Administration
    [~] Git            -> Version Control
    [~] REST APIs      -> Scalable API Design
    [~] AWS/GCP        -> Cloud Computing`;

    const moldura = gerarLayout(
      "[#] MY SKILLS",
      conteudoSkills,
      "professional",
    );
    this.typeOutput(moldura);
  }

  /**
   * Command: projects
   * List developed projects
   */
  cmdProjetos() {
    // [ASCII_ART_PLACEHOLDER_PROJECTS]
    // Place your ASCII art here for the PROJECTS section
    // Example: Block/Server/Box representing projects
    // Tip: Use characters like: █ ▓ ▒ ░ ▄ ▀ ▌ ▐ ◆ ● ○ ◇ ┌─┐│└┘
    const asciiProjetos = `
      ██████╗ ██████╗  ██████╗      ██╗███████╗ ██████╗████████╗███████╗
      ██╔══██╗██╔══██╗██╔═══██╗     ██║██╔════╝██╔════╝╚══██╔══╝██╔════╝
      ██████╔╝██████╔╝██║   ██║     ██║█████╗  ██║        ██║   ███████╗
      ██╔═══╝ ██╔══██╗██║   ██║██   ██║██╔══╝  ██║        ██║   ╚════██║
      ██║     ██║  ██║╚██████╔╝╚█████╔╝███████╗╚██████╗   ██║   ███████║
      ╚═╝     ╚═╝  ╚═╝ ╚═════╝  ╚════╝ ╚══════╝ ╚═════╝   ╚═╝   ╚══════╝
    `;

    const conteudoProjetos = `${asciiProjetos}
================================================================
 [1] POWER SALES 2
================================================================

Intelligent sales platform with real-time
analytics. Microservices architecture.

Stack: Java + Spring Boot | React | PostgreSQL
       Docker | Redis

[+] Real-time sales dashboard
[+] Sales pipeline management
[+] Customizable reports
[+] CRM integration

================================================================
 [2] BARBERSHOP MANAGEMENT SAAS
================================================================

Complete SaaS system for managing
barbershops with mobile app and backend.

Stack: Flutter | Laravel | MySQL | Redis
       Docker

[+] Appointment scheduling
[+] Cash control
[+] Client management and history
[+] Mobile app for queries
[+] Administrative dashboard`;

    const moldura = gerarLayout(
      "[*] MY PROJECTS",
      conteudoProjetos,
      "professional",
    );
    this.typeOutput(moldura);
  }

  /**
   * Command: fetch
   * Display system information neofetch style
   */
  cmdFetch() {
    // Calculate uptime (time since page was loaded)
    const uptimeMs = Date.now() - this.pageLoadTime;
    const uptimeSeconds = Math.floor(uptimeMs / 1000);
    const uptimeMinutes = Math.floor(uptimeSeconds / 60);
    const uptimeHours = Math.floor(uptimeMinutes / 60);

    let uptimeStr = "";
    if (uptimeHours > 0) {
      uptimeStr = `${uptimeHours}h ${uptimeMinutes % 60}m ${uptimeSeconds % 60}s`;
    } else if (uptimeMinutes > 0) {
      uptimeStr = `${uptimeMinutes}m ${uptimeSeconds % 60}s`;
    } else {
      uptimeStr = `${uptimeSeconds}s`;
    }

    // Calculate window resolution
    const width = window.innerWidth;
    const height = window.innerHeight;
    const resolution = `${width}x${height}`;

    // Refined ASCII art with HIGH DENSITY DITHERING
    // Technique: Using █ ▓ ▒ ░ ▄ ▀ ▌ ▐ to create progressive shading
    const asciiArt = `
    ▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄
    █▓░  ░░░░░░  ░▓█  
    █░▓▄▄░░░░░░▄▄▓░█  
    █░░▓░●░░░●░▓░░░█  
    █░░░▓───▒───▓░░░█  
    █░▒░░▀▀▒▒▒▀▀░░▒░█  
    █░▒░░░░░░░░░░░░▒█  
    ██░▄░░░░░░░░░▄░░██
    ▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄▄
      ██████████████
      █░░░░░░░░░░░█
      █░▓██░░▐██░░█
      █░▓██░░▓██░░█
      █░░░░░░░░░░░█
      █░░██░░▌█░░░█
      ██████████████
      █░░░░▓░░░░░░█
       ╰────👍────╯
    `;

    // Informacoes tecnicas formatadas
    const info = `igornunes@portfolio
---------------------------------------
[*] OS: Arch Linux (btw) / Ubuntu
[*] Host: Web Browser
[*] Kernel: JS Engine v8
[*] Shell: zsh (simulated)
[*] Uptime: ${uptimeStr}
[*] Packages: Spring Boot, React, Flutter
              Python, Go, Docker, PHP
[*] Resolution: ${resolution}
[*] Location: Crato, CE, Brazil
[*] Motto: "Semper Fidelis ad Codicem"`;

    // Create container element for neofetch layout
    const commandLine = document.createElement("div");
    commandLine.className = "command-line";

    const neofetchContainer = document.createElement("div");
    neofetchContainer.className = "neofetch-container";

    // ASCII Art section
    const asciiSection = document.createElement("pre");
    asciiSection.className = "neofetch-ascii";
    asciiSection.textContent = asciiArt;

    // Information section
    const infoSection = document.createElement("pre");
    infoSection.className = "neofetch-info";
    infoSection.textContent = info;

    // Assemble container
    neofetchContainer.appendChild(asciiSection);
    neofetchContainer.appendChild(infoSection);
    commandLine.appendChild(neofetchContainer);
    this.terminalContent.appendChild(commandLine);

    // Scroll to end
    this.scrollToBottom();
  }

  /**
   * Apply a theme by changing CSS variables
   * @param {string} themeName - Name of theme to apply
   */
  applyTheme(themeName) {
    if (!THEMES[themeName]) {
      return false;
    }

    const theme = THEMES[themeName];
    const root = document.documentElement;

    // Apply theme colors
    Object.keys(theme.colors).forEach((key) => {
      root.style.setProperty(key, theme.colors[key]);
    });

    // Save theme to localStorage
    localStorage.setItem("terminalTheme", themeName);
    this.currentTheme = themeName;

    return true;
  }

  /**
   * Load saved theme from localStorage
   */
  loadTheme() {
    const savedTheme = localStorage.getItem("terminalTheme") || "ubuntu";
    if (THEMES[savedTheme]) {
      this.applyTheme(savedTheme);
    }
  }

  /**
   * Command: theme
   * Allow changing terminal theme
   */
  cmdTheme(themeName) {
    if (!themeName || themeName === "help") {
      // [ASCII_ART_PLACEHOLDER_THEME]
      // Place your ASCII art here for the THEME section
      // Example: Palette/Colors/Brush
      // Tip: Use characters like: █ ▓ ▒ ░ ▄ ▀ ▌ ▐ ◆ ● ○ ◇ ◉ ◎
      const asciiTheme = `
        ████████╗██╗  ██╗███████╗███╗   ███╗███████╗
        ╚══██╔══╝██║  ██║██╔════╝████╗ ████║██╔════╝
          ██║   ███████║█████╗  ██╔████╔██║█████╗  
          ██║   ██╔══██║██╔══╝  ██║╚██╔╝██║██╔══╝  
          ██║   ██║  ██║███████╗██║ ╚═╝ ██║███████╗
          ╚═╝   ╚═╝  ╚═╝╚══════╝╚═╝     ╚═╝╚══════╝
      `;

      // List available themes
      const themeList = Object.keys(THEMES)
        .map((key) => `    [*] ${key.padEnd(12)} -> ${THEMES[key].name}`)
        .join("\n");

      const conteudoTheme = `${asciiTheme}

${themeList}

Use: theme <name> to change theme
Example: theme dracula`;

      const moldura = gerarLayout(
        "[*] AVAILABLE THEMES",
        conteudoTheme,
        "professional",
      );
      this.typeOutput(moldura);
    } else if (THEMES[themeName]) {
      // Valid theme
      this.applyTheme(themeName);
      const output = `[+] Theme changed to "${THEMES[themeName].name}" successfully!`;
      this.typeOutput(output);
    } else {
      // Theme not found
      const output = `[x] Theme "${themeName}" not found. Type "theme" or "theme help" to see available themes.`;
      this.typeOutput(output, true);
    }
  }

  /**
   * Command: clear
   * Clear terminal screen
   */
  cmdClear() {
    // [ASCII_ART_PLACEHOLDER_CLEAR]
    // Place your ASCII art here for the CLEAR animation (optional)
    // Example: Broom/Sound/Visual cleaning effect
    // Tip: Use characters like: █ ▓ ▒ ░ ▄ ▀ ▌ ▐ ◆ ● ○ ◇ ✧ ✨
    const asciiClear = `INSIRA_ASCII_ART_AQUI`; // Descomente para mostrar animacao ao limpar\n    // this.typeOutput(asciiClear);\n    \n    this.terminalContent.innerHTML = "";
  }

  /**
   * Command: pwd
   * Print Working Directory - show current directory
   */
  cmdPwd() {
    // [ASCII_ART_PLACEHOLDER_PWD]
    // Place your ASCII art here for the PWD section (Print Working Directory)
    // Example: Folder/Path/Location
    // Tip: Use characters like: █ ▓ ▒ ░ ▄ ▀ ▌ ▐ ◆ ● ○ ◇ 📁 ➜ >
    const asciiPwd = `INSIRA_ASCII_ART_AQUI → `;

    const output = `${asciiPwd}${this.currentPath}`;
    this.typeOutput(output);
  }

  /**
   * Command: ls
   * List Directory - list files and directories
   */
  cmdLs(args) {
    // [ASCII_ART_PLACEHOLDER_LS]
    // Place your ASCII art here for the LS section (List)
    // Example: Directory/Files/List
    // Tip: Use characters like: █ ▓ ▒ ░ ▄ ▀ ▌ ▐ ◆ ● ○ ◇ 📄 └─
    const asciiLs = `INSIRA_ASCII_ART_AQUI\n`;

    const dir = this.fileSystem[this.currentPath];

    if (!dir || dir.type !== "dir") {
      const output = `ls: cannot access '${this.currentPath}': Not a directory`;
      this.typeOutput(output, true);
      return;
    }

    if (dir.contents.length === 0) {
      return;
    }

    let output = asciiLs;
    if (args === "-la") {
      // Detailed format
      output = "total " + dir.contents.length + "\n";
      output +=
        "drwxr-xr-x  4 igornunes igornunes  " +
        dir.contents.length * 20 +
        " Mar 24  2026 .\n";
      output += "drwxr-xr-x  3 igornunes igornunes  4096 Mar 24  2026 ..\n";

      for (const item of dir.contents) {
        const itemPath =
          this.currentPath === "/" ? "/" + item : this.currentPath + "/" + item;
        const itemType = this.fileSystem[itemPath]?.type || "file";

        if (itemType === "dir") {
          output += `drwxr-xr-x  2 igornunes igornunes  4096 Mar 24  2026 ${item}\n`;
        } else {
          output += `-rw-r--r--  1 igornunes igornunes  1024 Mar 24  2026 ${item}\n`;
        }
      }
    } else {
      // Simple format
      output = dir.contents.join("  ");
    }

    this.typeOutput(output);
  }

  /**
   * Command: cd
   * Change Directory - navigate between directories
   */
  cmdCd(dirName) {
    if (!dirName || dirName === "~") {
      this.currentPath = this.homeDir;
      return;
    }

    if (dirName === "..") {
      // Go up one level
      const parts = this.currentPath.split("/").filter((p) => p);
      if (parts.length > 0) {
        parts.pop();
        this.currentPath = "/" + parts.join("/");
        if (this.currentPath === "/") {
          this.currentPath = "/";
        }
      }
      return;
    }

    // Try to navigate to specific directory
    let targetPath;
    if (dirName.startsWith("/")) {
      targetPath = dirName;
    } else {
      targetPath =
        this.currentPath === "/"
          ? "/" + dirName
          : this.currentPath + "/" + dirName;
    }

    if (
      this.fileSystem[targetPath] &&
      this.fileSystem[targetPath].type === "dir"
    ) {
      this.currentPath = targetPath;
    } else {
      const output = `cd: no such file or directory: ${dirName}`;
      this.typeOutput(output, true);
    }
  }

  /**
   * Command: ssh
   * Simulate SSH connection with social networks
   */
  cmdSsh(network) {
    // [ASCII_ART_PLACEHOLDER_SSH]
    // Place your ASCII art here for the SSH section
    // Example: Network/Connection/Security
    // Tip: Use characters like: █ ▓ ▒ ░ ▄ ▀ ▌ ▐ ◆ ● ○ ◇ 🔐 ↔ ≡
    const asciiSsh = `
      ███████╗███████╗██╗  ██╗
      ██╔════╝██╔════╝██║  ██║
      ███████╗███████╗███████║
      ╚════██║╚════██║██╔══██║
      ███████║███████║██║  ██║
      ╚══════╝╚══════╝╚═╝  ╚═╝
    `;

    const networkLower = network.toLowerCase();

    if (!this.socialNetworks[networkLower]) {
      const available = Object.keys(this.socialNetworks).join(", ");
      const output = `ssh: error connecting to '${network}'\nAvailable networks: ${available}`;
      this.typeOutput(output, true);
      return;
    }

    // Handshake animation
    let output = `${asciiSsh}Connecting to ${networkLower}...\n`;
    output += `SSH-2.0-OpenSSH_8.2p1 Ubuntu 4ubuntu0.5\n`;
    output += `debug1: Reading configuration data ${this.homeDir}/.ssh/config\n`;
    output += `debug1: Offering public key: ${this.homeDir}/.ssh/id_rsa\n`;
    output += `debug1: Server host key: ECDSA ${this.generateFakeKey()}\n`;
    output += `debug1: Server host key verification ok\n`;
    output += `debug1: Authentications that can continue: publickey\n`;
    output += `Authenticated to ${networkLower} using ${this.homeDir}/.ssh/id_rsa\n`;
    output += `debug1: pledge: network\n`;
    output += `\n[+] Connection established!\n`;

    this.typeOutput(output);

    // Após a animação, abre o link
    setTimeout(() => {
      window.open(this.socialNetworks[networkLower], "_blank");
    }, 2000);
  }

  /**
   * Generate a fake SSH key for display
   */
  generateFakeKey() {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let key = "";
    for (let i = 0; i < 32; i++) {
      key += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return key;
  }

  /**
   * Command: git
   * Display professional journey as Git commits
   */
  cmdGit(subcommand) {
    // [ASCII_ART_PLACEHOLDER_GIT]
    // Place your ASCII art here for the GIT section
    // Example: Branch/History/Commits
    // Tip: Use characters like: █ ▓ ▒ ░ ▄ ▀ ▌ ▐ ◆ ● ○ ◇ ◉ ✦ ⎇
    const asciiGit = `
       ██████╗ ██╗████████╗
      ██╔════╝ ██║╚══██╔══╝
      ██║  ███╗██║   ██║   
      ██║   ██║██║   ██║   
      ╚██████╔╝██║   ██║   
      ╚═════╝ ╚═╝   ╚═╝   
    `;

    if (subcommand !== "log") {
      const output = `git: subcommand '${subcommand}' not found`;
      this.typeOutput(output, true);
      return;
    }

    const gitLog = `${asciiGit}commit 7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a
Author: Igor Nunes <igor.nunes@example.com>
Date:   Apr 02 2026 10:00:00 +0000

    [+] Web & Mobile Developer (2025 - Present)
    - Building robust web and mobile applications
    - Working with Laravel, Flutter, and Delphi
    - Developing scalable full-stack solutions
    - Contributing to production systems daily

commit 6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f
Author: Igor Nunes <igor.nunes@example.com>
Date:   Jan 15 2025 14:30:00 +0000

    [#] Full Stack Developer Intern (2024 - 2025)
    - Completed internship at Nexti
    - Contributed to 4 different projects
    - Developed with Python, Go, and React
    - Gained hands-on full stack experience

commit 5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e
Author: Igor Nunes <igor.nunes@example.com>
Date:   Aug 10 2024 11:15:00 +0000

    [*] Systems Analysis and Development Degree (2024 - 2026)
    - Pursuing academic degree in Systems Analysis
    - Focus on software engineering and logic
    - Understanding scalable system architectures
    - Deepening knowledge in developer fundamentals

commit 4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d
Author: Igor Nunes <igor.nunes@example.com>
Date:   May 12 2023 09:45:00 +0000

    [~] IT Support Intern (2023 - 2023)
    - Worked at MOBIT in Juazeiro do Norte
    - Performed hardware maintenance tasks
    - Cleaned and maintained computers
    - Maintained security camera systems

commit 3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c
Author: Igor Nunes <igor.nunes@example.com>
Date:   Jan 20 2023 08:00:00 +0000

    [i] IT Vocational Course (2021 - 2023)
    - Completed comprehensive IT vocational program
    - Built solid foundation in computer fundamentals
    - Learned basic technical skills
    - Started journey in the technology field`;

    this.typeOutput(gitLog);
  }

  /**
   * Command: cv
   * Download resume/curriculum
   */
  cmdCv() {
    // Display download message
    this.typeOutput("[+] Iniciando o download do seu currículo...");

    // Create a temporary anchor element
    const link = document.createElement("a");

    // Set href to curriculum file path
    link.href = "/curriculo.pdf";

    // Set download attribute with custom filename
    link.setAttribute("download", "curriculo_igornunes.pdf");

    // Append to DOM (required for some browsers)
    document.body.appendChild(link);

    // Trigger the download
    link.click();

    // Remove the element from DOM
    document.body.removeChild(link);
  }

  /**
   * Command: whoami
   * Display current user information with professional title
   */
  cmdWhoami() {
    const output = "igornunes - Web & Mobile Developer";
    this.typeOutput(output);
  }

  /**
   * Command: sudo
   * Simulate super user access with password
   * Easter egg: Correct password unlocks secret terminal mode
   */
  cmdSudo(args) {
    // Check if too many failed attempts
    if (this.sudoLocked) {
      const output = `[x] sudo: 3 incorrect password attempts\n[x] This incident will be reported.`;
      this.typeOutput(output, true);
      return;
    }

    // If no arguments, return permission denied
    if (!args) {
      const output = `[x] sudo: command not found`;
      this.typeOutput(output, true);
      return;
    }

    // If valid arguments (-i or su), request password
    if (args === "-i" || args === "su") {
      this.promptSudoPassword();
    } else {
      // Invalid arguments
      const output = `sudo: ${args}: command not found`;
      this.typeOutput(output, true);
    }
  }

  /**
   * Interactive password prompt for sudo
   */
  promptSudoPassword() {
    const output = document.createElement("div");
    output.className = "command-line";

    const inputDisplay = document.createElement("div");
    inputDisplay.className = "command-input-display";
    const promptSpan = document.createElement("span");
    promptSpan.className = "command-prompt";
    promptSpan.textContent = "[sudo] password for igornunes: ";
    inputDisplay.appendChild(promptSpan);
    output.appendChild(inputDisplay);
    this.terminalContent.appendChild(output);
    this.scrollToBottom();

    // Create hidden password input
    const passwordInput = document.createElement("input");
    passwordInput.type = "password";
    passwordInput.style.position = "absolute";
    passwordInput.style.left = "-9999px";
    document.body.appendChild(passwordInput);

    // Focus on hidden input and capture password
    passwordInput.focus();
    let password = "";

    const handleKeydown = (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        // Remove listeners
        passwordInput.removeEventListener("keydown", handleKeydown);
        document.body.removeChild(passwordInput);

        // Verify password
        this.verifySudoPassword(password);
      } else if (e.key === "Backspace") {
        password = password.slice(0, -1);
      } else if (e.key.length === 1) {
        password += e.key;
      }
    };

    passwordInput.addEventListener("keydown", handleKeydown);
  }

  /**
   * Verify sudo password and activate easter egg if correct
   */
  verifySudoPassword(password) {
    // List of valid passwords for easter egg
    const validPasswords = [
      "1337",
      "igornunes",
      "admin123",
      "permissiongranted",
      "linux",
    ];

    if (validPasswords.includes(password)) {
      // Correct password - activate easter egg!
      this.activateSudoEasterEgg();
      this.sudoAttempts = 0; // Reset attempts
    } else {
      // Wrong password
      this.sudoAttempts++;

      if (this.sudoAttempts >= 3) {
        this.sudoLocked = true;
        const output = `[x] Sorry, try again.\n[x] sudo: 3 incorrect password attempts`;
        this.typeOutput(output, true);
      } else {
        const output = `[x] Sorry, try again.`;
        this.typeOutput(output, true);
      }
    }
  }

  /**
   * Activate sudo easter egg
   * Changes to Matrix theme and displays secret message
   */
  activateSudoEasterEgg() {
    // Switch to Matrix theme
    this.applyTheme("matrix");

    // Easter egg message
    const easterEgg = `
╔══════════════════════════════════════════════════════╗
║                                                      ║
║  [+] Access Granted! Welcome to the secret layer.   ║
║                                                      ║
║  ████████████████████████████████████████████████████  
║  ██ Matrix Theme Activated - You have unlocked... ██
║  ████████████████████████████████████████████████████  
║                                                      ║
║  "The only true way to learn is by breaking things" ║
║                         - A Developer               ║
║                                                      ║
║  hint: try other commands with easter eggs too! 🔓  ║
║                                                      ║
╚══════════════════════════════════════════════════════╝
`;
    this.typeOutput(easterEgg);
  }

  /**
   * Type output with typewriter effect
   */
  typeOutput(text, isError = false) {
    const commandLine = document.createElement("div");
    commandLine.className = "command-line";

    const output = document.createElement("div");
    output.className = "command-output";
    if (isError) {
      output.style.color = "var(--error-color, #ff6b6b)";
    }
    output.textContent = "";

    commandLine.appendChild(output);
    this.terminalContent.appendChild(commandLine);

    let index = 0;
    const typeInterval = setInterval(() => {
      if (index < text.length) {
        output.textContent += text[index];
        index++;
        this.scrollToBottom();
      } else {
        clearInterval(typeInterval);
      }
    }, 3); // Typing speed: 3ms per character (very fast)
  }

  /**
   * Automatically scroll to the end of content
   */
  scrollToBottom() {
    setTimeout(() => {
      this.terminalContent.scrollTop = this.terminalContent.scrollHeight;
    }, 0);
  }
}

/**
 * Inicializa o terminal quando o DOM estiver pronto
 */
document.addEventListener("DOMContentLoaded", () => {
  const terminal = new Terminal();

  // Focus automático no input
  document.getElementById("commandInput").focus();
});
