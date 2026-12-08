(() => {
  "use strict";

  const root = document.documentElement;
  const isChinese = root.lang.toLowerCase().startsWith("zh");
  const locale = isChinese ? "zh" : "en";

  const workLinks = {
    selfg: {
      paper: "https://aclanthology.org/2026.findings-acl.177/",
    },
    compkbqa: {
      paper: "https://aclanthology.org/2025.emnlp-main.16/",
    },
    grvkbqa: {
      paper: "https://aclanthology.org/2025.findings-emnlp.141/",
    },
    graphkbqa: {
      paper: "https://aclanthology.org/2024.findings-emnlp.699/",
    },
    factor: {},
    toolagent: {},
    badcase: {},
    traj2task: {},
    harness: {},
  };

  // Theme management
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const themeToggle = document.getElementById("theme-toggle");
  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

  const applyTheme = (theme, persist) => {
    root.dataset.theme = theme;
    if (themeMeta) {
      themeMeta.setAttribute("content", theme === "dark" ? "#131416" : "#fcfcfa");
    }
    if (themeToggle) {
      const nextLabel =
        theme === "dark"
          ? isChinese
            ? "切换至浅色模式"
            : "Switch to light mode"
          : isChinese
          ? "切换至深色模式"
          : "Switch to dark mode";
      themeToggle.setAttribute("aria-label", nextLabel);
      themeToggle.setAttribute("title", nextLabel);
      themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
    }
    if (persist) {
      try {
        localStorage.setItem("theme", theme);
      } catch (_) {}
    }
  };

  const initialTheme =
    root.dataset.theme || (mediaQuery.matches ? "dark" : "light");
  applyTheme(initialTheme, false);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const next = root.dataset.theme === "dark" ? "light" : "dark";
      applyTheme(next, true);
    });
  }

  mediaQuery.addEventListener("change", (event) => {
    let saved = null;
    try {
      saved = localStorage.getItem("theme");
    } catch (_) {}
    if (!saved) {
      applyTheme(event.matches ? "dark" : "light", false);
    }
  });

  // Enhance inline work links
  document.querySelectorAll(".work-link[data-work]").forEach((element) => {
    const links = workLinks[element.dataset.work] || {};
    const href = links.paper || links.project || links.code;
    if (href && element.tagName === "A") {
      element.href = href;
      element.target = "_blank";
      element.rel = "noopener noreferrer";
      return;
    }
    if (!href) {
      element.removeAttribute("href");
      element.classList.add("no-link");
    }
  });

  // Preserve anchor hash across language toggle
  const languageSwitch = document.querySelector(".lang-switch");
  if (languageSwitch) {
    languageSwitch.addEventListener("click", () => {
      if (window.location.hash) {
        languageSwitch.href = `${languageSwitch.pathname}${window.location.hash}`;
      }
    });
  }
})();
