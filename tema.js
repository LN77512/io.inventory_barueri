(function () {
  const estilo = document.createElement("style");
  estilo.textContent = `
  @media screen {
    html.escuro { color-scheme: dark; }
    html.escuro body { background:#0b1120; color:#e5e7eb; }
    html.escuro .app-container, html.escuro .login-card { background:#111827; color:#e5e7eb; }
    html.escuro header { border-color:#374151; }
    html.escuro header h1, html.escuro .login-card h2, html.escuro .login-card h3 { color:#93c5fd !important; }
    html.escuro .user-badge, html.escuro .login-subtitle, html.escuro .input-group label,
    html.escuro .date-filter-group, html.escuro .paginacao { color:#cbd5e1 !important; }
    html.escuro .form-container { background:#1f2937; border-color:#374151; }
    html.escuro input, html.escuro select { background:#0f172a; color:#e5e7eb; border-color:#475569 !important; }
    html.escuro .tab-btn { background:#1f2937; color:#cbd5e1; }
    html.escuro .tab-btn.active { background:#2563eb; color:#fff; }
    html.escuro th { background:#1e293b; }
    html.escuro td { border-color:#374151; }
    html.escuro tr:hover { background:#1f2937; }
    html.escuro tr.linha-critica { background:#4c1d24; color:#fecaca; }
    html.escuro tr.linha-excedida { background:#7f1d1d; color:#fff; }
    html.escuro .alerta-estoque, html.escuro .alerta-excesso { background:#4c1d24; color:#fecaca; border-color:#7f1d1d; }
  }`;
  document.head.appendChild(estilo);

  const botao = document.createElement("button");
  botao.type = "button";
  botao.className = "btn-logout";

  function aplicar(escuro) {
    document.documentElement.classList.toggle("escuro", escuro);
    botao.textContent = escuro ? "☀️ Modo claro" : "🌙 Modo escuro";
  }

  botao.addEventListener("click", () => {
    const escuro = !document.documentElement.classList.contains("escuro");
    aplicar(escuro);
    localStorage.setItem("thales_tema", escuro ? "escuro" : "claro");
  });

  document.querySelector(".user-badge").prepend(botao);
  aplicar(localStorage.getItem("thales_tema") === "escuro");
})();