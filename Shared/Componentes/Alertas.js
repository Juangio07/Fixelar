(function () {
  "use strict";
  const icons = {
    success: "fa-circle-check",
    error: "fa-circle-xmark",
    warning: "fa-triangle-exclamation",
    info: "fa-circle-info",
  };
  const labels = {
    success: "Éxito",
    error: "Error",
    warning: "Aviso",
    info: "Información",
  };
  const remove = (alert) => {
    if (!alert || alert.dataset.removing) return;
    alert.dataset.removing = "true";
    alert.classList.add("is-leaving");
    window.setTimeout(() => alert.remove(), 220);
  };
  const show = ({
    type = "info",
    title,
    message = "",
    duration = 5000,
  } = {}) => {
    const safeType = icons[type] ? type : "info";
    const alert = document.createElement("div");
    alert.className = `fixelar-alert fixelar-alert-${safeType}`;
    alert.setAttribute("role", safeType === "error" ? "alert" : "status");
    const icon = document.createElement("i");
    icon.className = `fa-solid ${icons[safeType]} fixelar-alert-icon`;
    icon.setAttribute("aria-hidden", "true");
    const content = document.createElement("div");
    content.className = "fixelar-alert-content";
    const heading = document.createElement("strong");
    heading.textContent = title || labels[safeType];
    const text = document.createElement("p");
    text.textContent = message;
    content.append(heading, text);
    const close = document.createElement("button");
    close.className = "fixelar-alert-close";
    close.type = "button";
    close.setAttribute("aria-label", "Cerrar notificación");
    close.innerHTML = '<i class="fa-solid fa-xmark" aria-hidden="true"></i>';
    close.addEventListener("click", () => remove(alert));
    alert.append(icon, content, close);
    const container = document.querySelector("#fixelarAlerts") || document.body;
    container.appendChild(alert);
    if (duration > 0) window.setTimeout(() => remove(alert), duration);
    return { close: () => remove(alert), element: alert };
  };
  window.FixelarAlerts = {
    show,
    success: (message, options = {}) =>
      show({ ...options, type: "success", message }),
    error: (message, options = {}) =>
      show({ ...options, type: "error", message }),
    warning: (message, options = {}) =>
      show({ ...options, type: "warning", message }),
    info: (message, options = {}) =>
      show({ ...options, type: "info", message }),
  };
})();
