document.addEventListener("DOMContentLoaded", () => {
  // Função para scroll suave
  const scrollToSection = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  // Botões principais
  document.querySelectorAll(".btn").forEach((btn) => {
    if (btn.textContent.includes("Agendar"))
      btn.addEventListener("click", () => scrollToSection("#contato"));
    if (btn.textContent.includes("Ver serviços"))
      btn.addEventListener("click", () => scrollToSection("#servicos"));
  });

  // Botões de voltar ao topo
  document.querySelectorAll(".back-section").forEach((btn) => {
    btn.addEventListener("click", () => scrollToSection("header"));
  });

  // Formulário de agendamento
  const form = document.querySelector(".form");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const nome = form
      .querySelector("input[placeholder='Seu nome']")
      .value.trim();
    const tel = form
      .querySelector("input[placeholder='(11) 99999-9999']")
      .value.trim();

    if (!nome || !tel) {
      alert("Por favor, preencha nome e telefone antes de enviar 💈");
      return;
    }

    form.innerHTML = `
      <div style="text-align:center;padding:20px;animation:fadeIn .6s ease;">
        <h3>Obrigado, ${nome.split(" ")[0]}!</h3>
        <p class="small">Seu agendamento foi recebido com sucesso.<br>Entraremos em contato em breve! ✂️</p>
        <button class="btn back-section">Voltar para o início</button>
      </div>
    `;

    form
      .querySelector(".back-section")
      .addEventListener("click", () => scrollToSection("header"));
  });

  // Menu responsivo
  const header = document.querySelector("header");
  const nav = document.querySelector("nav");
  const btnMenu = document.createElement("button");
  btnMenu.className = "menu-btn";
  btnMenu.innerHTML = "☰";
  btnMenu.style.display = "none";
  btnMenu.style.background = "none";
  btnMenu.style.border = "none";
  btnMenu.style.color = "var(--accent)";
  btnMenu.style.fontSize = "26px";
  btnMenu.style.cursor = "pointer";
  header.insertBefore(btnMenu, nav);

  const updateMenu = () => {
    if (window.innerWidth < 600) {
      btnMenu.style.display = "block";
      nav.style.display = "none";
    } else {
      btnMenu.style.display = "none";
      nav.style.display = "flex";
      nav.style.flexDirection = "row";
      nav.style.background = "transparent";
      nav.style.padding = "0";
      nav.style.borderRadius = "0";
    }
  };

  btnMenu.addEventListener("click", () => {
    nav.style.display = nav.style.display === "flex" ? "none" : "flex";
    nav.style.flexDirection = "column";
    nav.style.background = "rgba(0,0,0,0.6)";
    nav.style.padding = "10px 20px";
    nav.style.borderRadius = "10px";
  });

  window.addEventListener("resize", updateMenu);
  updateMenu();

  // Fade-in de elementos ao entrar na viewport
  const fadeEls = document.querySelectorAll(
    ".service, .about, .gallery img, .contact"
  );
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("visible");
      });
    },
    { threshold: 0.2 }
  );
  fadeEls.forEach((el) => observer.observe(el));
});
