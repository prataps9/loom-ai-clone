(function () {
  if (window.__recordaiWidgetLoaded) return;
  window.__recordaiWidgetLoaded = true;

  const button = document.createElement("button");
  button.innerText = "🎥 Record";
  button.style.position = "fixed";
  button.style.bottom = "24px";
  button.style.right = "24px";
  button.style.zIndex = "999999";
  button.style.border = "none";
  button.style.borderRadius = "999px";
  button.style.padding = "14px 20px";
  button.style.background = "#6d5efc";
  button.style.color = "white";
  button.style.fontWeight = "700";
  button.style.cursor = "pointer";
  button.style.boxShadow = "0 10px 30px rgba(109, 94, 252, 0.45)";

  button.addEventListener("click", function () {
    window.open("/recorder", "_blank", "width=900,height=700");
  });

  document.body.appendChild(button);
})();
