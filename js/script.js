// Shared JavaScript for Bootstrap Mockup Assignment

document.addEventListener("DOMContentLoaded", function () {
  const currentPage = window.location.pathname.split("/").pop();

  // Highlight active nav & footer links
  document.querySelectorAll("nav a, footer a").forEach(link => {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
    }
  });
});
