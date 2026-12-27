// Hide reviews/testimonials sections when there are no reviews yet.
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll(".no-testimonials").forEach(function (el) {
    var section = el.closest("section") || el.parentElement;
    if (section) section.style.display = "none";
  });

  var footerPolicyLinks = {
    privacy: "privacy-policy.html",
    accessibility: "accessibility.html",
    cookie: "cookie-policy.html",
    use: "terms-of-use.html"
  };

  document.querySelectorAll("footer .bottom .mid li[data-i18n]").forEach(function (item) {
    var href = footerPolicyLinks[item.getAttribute("data-i18n")];
    if (!href) return;
    var link = document.createElement("a");
    link.href = "./" + href;
    link.textContent = item.textContent.trim();
    link.setAttribute("aria-label", item.textContent.trim());
    item.textContent = "";
    item.appendChild(link);
  });

  var navLogo = document.querySelector("nav #logo");
  var logoSrc = navLogo ? navLogo.getAttribute("src") : "./imgs/logo-without-text-white.png";
  var logoLink = "./index.html";

  document.querySelectorAll("footer .bottom .right").forEach(function (container) {
    container.innerHTML =
      '<a href="' + logoLink + '" aria-label="MOODS home">' +
      '<img src="' + logoSrc + '" alt="MOODS Logo">' +
      "</a>";
  });
});
