document.addEventListener("DOMContentLoaded", () => {

  const banner = document.getElementById("cookieBanner");
  const dismiss = document.getElementById("dismissCookie");

  // Auto‑show cookie popup when user enters the website
  setTimeout(() => {
    banner.style.bottom = "0";
  }, 500); // delay for smooth animation

  // Hide popup when dismiss is clicked
  dismiss.addEventListener("click", () => {
    banner.style.bottom = "-250px";
  });

});
