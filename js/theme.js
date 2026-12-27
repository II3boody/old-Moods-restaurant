function updateTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  const policyHeader = document.querySelector(".policy-header");
  if (policyHeader && !policyHeader.querySelector(".theme-btn")) {
    const policyTheme = document.createElement("button");
    policyTheme.type = "button";
    policyTheme.className = "mn-btn theme-btn";
    policyTheme.setAttribute("aria-label", "Change theme");
    policyHeader.appendChild(policyTheme);
  }
  document.querySelectorAll(".theme-btn").forEach((themeBtn) => {
    themeBtn.innerHTML = theme === "light"
      ? '<i class="fa-solid fa-sun"></i>'
      : '<i class="fa-solid fa-moon"></i>';
    themeBtn.setAttribute("data-theme", theme);
    themeBtn.setAttribute("aria-label", theme === "light" ? "Switch to dark mode" : "Switch to light mode");
  });
  document.querySelector('meta[name="theme-color"]')?.setAttribute(
    "content",
    theme === "dark" ? "#14110f" : "#fffaf2"
  );
  document.dispatchEvent(new CustomEvent("moods-theme-change", { detail: { theme } }));
}

document.addEventListener("DOMContentLoaded", () => {
  const savedTheme = localStorage.getItem("theme") || "light";
  updateTheme(savedTheme);
  document.querySelectorAll(".theme-btn").forEach((themeBtn) => {
    themeBtn.addEventListener("click", () => {
      const currentTheme = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
      updateTheme(currentTheme);
      localStorage.setItem("theme", currentTheme);
    });
  });
});
