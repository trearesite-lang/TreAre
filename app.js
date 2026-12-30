window.addEventListener("DOMContentLoaded", () => {
  window.setTimeout(() => {
    document.body.classList.add("is-ready");
    document.getElementById("loading-screen").setAttribute("aria-hidden", "true");
    document.getElementById("blank-screen").setAttribute("aria-hidden", "false");
  }, 5000);
});
