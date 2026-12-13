// Hellcome to Transylvania · a página de venda: o pavio que queima ao descer, os vídeos que só tocam quando aparecem, e o impostor do elenco.
(() => {
  const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const raiz = document.documentElement; raiz.classList.remove("sem-js");
  const pavio = document.querySelector(".pavio"), topo = document.querySelector(".topo");

  // o pavio queima conforme a página desce; no fim, a bomba treme
  function queimar() {
    const max = raiz.scrollHeight - innerHeight, p = max > 0 ? Math.min(1, scrollY / max) : 0;
    raiz.style.setProperty("--p", `calc(${(p * 100).toFixed(2)}% - ${(p * 26).toFixed(1)}px)`);
    pavio.classList.toggle("fim", p > .985); topo.classList.toggle("cheio", scrollY > 40);
  }
  addEventListener("scroll", queimar, { passive: true }); addEventListener("resize", queimar); queimar();

  // os vídeos carregam e tocam só quando entram na tela, e param quando saem
  const videos = [...document.querySelectorAll("video[data-src]")];
  const olho = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target;
    if (e.isIntersecting) { if (!v.src) { v.src = v.dataset.src; v.load(); } if (!calmo) v.play().catch(() => {}); }
    else if (!v.paused) v.pause();
  }), { rootMargin: "200px 0px" });
  videos.forEach(v => olho.observe(v));
  const fundo = document.querySelector(".abertura .fundo"); if (calmo && fundo) { fundo.pause(); fundo.removeAttribute("autoplay"); }

  // as coisas surgem ao descer
  const surge = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visto"); surge.unobserve(e.target); } }), { threshold: .12 });
  document.querySelectorAll("[data-surge]").forEach(el => surge.observe(el));

  // um dos hóspedes é impostor, e cada visita sorteia outro. No toque, sem mouse, ele falha sozinho de vez em quando
  const cartas = document.querySelectorAll(".carta");
  if (cartas.length) {
    const falso = cartas[Math.floor(Math.random() * cartas.length)]; falso.classList.add("impostor");
    if (!calmo && matchMedia("(hover: none)").matches) setInterval(() => { falso.classList.add("falhando"); setTimeout(() => falso.classList.remove("falhando"), 900); }, 6500);
  }

  // "Ver o trailer" desce até ele e dá o play, com som
  const trailer = document.getElementById("trailer-video");
  document.querySelectorAll("[data-ver-trailer]").forEach(a => a.addEventListener("click", ev => {
    ev.preventDefault(); document.getElementById("trailer").scrollIntoView({ behavior: calmo ? "auto" : "smooth" }); setTimeout(() => trailer.play().catch(() => {}), calmo ? 0 : 700);
  }));
})();
