addEventListener("DOMContentLoaded", function () {
  function hideSplash(splash) {
    if (!splash) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      splash.remove();
    } else {
      splash.style.opacity = "0";
      setTimeout(function () { splash.remove(); }, 500);
    }
  }

  var interval = setInterval(function checkRootAndHideSplash() {
    var root = document.getElementById("root");
    if (root && root.children.length > 0) {
      clearInterval(interval);
      clearTimeout(fallbackTimeout);
      hideSplash(document.getElementById("splash-screen"));
    }
  }, 100);

  var fallbackTimeout = setTimeout(function () {
    clearInterval(interval);
    hideSplash(document.getElementById("splash-screen"));
  }, 5000);
});
