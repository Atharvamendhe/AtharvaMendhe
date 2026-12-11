/* ==========================================================================
   Atharva Mendhe — Portfolio scripts
   ========================================================================== */

"use strict";

/* --------------------------------------------------------------------------
   1. Shared configuration and helpers
   -------------------------------------------------------------------------- */

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const root = document.documentElement;
const getElement = (id) => document.getElementById(id);

const PROJECTS = [
  {
    name: "electrification-payment-tracker",
    category: "web",
    description: [
      "Client project for Raju Electronics with separate admin and client portals.",
      "Firebase Auth and Firestore for real-time records, plans, payments and expenses.",
      "English, Hindi and Marathi interface with WhatsApp payment reminders.",
      "PWA with a service worker for offline access."
    ],
    technologies: ["Firebase", "Firestore", "PWA", "JavaScript"],
    note: "Private client project"
  },
  {
    name: "smartqueue",
    category: "web",
    description: [
      "Real-time hospital queue system with patient, doctor, kiosk and live TV screens.",
      "Priority queue: emergency, senior, online booking, then walk-in, with wait-time estimates.",
      "QR kiosk check-in, Google sign-in for doctors, feedback and a consultation dashboard."
    ],
    technologies: ["JavaScript", "Firebase", "QR Scanning", "Web APIs"],
    live: "https://smarttqueue.web.app/"
  },
  {
    name: "hirepilotai",
    category: "ai",
    description: [
      "AI interview prep platform with resume upload and PDF parsing.",
      "Gemini API generates role-specific interview questions.",
      "Evaluation report dashboard with structured feedback."
    ],
    technologies: ["React", "Vite", "Tailwind CSS", "Gemini API"],
    repo: "https://github.com/Atharvamendhe/hirepilotai",
    live: "https://hirepilotai-1us6qukyo-teamtech3.vercel.app/"
  },
  {
    name: "fitscan",
    category: "web",
    description: [
      "Nutrition scanner and diet tracker.",
      "Pulls nutrition data for scanned food products via REST APIs.",
      "Tracks daily calories and nutrients."
    ],
    technologies: ["Python", "Flask", "REST APIs"],
    repo: "https://github.com/Atharvamendhe/Fitscan",
    live: "https://atharvamendhe.github.io/Fitscan/"
  },
  {
    name: "weather-app",
    category: "web",
    description: [
      "Responsive app showing real-time weather metrics.",
      "Async calls to third-party weather APIs."
    ],
    technologies: ["HTML", "CSS", "JavaScript", "REST APIs"],
    repo: "https://github.com/Atharvamendhe/WeatherApp",
    live: "https://atharvamendhe.github.io/WeatherApp/"
  },
  {
    name: "tic-tac-toe",
    category: "web",
    description: [
      "Browser game with core logic and persistent score tracking.",
      "Fluid UI interactions."
    ],
    technologies: ["HTML", "CSS", "JavaScript"],
    repo: "https://github.com/Atharvamendhe/tic-tac-toe",
    live: "https://atharvamendhe.github.io/tic-tac-toe/"
  },
  {
    name: "stone-paper-scissors",
    category: "web",
    description: [
      "Browser game with core logic and persistent score tracking.",
      "Fluid UI interactions."
    ],
    technologies: ["HTML", "CSS", "JavaScript"],
    repo: "https://github.com/Atharvamendhe/stone_paper_scissors",
    live: "https://atharvamendhe.github.io/stone_paper_scissors/"
  },
  {
    name: "arduino-smart-dustbin",
    category: "hardware",
    description: ["Hackathon build that placed 5th at Manthan Kriti."],
    technologies: ["Arduino"],
    note: "Hackathon prototype"
  }
];

const ROLE_TITLES = [
  "Full-Stack Developer",
  "AI/ML Enthusiast",
  "Freelance Developer",
  "Hackathon Builder"
];

const TERMINAL_COMMANDS = {
  help: () => [
    "Commands:",
    "  about        who I am",
    "  projects     things I have built",
    "  skills       my stack",
    "  experience   work and clubs",
    "  contact      how to reach me",
    "  resume       download my resume",
    "  neofetch     system info",
    "  theme        switch dark or light",
    "  clear        clear the screen",
    "Some commands are hidden. Try your luck."
  ],
  about: () => [
    "Atharva Mendhe, B.Tech CSE student at GGSIPU, Greater Noida.",
    "Full-stack developer and AI/ML enthusiast, General Secretary of TheAceDTC, and freelancer. I build web apps, AI tools and Arduino hardware."
  ],
  projects: () => PROJECTS.map((project) =>
    `- ${project.name}  [${project.technologies.join(", ")}]`
  ),
  skills: () => [
    "languages   C, C++, Python, JavaScript",
    "frameworks  React.js, Node.js, Express.js, Flask",
    "databases   MongoDB, MySQL, Firebase (Firestore)",
    "tools       Git, GitHub, Arch Linux, VS Code, Postman"
  ],
  experience: () => [
    "2026-now   Freelance Developer, Raju Electronics (Payment Tracker)",
    "2026-now   General Secretary, TheAceDTC",
    "2025-2026  Tech Associate, TheAceDTC",
    "2025       Web Associate Intern, RideReSale",
    "2025-2029  B.Tech CSE, GGSIPU"
  ],
  contact: () => [
    "phone     7058247305",
    "email     atharvamendhe1307@gmail.com",
    "linkedin  linkedin.com/in/atharva-mendhe",
    "github    github.com/Atharvamendhe"
  ],
  whoami: () => ["visitor (and hopefully a future teammate)"],
  ls: () => ["projects/  skills.json  resume.pdf  contact.sh"],
  neofetch: () => [
    "       /\\          visitor@atharva",
    "      /  \\         -----------------",
    "     /    \\        OS: Arch Linux & Windows 11",
    "    /  ,,  \\       Shell: zsh",
    "   /  |  |  \\      Editor: VS Code",
    "  /_-''  ''-_\\     Langs: C, C++, Python, JS"
  ],
  theme: () => {
    toggleTheme();
    return ["Theme switched."];
  }
};

/* --------------------------------------------------------------------------
   2. Project cards and category filters
   -------------------------------------------------------------------------- */

function createProjectLink(label, url, primary = false) {
  const link = document.createElement("a");
  link.className = `button${primary ? " button-primary" : ""}`;
  link.textContent = label;
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  return link;
}

function createProjectCard(project) {
  const card = document.createElement("article");
  card.className = "project-card reveal";
  card.dataset.category = project.category;

  const category = document.createElement("div");
  category.className = "project-category";
  category.textContent = `// ${project.category}`;

  const title = document.createElement("h3");
  title.textContent = project.name;

  const description = document.createElement("ul");
  project.description.forEach((item) => {
    const listItem = document.createElement("li");
    listItem.textContent = item;
    description.appendChild(listItem);
  });

  const tags = document.createElement("div");
  tags.className = "tag-list";
  project.technologies.forEach((technology) => {
    const tag = document.createElement("span");
    tag.textContent = technology;
    tags.appendChild(tag);
  });

  const actions = document.createElement("div");
  actions.className = "project-actions";

  if (project.note) {
    const note = document.createElement("span");
    note.className = "project-category";
    note.textContent = project.note;
    actions.appendChild(note);
  } else {
    if (project.repo) {
      actions.appendChild(createProjectLink("repo", project.repo));
    } else if (!project.live) {
      const unavailableRepo = document.createElement("span");
      unavailableRepo.className = "button button-disabled";
      unavailableRepo.textContent = "repo";
      actions.appendChild(unavailableRepo);
    }

    if (project.live) {
      actions.appendChild(createProjectLink("live demo", project.live, true));
    } else {
      const unavailableDemo = document.createElement("span");
      unavailableDemo.className = "button button-disabled";
      unavailableDemo.textContent = "live demo";
      actions.appendChild(unavailableDemo);
    }
  }

  card.append(category, title, description, tags, actions);
  return card;
}

function renderProjects() {
  const grid = getElement("project-grid");
  const filters = getElement("project-filters");
  const categories = ["all", "ai", "web", "hardware"];

  PROJECTS.forEach((project) => {
    grid.appendChild(createProjectCard(project));
  });

  categories.forEach((category, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "filter-button";
    button.textContent = category;
    button.setAttribute("aria-pressed", String(index === 0));

    button.addEventListener("click", () => {
      filters.querySelectorAll("button").forEach((filter) => {
        filter.setAttribute("aria-pressed", String(filter === button));
      });

      grid.querySelectorAll(".project-card").forEach((card) => {
        card.hidden = category !== "all" && card.dataset.category !== category;
      });
    });

    filters.appendChild(button);
  });
}

/* --------------------------------------------------------------------------
   3. Typing effect and skills marquee
   -------------------------------------------------------------------------- */

function initTypingEffect() {
  const roleElement = getElement("role-text");

  if (prefersReducedMotion) {
    roleElement.textContent = `> ${ROLE_TITLES[0]}`;
    return;
  }

  let roleIndex = 0;
  let characterIndex = 0;
  let deleting = false;

  function typeNextCharacter() {
    const currentRole = ROLE_TITLES[roleIndex];
    characterIndex += deleting ? -1 : 1;
    roleElement.textContent = `> ${currentRole.slice(0, characterIndex)}`;

    let delay = deleting ? 35 : 80;

    if (!deleting && characterIndex === currentRole.length) {
      deleting = true;
      delay = 1400;
    } else if (deleting && characterIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % ROLE_TITLES.length;
      delay = 300;
    }

    window.setTimeout(typeNextCharacter, delay);
  }

  typeNextCharacter();
}

function initSkillsMarquee() {
  const skills = [
    "Python", "C++", "JavaScript", "React", "Node.js", "Flask",
    "Firebase", "MongoDB", "MySQL", "Git", "Arch Linux", "Tailwind"
  ];
  const marquee = getElement("marquee-content");

  // Duplicate the sequence so the horizontal animation loops seamlessly.
  [...skills, ...skills].forEach((skill) => {
    const item = document.createElement("span");
    item.textContent = skill;
    marquee.appendChild(item);
  });
}

/* --------------------------------------------------------------------------
   4. Scroll reveal and statistic counters
   -------------------------------------------------------------------------- */

function initScrollAnimations() {
  const revealElements = document.querySelectorAll(".reveal");

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach((element) => observer.observe(element));
}

function initCounters() {
  const counters = document.querySelectorAll(".counter");

  counters.forEach((counter) => {
    const target = Number(counter.dataset.target);

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      counter.textContent = String(target);
      return;
    }

    const observer = new IntersectionObserver((entries, currentObserver) => {
      if (!entries[0].isIntersecting) return;

      let current = 0;
      const interval = window.setInterval(() => {
        current += 1;
        counter.textContent = String(Math.min(current, target));

        if (current >= target) {
          window.clearInterval(interval);
          currentObserver.unobserve(counter);
        }
      }, 260);
    }, { threshold: 0.5 });

    observer.observe(counter);
  });
}

/* --------------------------------------------------------------------------
   5. Interactive neural-network canvas in the hero
   -------------------------------------------------------------------------- */

function initNeuralNetwork() {
  const canvas = getElement("neural-network");
  const context = canvas.getContext("2d");
  const codeCard = document.querySelector(".code-card");

  if (!context) return;

  let width = 0;
  let height = 0;
  let nodes = [];
  let edges = [];
  let pulses = [];
  let points = [];
  let pointerX = -999;
  let pointerY = -999;
  let targetRotationX = 0;
  let targetRotationY = 0;
  let rotationX = 0;
  let rotationY = 0;
  let angle = 0.5;
  let animationFrame = null;
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

  function buildNetwork() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width * pixelRatio;
    canvas.height = height * pixelRatio;
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

    nodes = [];
    edges = [];
    const spacing = Math.min(width, 1100) * 0.34;
    const layers = [4, 7, 7, 4];

    layers.forEach((count, layerIndex) => {
      for (let nodeIndex = 0; nodeIndex < count; nodeIndex += 1) {
        nodes.push({
          layer: layerIndex,
          x: (layerIndex - 1.5) * spacing * 0.62,
          y: (nodeIndex + 0.5 - count / 2) * height * 0.095,
          z: (Math.random() - 0.5) * spacing * 0.9
        });
      }
    });

    nodes.forEach((node, nodeIndex) => {
      nodes.forEach((otherNode, otherIndex) => {
        if (otherNode.layer === node.layer + 1) {
          edges.push([nodeIndex, otherIndex]);
        }
      });
    });

    drawNetwork();
  }

  function drawNetwork() {
    context.clearRect(0, 0, width, height);

    const styles = getComputedStyle(root);
    const accent = styles.getPropertyValue("--accent").trim();
    const secondary = styles.getPropertyValue("--accent-secondary").trim();
    const centerX = width > 760 ? width * 0.66 : width * 0.5;
    const cosX = Math.cos(angle + rotationX);
    const sinX = Math.sin(angle + rotationX);
    const cosY = Math.cos(rotationY);
    const sinY = Math.sin(rotationY);

    points = nodes.map((node) => {
      const rotatedX = node.x * cosX + node.z * sinX;
      const rotatedZ = -node.x * sinX + node.z * cosX;
      const rotatedY = node.y * cosY - rotatedZ * sinY;
      const depth = node.y * sinY + rotatedZ * cosY;
      const perspective = 700 / (700 + depth + 260);

      return {
        x: centerX + rotatedX * perspective,
        y: height / 2 + rotatedY * perspective,
        perspective,
        layer: node.layer
      };
    });

    context.lineWidth = 1;
    context.strokeStyle = accent;

    edges.forEach(([startIndex, endIndex]) => {
      const start = points[startIndex];
      const end = points[endIndex];

      context.globalAlpha = Math.max(0.04, ((start.perspective + end.perspective) / 2 - 0.55) * 0.5);
      context.beginPath();
      context.moveTo(start.x, start.y);
      context.lineTo(end.x, end.y);
      context.stroke();
    });

    context.fillStyle = secondary;
    pulses.forEach((pulse) => {
      const [startIndex, endIndex] = edges[pulse.edgeIndex];
      const start = points[startIndex];
      const end = points[endIndex];
      context.globalAlpha = 0.95;
      context.beginPath();
      context.arc(
        start.x + (end.x - start.x) * pulse.progress,
        start.y + (end.y - start.y) * pulse.progress,
        2.5,
        0,
        Math.PI * 2
      );
      context.fill();
    });

    points
      .slice()
      .sort((first, second) => first.perspective - second.perspective)
      .forEach((point) => {
        const distance = Math.hypot(point.x - pointerX, point.y - pointerY);
        const glow = Math.max(0, 1 - distance / 140);

        context.fillStyle = point.layer % 2 ? secondary : accent;
        context.globalAlpha = Math.min(1, Math.max(0.25, (point.perspective - 0.55) * 1.8)) * (0.6 + glow * 0.4);
        context.beginPath();
        context.arc(point.x, point.y, 2.5 + 4 * point.perspective + glow * 5, 0, Math.PI * 2);
        context.fill();
      });

    context.globalAlpha = 1;
  }

  function animate() {
    if (!document.hidden) {
      angle += 0.0035;
      rotationX += (targetRotationX - rotationX) * 0.05;
      rotationY += (targetRotationY - rotationY) * 0.05;

      if (Math.random() < 0.12 && edges.length) {
        pulses.push({ edgeIndex: Math.floor(Math.random() * edges.length), progress: 0 });
      }

      pulses.forEach((pulse) => { pulse.progress += 0.015; });
      pulses = pulses.filter((pulse) => pulse.progress < 1);
      drawNetwork();
    }

    animationFrame = window.requestAnimationFrame(animate);
  }

  function handlePointerMove(event) {
    const bounds = canvas.getBoundingClientRect();
    pointerX = event.clientX - bounds.left;
    pointerY = event.clientY - bounds.top;
    targetRotationX = (pointerX / width - 0.5) * 0.9;
    targetRotationY = (0.5 - pointerY / height) * 0.5;

    codeCard.style.setProperty("--rotate-y", `${((pointerX / width - 0.5) * 12).toFixed(2)}deg`);
    codeCard.style.setProperty("--rotate-x", `${((0.5 - pointerY / height) * 10).toFixed(2)}deg`);
  }

  function resetPointer() {
    pointerX = -999;
    pointerY = -999;
    targetRotationX = 0;
    targetRotationY = 0;
    codeCard.style.setProperty("--rotate-x", "0deg");
    codeCard.style.setProperty("--rotate-y", "0deg");
  }

  buildNetwork();
  window.addEventListener("resize", buildNetwork);

  if (!prefersReducedMotion) {
    getElement("top").addEventListener("mousemove", handlePointerMove);
    getElement("top").addEventListener("mouseleave", resetPointer);
    window.addEventListener("scroll", () => {
      canvas.style.transform = `translateY(${Math.min(window.scrollY, 900) * 0.15}px)`;
    }, { passive: true });
    animate();
  } else {
    drawNetwork();
  }

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && !animationFrame && !prefersReducedMotion) animate();
  });
}

/* --------------------------------------------------------------------------
   6. Tesseract illustration and theme switcher
   -------------------------------------------------------------------------- */

function initTesseract() {
  const container = getElement("tesseract");

  function createCube(isInner = false) {
    const cube = document.createElement("div");
    cube.className = `tesseract-cube${isInner ? " inner" : ""}`;

    for (let face = 1; face <= 6; face += 1) {
      const side = document.createElement("i");
      side.className = `face-${face}`;
      cube.appendChild(side);
    }

    return cube;
  }

  container.append(createCube(), createCube(true));
}

function toggleTheme() {
  const currentTheme = root.getAttribute("data-theme");
  const systemPrefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
  const isCurrentlyLight = currentTheme === "light" || (!currentTheme && systemPrefersLight);

  root.setAttribute("data-theme", isCurrentlyLight ? "dark" : "light");
}

function initThemeSwitcher() {
  getElement("toggle-theme").addEventListener("click", toggleTheme);
}

/* --------------------------------------------------------------------------
   7. Pointer spotlight
   -------------------------------------------------------------------------- */

function initPointerSpotlight() {
  if (prefersReducedMotion) return;

  window.addEventListener("mousemove", (event) => {
    root.style.setProperty("--cursor-x", `${event.clientX}px`);
    root.style.setProperty("--cursor-y", `${event.clientY}px`);
  }, { passive: true });
}

/* --------------------------------------------------------------------------
   8. Resume download
   -------------------------------------------------------------------------- */

/*
 * Add your real PDF's base64 content below to enable the in-page download.
 * The original pasted page included a very large embedded PDF data string.
 * It is intentionally not duplicated in this refactor; see the setup note.
 */
const RESUME_BASE64 = "";

function downloadResume() {
  if (!RESUME_BASE64) {
    window.alert("Add your resume PDF as base64 in script.js, or link a hosted PDF to enable this download.");
    return;
  }

  const binary = window.atob(RESUME_BASE64);
  const bytes = new Uint8Array(binary.length);

  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.charCodeAt(index);
  }

  const pdfBlob = new Blob([bytes], { type: "application/pdf" });
  const downloadUrl = URL.createObjectURL(pdfBlob);
  const link = document.createElement("a");

  link.href = downloadUrl;
  link.download = "Atharva_Mendhe_Resume.pdf";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(downloadUrl);
}

function initResumeDownload() {
  document.querySelectorAll(".resume-button").forEach((button) => {
    button.hidden = false;
    button.addEventListener("click", (event) => {
      event.preventDefault();
      downloadResume();
    });
  });
}

/* --------------------------------------------------------------------------
   9. Interactive terminal
   -------------------------------------------------------------------------- */

function initTerminal() {
  const output = getElement("terminal-output");
  const input = getElement("terminal-input");
  const commandHistory = [];
  let historyPosition = 0;

  function printLine(message, className = "") {
    const line = document.createElement("div");
    line.className = className;
    line.textContent = message;
    output.appendChild(line);
    output.scrollTop = output.scrollHeight;
  }

  function runCommand(rawCommand) {
    const command = rawCommand.trim().toLowerCase();
    printLine(`$ ${rawCommand}`, "terminal-command");

    if (!command) return;

    if (command === "clear") {
      output.replaceChildren();
      return;
    }

    let response;

    if (command === "sudo hire atharva") {
      response = [
        "[sudo] password for recruiter: ********",
        "Access granted.",
        "Atharva has been hired. Congratulations!",
        "Say hi: 7058247305"
      ];
    } else if (command.startsWith("sudo")) {
      response = ["visitor is not in the sudoers file. This incident will be reported."];
    } else if (command.startsWith("rm -rf")) {
      response = ["Nice try. Permission denied."];
    } else if (command.startsWith("echo ")) {
      response = [rawCommand.trim().slice(5)];
    } else if (command === "hello" || command === "hi") {
      response = ["Hello! Type help to see what I can do."];
    } else if (Object.hasOwn(TERMINAL_COMMANDS, command)) {
      response = TERMINAL_COMMANDS[command]();
    } else {
      response = [`command not found: ${command}. Type help.`];
    }

    response.forEach((line) => printLine(line));
  }

  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      const command = input.value;
      if (command.trim()) commandHistory.push(command);
      historyPosition = commandHistory.length;
      runCommand(command);
      input.value = "";
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (historyPosition > 0) {
        historyPosition -= 1;
        input.value = commandHistory[historyPosition];
      }
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      historyPosition = Math.min(historyPosition + 1, commandHistory.length);
      input.value = commandHistory[historyPosition] || "";
    }
  });

  output.addEventListener("click", () => input.focus());
  printLine("Welcome, visitor. Type help for commands.");
}

/* --------------------------------------------------------------------------
   10. Linux-style boot animation
   -------------------------------------------------------------------------- */

function initBootAnimation() {
  if (!root.classList.contains("boot")) return;

  const bootScreen = getElement("boot-screen");
  const bootLog = getElement("boot-log");
  const skipButton = getElement("skip-boot");
  const bootLines = [
    "Arch Linux (tty1)",
    "",
    "[  OK  ] Reached target Local File Systems",
    "[  OK  ] Started Network Manager",
    "[  OK  ] Mounted /home/atharva/projects",
    "[  OK  ] Started React Dev Server",
    "[  OK  ] Started Flask API",
    "[  OK  ] Connected to Firebase",
    "[  OK  ] Started Portfolio Service",
    "",
    "atharva login: visitor",
    "Welcome. Launching portfolio..."
  ];

  let lineIndex = 0;
  let hasExited = false;

  function exitBoot() {
    if (hasExited) return;
    hasExited = true;

    try {
      sessionStorage.setItem("portfolio-boot-seen", "1");
    } catch (error) {
      // Ignore unavailable session storage.
    }

    bootScreen.classList.add("is-exiting");
    window.setTimeout(() => root.classList.remove("boot"), 520);
  }

  function appendNextLine() {
    if (hasExited) return;

    if (lineIndex < bootLines.length) {
      const line = document.createElement("div");
      line.textContent = bootLines[lineIndex] || " ";
      if (bootLines[lineIndex].includes("[  OK  ]")) {
        line.classList.add("boot-ok");
      }
      bootLog.appendChild(line);
      lineIndex += 1;
      window.setTimeout(appendNextLine, lineIndex < 4 ? 150 : 190);
    } else {
      window.setTimeout(exitBoot, 550);
    }
  }

  skipButton.addEventListener("click", exitBoot);
  window.addEventListener("keydown", exitBoot, { once: true });
  appendNextLine();
}

/* --------------------------------------------------------------------------
   11. Ctrl+K command palette
   -------------------------------------------------------------------------- */

function initCommandPalette() {
  const palette = getElement("command-palette");
  const searchInput = getElement("palette-input");
  const list = getElement("palette-list");
  const openButton = getElement("open-palette");

  const commands = [
    { label: "Go to About", href: "#top" },
    { label: "Go to Projects", href: "#projects" },
    { label: "Go to Skills", href: "#skills" },
    { label: "Go to Experience", href: "#experience" },
    { label: "Go to Achievements", href: "#awards" },
    { label: "Go to Terminal", href: "#terminal" },
    { label: "Go to Contact", href: "#contact" },
    { label: "Download resume", action: downloadResume },
    { label: "Toggle theme", action: toggleTheme },
    { label: "Open GitHub", href: "https://github.com/Atharvamendhe" },
    { label: "Open LinkedIn", href: "https://www.linkedin.com/in/atharva-mendhe/" }
  ];

  let filteredCommands = commands;
  let selectedIndex = 0;

  function closePalette() {
    palette.classList.remove("is-open");
  }

  function executeCommand(command) {
    closePalette();

    if (command.action) {
      command.action();
    } else if (command.href.startsWith("#")) {
      window.location.hash = command.href;
    } else {
      window.open(command.href, "_blank", "noopener,noreferrer");
    }
  }

  function renderCommandList() {
    list.replaceChildren();

    filteredCommands.forEach((command, index) => {
      const item = document.createElement("li");
      item.textContent = command.label;
      item.classList.toggle("is-selected", index === selectedIndex);
      item.addEventListener("click", () => executeCommand(command));
      list.appendChild(item);
    });
  }

  function openPalette() {
    palette.classList.add("is-open");
    searchInput.value = "";
    filteredCommands = commands;
    selectedIndex = 0;
    renderCommandList();
    searchInput.focus();
  }

  openButton.addEventListener("click", openPalette);

  palette.addEventListener("click", (event) => {
    if (event.target === palette) closePalette();
  });

  searchInput.addEventListener("input", () => {
    const query = searchInput.value.toLowerCase();
    filteredCommands = commands.filter((command) =>
      command.label.toLowerCase().includes(query)
    );
    selectedIndex = 0;
    renderCommandList();
  });

  window.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      openPalette();
      return;
    }

    if (!palette.classList.contains("is-open")) return;

    if (event.key === "Escape") {
      closePalette();
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      selectedIndex = Math.min(selectedIndex + 1, filteredCommands.length - 1);
      renderCommandList();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      selectedIndex = Math.max(selectedIndex - 1, 0);
      renderCommandList();
    } else if (event.key === "Enter" && filteredCommands[selectedIndex]) {
      executeCommand(filteredCommands[selectedIndex]);
    }
  });
}

/* --------------------------------------------------------------------------
   12. Project-card pointer tilt
   -------------------------------------------------------------------------- */

function initProjectCardEffects() {
  if (prefersReducedMotion) return;

  getElement("project-grid").addEventListener("pointermove", (event) => {
    const card = event.target.closest(".project-card");
    if (!card) return;

    const bounds = card.getBoundingClientRect();
    const pointerX = event.clientX - bounds.left;
    const pointerY = event.clientY - bounds.top;

    card.style.setProperty("--pointer-x", `${pointerX}px`);
    card.style.setProperty("--pointer-y", `${pointerY}px`);

    const tiltX = (0.5 - pointerY / bounds.height) * 8;
    const tiltY = (pointerX / bounds.width - 0.5) * 8;
    card.style.transform = `perspective(800px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) translateY(-3px)`;
  });

  getElement("project-grid").addEventListener("pointerleave", (event) => {
    const card = event.target.closest(".project-card");
    if (card) card.style.transform = "";
  }, true);
}

/* --------------------------------------------------------------------------
   13. App initialization
   -------------------------------------------------------------------------- */

function initializePortfolio() {
  renderProjects();
  initTypingEffect();
  initSkillsMarquee();
  initScrollAnimations();
  initCounters();
  initNeuralNetwork();
  initTesseract();
  initThemeSwitcher();
  initPointerSpotlight();
  initResumeDownload();
  initTerminal();
  initBootAnimation();
  initCommandPalette();
  initProjectCardEffects();
}

document.addEventListener("DOMContentLoaded", initializePortfolio);
