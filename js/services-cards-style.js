/* Load the expanded-service card layout only on the services page. */
if (window.location.pathname.endsWith("/services.html")) {
  const serviceCardStyles = document.createElement("link");
  serviceCardStyles.rel = "stylesheet";
  serviceCardStyles.href = "css/services-cards.css";
  document.head.appendChild(serviceCardStyles);
}
