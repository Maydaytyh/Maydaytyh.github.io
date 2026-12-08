(() => {
  "use strict";

  const root = document.documentElement;
  const isChinese = root.lang.toLowerCase().startsWith("zh");

  // Theme management (progressively revealed only when JS runs)
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const themeToggle = document.getElementById("theme-toggle");
  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

  const applyTheme = (theme, persist) => {
    root.dataset.theme = theme;
    if (themeMeta) {
      themeMeta.setAttribute("content", theme === "dark" ? "#131312" : "#fcfbf8");
    }
    if (themeToggle) {
      themeToggle.hidden = false;
      themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
      themeToggle.setAttribute(
        "title",
        theme === "dark"
          ? isChinese
            ? "当前深色模式，点击切换浅色"
            : "Dark mode on; click for light mode"
          : isChinese
          ? "当前浅色模式，点击切换深色"
          : "Light mode on; click for dark mode"
      );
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

  // Keep language toggle href synchronized with current hash
  const languageSwitch = document.querySelector(".lang-switch");
  if (languageSwitch) {
    const baseHref = languageSwitch.getAttribute("href") || "/";
    const syncLangHash = () => {
      const hash = window.location.hash;
      const valid =
        hash &&
        /^#(top|research|exp|edu|pub|misc|work-[a-z0-9-]+|pub-[a-z0-9-]+)$/.test(
          hash
        );
      languageSwitch.setAttribute("href", valid ? `${baseHref}${hash}` : baseHref);
    };
    syncLangHash();
    window.addEventListener("hashchange", syncLangHash);
  }

  // Close mobile TOC after choosing a section
  const mobileToc = document.querySelector(".mobile-toc");
  if (mobileToc) {
    mobileToc.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileToc.open = false;
      });
    });
  }

  // One-click email copy
  const copyBtn = document.getElementById("copy-email");
  if (copyBtn && navigator.clipboard) {
    copyBtn.hidden = false;
    const labelSpan = copyBtn.querySelector(".copy-label");
    let timer = null;
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.dataset.copy || "maydaytyh@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.classList.add("is-copied");
        if (labelSpan) labelSpan.textContent = isChinese ? "已复制" : "Copied";
        clearTimeout(timer);
        timer = setTimeout(() => {
          copyBtn.classList.remove("is-copied");
          if (labelSpan) labelSpan.textContent = "";
        }, 1800);
      } catch (_) {}
    });
  }
})();
