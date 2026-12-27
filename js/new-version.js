// On the first visit, offer the new MOODS website after 10 seconds.
(function () {
  var NEW_URL = "https://moods-restaurant-xl4t.vercel.app/";
  var SESSION_KEY = "moods-new-version-choice";
  if (sessionStorage.getItem(SESSION_KEY)) return;

  function getText() {
    var arabic = document.documentElement.lang === "ar";
    return arabic
      ? {
          title: "في نسخة جديدة من موقع MOODS!",
          text: "عملنا موقع جديد أسرع وأحلى، فيه المنيو والطلب أونلاين وحسابك وطلباتك. تحب تروح للنسخة الجديدة ولا تفضل هنا؟",
          newSite: "روح للنسخة الجديدة",
          stay: "أفضل في الموقع ده"
        }
      : {
          title: "A new MOODS website is available!",
          text: "We created a faster website with the menu, online ordering, your account, and your orders. Would you like to visit the new website or stay here?",
          newSite: "Visit the new website",
          stay: "Stay on this website"
        };
  }

  setTimeout(function () {
    if (document.getElementById("moods-new-version")) return;
    var copy = getText();
    var overlay = document.createElement("div");
    overlay.id = "moods-new-version";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-labelledby", "moods-new-version-title");
    overlay.style.cssText = "position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:rgba(20,17,15,.82);backdrop-filter:blur(8px);padding:20px;font-family:inherit";
    overlay.innerHTML =
      '<div style="background:#fffaf2;color:#14110f;max-width:440px;width:100%;border-radius:24px;padding:36px 30px;text-align:center;box-shadow:0 30px 80px rgba(0,0,0,.45);border:1px solid #e6dccd">' +
      '<div aria-hidden="true" style="font-size:40px;line-height:1">🔥</div>' +
      '<h2 id="moods-new-version-title" style="margin:14px 0 8px;font-size:26px;font-weight:800">' + copy.title + '</h2>' +
      '<p style="margin:0 0 24px;color:#786c60;line-height:1.8">' + copy.text + '</p>' +
      '<a href="' + NEW_URL + '" style="display:block;background:#fbb04d;color:#14110f;font-weight:800;text-decoration:none;padding:14px;border-radius:999px;margin-bottom:10px">' + copy.newSite + '</a>' +
      '<button id="moods-stay" type="button" style="display:block;width:100%;background:transparent;border:1px solid #e6dccd;color:#786c60;font-weight:700;padding:13px;border-radius:999px;cursor:pointer">' + copy.stay + '</button>' +
      "</div>";
    document.body.appendChild(overlay);
    document.body.style.overflow = "hidden";

    function closePrompt(choice) {
      sessionStorage.setItem(SESSION_KEY, choice);
      overlay.remove();
      document.body.style.overflow = "";
    }

    document.getElementById("moods-stay").addEventListener("click", function () {
      closePrompt("stay");
    });
    overlay.querySelector("a").addEventListener("click", function () {
      sessionStorage.setItem(SESSION_KEY, "new");
    });
    document.getElementByById("moods-stay").focus();
  }, 10000);
})();
