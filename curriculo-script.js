/* =============================================
   ANTONIO VILAS BOAS NETO — CURRÍCULO SIMPLES
   script.js — Interatividade básica e organizada
   ============================================= */

// =============================================
// 1. MENU MOBILE (hamburguer)
// =============================================

const navToggle = document.getElementById("navToggle");
const navMenu   = document.getElementById("navMenu");

// Alterna abertura/fechamento do menu ao clicar no hamburguer
navToggle.addEventListener("click", function () {
  navToggle.classList.toggle("aberto");
  navMenu.classList.toggle("aberto");
});

// Fecha o menu ao clicar em qualquer link de navegação
document.querySelectorAll(".nav-link").forEach(function (link) {
  link.addEventListener("click", function () {
    navToggle.classList.remove("aberto");
    navMenu.classList.remove("aberto");
  });
});

// =============================================
// 2. LINK ATIVO NA NAVBAR (destaca a seção atual)
// =============================================

const secoes  = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

// Usa IntersectionObserver para detectar qual seção está visível
const observerNav = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        // Remove a classe ativo de todos os links
        navLinks.forEach(function (l) { l.classList.remove("ativo"); });

        // Adiciona ao link correspondente à seção visível
        const id = entry.target.getAttribute("id");
        const linkAtivo = document.querySelector('.nav-link[href="#' + id + '"]');
        if (linkAtivo) linkAtivo.classList.add("ativo");
      }
    });
  },
  {
    rootMargin: "-40% 0px -55% 0px", // aciona quando a seção está no centro da tela
    threshold: 0
  }
);

secoes.forEach(function (secao) { observerNav.observe(secao); });

// =============================================
// 3. ANIMAÇÃO DAS BARRAS DE HABILIDADE
// =============================================

const barras = document.querySelectorAll(".skill-fill");

// Anima cada barra assim que entra na área visível da tela
const observerBarras = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        var barra   = entry.target;
        var largura = barra.getAttribute("data-w"); // valor em %
        barra.style.width = largura + "%";
        observerBarras.unobserve(barra); // para de observar depois de animar
      }
    });
  },
  { threshold: 0.3 }
);

barras.forEach(function (b) { observerBarras.observe(b); });

// =============================================
// 4. BOTÃO VOLTAR AO TOPO
// =============================================

const btnTopo = document.getElementById("toTop");

// Mostra o botão quando o usuário rolar mais de 400px
window.addEventListener("scroll", function () {
  if (window.scrollY > 400) {
    btnTopo.classList.add("visivel");
  } else {
    btnTopo.classList.remove("visivel");
  }
});

// Rola suavemente ao topo ao clicar
btnTopo.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// =============================================
// 5. ANO ATUAL NO RODAPÉ
// =============================================

document.getElementById("ano").textContent = new Date().getFullYear();

// =============================================
// 6. FORMULÁRIO DE CONTATO — validação simples
// =============================================

function enviarForm() {
  var nome  = document.getElementById("f-nome").value.trim();
  var email = document.getElementById("f-email").value.trim();
  var msg   = document.getElementById("f-msg").value.trim();

  // Verifica se os campos estão preenchidos
  if (!nome || !email || !msg) {
    // Destaca o campo vazio com bordinha vermelha
    destacarVazio("f-nome");
    destacarVazio("f-email");
    destacarVazio("f-msg");
    return;
  }

  // Verifica formato básico de e-mail
  if (!emailValido(email)) {
    var campo = document.getElementById("f-email");
    campo.style.borderColor = "#ef4444";
    setTimeout(function () { campo.style.borderColor = ""; }, 2500);
    return;
  }

  // Simula envio: esconde o formulário e mostra mensagem de sucesso
  document.getElementById("form-fields").classList.add("hidden");
  document.getElementById("form-ok").classList.remove("hidden");
}

// Destaca campo vazio por 2.5s
function destacarVazio(idCampo) {
  var el = document.getElementById(idCampo);
  if (!el.value.trim()) {
    el.style.borderColor = "#ef4444";
    setTimeout(function () { el.style.borderColor = ""; }, 2500);
  }
}

// Expressão regular básica para validar e-mail
function emailValido(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
