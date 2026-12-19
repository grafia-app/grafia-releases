// Polyfill: lodash-es global detection fails in strict ESM (Android WebView)
(function () {
  var root =
    typeof globalThis !== "undefined"
      ? globalThis
      : typeof self !== "undefined"
        ? self
        : typeof window !== "undefined"
          ? window
          : {};
  if (typeof root.global === "undefined") {
    root.global = root;
  }
})();
