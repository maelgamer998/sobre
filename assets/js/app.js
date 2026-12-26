(() => {
  const config = window.PORTFOLIO_CONFIG || {};
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  let language = localStorage.getItem("portfolio-language") || "pt";
  const translations = {
    pt: {
      navAbout:"Sobre",navProjects:"Projetos",navStack:"Tecnologias",navGithub:"GitHub",navContact:"Contato",letsTalk:"Vamos conversar",
      availability:"CRIANDO E EVOLUINDO PROJETOS DIGITAIS",heroKicker:"DESENVOLVIMENTO • TECNOLOGIA • CRIATIVIDADE",
      heroTitle:'Transformando ideias em<br><span class="gradient-text">soluções digitais.</span>',
      heroDescription:"Sou um desenvolvedor que gosta de transformar necessidades reais em sistemas e experiências digitais funcionais, intuitivas e bem construídas.",
      seeProjects:"Explorar projetos",basedBrazil:"Brasil · Desenvolvedor independente",systemReady:"SISTEMA PRONTO",alwaysLearning:"Sempre evoluindo",scroll:"ROLE PARA DESCOBRIR",
      aboutIndex:"QUEM SOU",aboutTitle:'Mais do que código.<br><span class="muted-title">Construção de ideias.</span>',
      aboutSide:"Tecnologia como ferramenta para simplificar processos e criar experiências melhores.",
      aboutP1:"Acredito que um bom projeto começa entendendo o problema. Gosto de planejar, experimentar, desenvolver e ajustar até chegar a uma solução que faça sentido para quem vai utilizar.",
      aboutP2:"Tenho interesse especial por sistemas web, painéis administrativos, automação de processos e interfaces modernas. Trabalho principalmente com PHP, MySQL, JavaScript, HTML e CSS, sempre buscando aprender novas ferramentas e melhorar a qualidade do que construo.",
      aboutP3:"Me identifico com desafios práticos: pegar uma ideia, organizar as peças e transformar tudo em algo útil, acessível e funcional.",
      principle1Title:"Praticidade",principle1Text:"Soluções que resolvem problemas reais.",principle2Title:"Evolução",principle2Text:"Aprendizado constante em cada projeto.",principle3Title:"Atenção aos detalhes",principle3Text:"Organização, usabilidade e consistência.",
      projectsIndex:"TRABALHOS SELECIONADOS",projectsTitle:'Projetos que saíram<br><span class="muted-title">do papel.</span>',projectsSide:"Uma seleção de sistemas, plataformas e experiências digitais desenvolvidas.",
      filterAll:"Todos",filterSystems:"Sistemas",filterWebsites:"Sites",filterStores:"Lojas",projectsNote:"Alguns projetos estão em evolução. Os links de demonstração podem ser atualizados no arquivo de configuração.",
      stackIndex:"FERRAMENTAS",stackTitle:'Tecnologias para<br><span class="muted-title">tirar ideias do papel.</span>',stackSide:"Ferramentas que utilizo para desenvolver, estruturar e dar vida aos projetos.",
      githubTitle:'Atividade no<br><span class="muted-title">GitHub.</span>',githubSide:"Dados carregados diretamente da API pública do GitHub. Atualização automática ao visitar a página.",
      githubLoading:"Carregando informações públicas...",repositories:"Repositórios",followers:"Seguidores",following:"Seguindo",recentRepos:"Repositórios recentes",loadingRepos:"Buscando repositórios...",apiNote:"Configure seu usuário em assets/js/config.js para carregar seus dados.",
      contactIndex:"CONTATO",contactTitle:'Tem uma ideia?<br><span class="gradient-text">Vamos construir.</span>',contactText:"Estou aberto a conhecer projetos, trocar experiências e conversar sobre tecnologia.",sendEmail:"Enviar um e-mail ↗",
      footerText:"Feito com intenção, curiosidade e código.",rights:"Todos os direitos reservados.",openProject:"Abrir projeto",sourceCode:"Código-fonte",noLink:"Link em breve",apiError:"Não foi possível carregar os dados. Confira o usuário no arquivo config.js."
    },
    en: {
      navAbout:"About",navProjects:"Projects",navStack:"Technologies",navGithub:"GitHub",navContact:"Contact",letsTalk:"Let's talk",
      availability:"BUILDING AND IMPROVING DIGITAL PROJECTS",heroKicker:"DEVELOPMENT • TECHNOLOGY • CREATIVITY",
      heroTitle:'Turning ideas into<br><span class="gradient-text">digital solutions.</span>',
      heroDescription:"I'm a developer who enjoys turning real needs into functional, intuitive and well-crafted systems and digital experiences.",
      seeProjects:"Explore projects",basedBrazil:"Brazil · Independent developer",systemReady:"SYSTEM READY",alwaysLearning:"Always improving",scroll:"SCROLL TO DISCOVER",
      aboutIndex:"WHO I AM",aboutTitle:'More than code.<br><span class="muted-title">Building ideas.</span>',
      aboutSide:"Technology as a tool to simplify processes and create better experiences.",
      aboutP1:"I believe a good project starts with understanding the problem. I enjoy planning, experimenting, developing and refining until the solution makes sense for the people who will use it.",
      aboutP2:"I'm especially interested in web systems, admin dashboards, process automation and modern interfaces. I mainly work with PHP, MySQL, JavaScript, HTML and CSS, always looking to learn new tools and improve the quality of what I build.",
      aboutP3:"I enjoy practical challenges: taking an idea, organizing the pieces and turning it into something useful, accessible and functional.",
      principle1Title:"Practicality",principle1Text:"Solutions that solve real problems.",principle2Title:"Growth",principle2Text:"Continuous learning in every project.",principle3Title:"Attention to detail",principle3Text:"Organization, usability and consistency.",
      projectsIndex:"SELECTED WORK",projectsTitle:'Projects brought<br><span class="muted-title">to life.</span>',projectsSide:"A selection of systems, platforms and digital experiences I've worked on.",
      filterAll:"All",filterSystems:"Systems",filterWebsites:"Websites",filterStores:"Stores",projectsNote:"Some projects are still evolving. Demo links can be updated in the configuration file.",
      stackIndex:"TOOLKIT",stackTitle:'Technologies to<br><span class="muted-title">bring ideas to life.</span>',stackSide:"Tools I use to develop, structure and bring projects to life.",
      githubTitle:'Activity on<br><span class="muted-title">GitHub.</span>',githubSide:"Data fetched directly from the public GitHub API. Automatically refreshed when the page is visited.",
      githubLoading:"Loading public information...",repositories:"Repositories",followers:"Followers",following:"Following",recentRepos:"Recent repositories",loadingRepos:"Fetching repositories...",apiNote:"Set your username in assets/js/config.js to load your data.",
      contactIndex:"CONTACT",contactTitle:'Have an idea?<br><span class="gradient-text">Let’s build it.</span>',contactText:"I'm open to discovering projects, exchanging ideas and talking about technology.",sendEmail:"Send an email ↗",
      footerText:"Made with purpose, curiosity and code.",rights:"All rights reserved.",openProject:"Open project",sourceCode:"Source code",noLink:"Link coming soon",apiError:"Could not load data. Check the username in config.js."
    }
  };

  function applyLanguage() {
    const t = translations[language];
    document.documentElement.lang = language === "pt" ? "pt-BR" : "en";
    $$("[data-i18n]").forEach(el => { const key = el.dataset.i18n; if (t[key]) el.textContent = t[key]; });
    $$("[data-i18n-html]").forEach(el => { const key = el.dataset.i18nHtml; if (t[key]) el.innerHTML = t[key]; });
    $("#langToggle").textContent = language === "pt" ? "EN" : "PT-BR";
    localStorage.setItem("portfolio-language", language);
    renderProjects(activeFilter);
    if (githubLoaded) loadGitHub();
  }

  let activeFilter = "all";
  function renderProjects(filter = "all") {
    const projects = config.projects || [];
    const filtered = projects.filter(p => filter === "all" || p.category === filter);
    $("#projectCount").textContent = `${String(filtered.length).padStart(2,"0")} ${language === "pt" ? "PROJETOS" : "PROJECTS"}`;
    $("#projectsGrid").innerHTML = filtered.map(p => {
      const desc = p.description?.[language] || p.description?.pt || "";
      const status = p.status?.[language] || p.status?.pt || "";
      const category = p.categoryLabel?.[language] || p.categoryLabel?.pt || "";
      const href = p.url || p.repo || "";
      const action = href ? `<a class="project-link" href="${escapeAttr(href)}" target="_blank" rel="noreferrer">${language === "pt" ? "Visitar projeto" : "Visit project"} <span>↗</span></a>` : `<span class="project-link disabled">${translations[language].noLink}</span>`;
      return `<article class="project-card reveal" data-category="${p.category}">
        <div class="project-art art-${escapeAttr(p.visual || "default")}"><div class="art-grid"></div><span class="art-number">${p.number}</span><div class="art-window"><span></span><span></span><span></span><div class="art-lines"><i></i><i></i><i></i></div></div><div class="art-label">${escapeHTML(p.name)}</div><div class="art-cross">✳</div></div>
        <div class="project-info"><div class="project-topline"><span>${escapeHTML(category)}</span><span class="project-status"><i></i>${escapeHTML(status)}</span></div><h3>${escapeHTML(p.name)}</h3><p>${escapeHTML(desc)}</p><div class="tag-list">${(p.stack || []).map(s => `<span>${escapeHTML(s)}</span>`).join("")}</div><div class="project-bottom">${action}${p.repo ? `<a class="source-link" href="${escapeAttr(p.repo)}" target="_blank" rel="noreferrer">GitHub ↗</a>` : ""}</div></div>
      </article>`;
    }).join("");
    observeReveals();
  }
  function escapeHTML(s) { return String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }
  function escapeAttr(s) { return escapeHTML(s); }

  let githubLoaded = false;
  async function loadGitHub() {
    const username = (config.githubUsername || "").trim();
    const valid = username && username !== "SEU_USUARIO_GITHUB";
    if (!valid) {
      $("#githubName").textContent = config.name || "GitHub profile";
      $("#githubHandle").textContent = "@seu-usuario";
      $("#githubBio").textContent = translations[language].apiNote;
      $("#repoList").innerHTML = `<div class="repo-empty">${translations[language].apiNote}</div>`;
      return;
    }
    try {
      const [userRes, repoRes] = await Promise.all([
        fetch(`https://api.github.com/users/${encodeURIComponent(username)}`),
        fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=6`)
      ]);
      if (!userRes.ok || !repoRes.ok) throw new Error("GitHub API response");
      const user = await userRes.json();
      const repos = await repoRes.json();
      $("#githubName").textContent = user.name || user.login;
      $("#githubHandle").textContent = "@" + user.login;
      $("#githubBio").textContent = user.bio || (language === "pt" ? "Desenvolvedor e criador de projetos digitais." : "Developer and builder of digital projects.");
      $("#githubAvatar").innerHTML = `<img src="${escapeAttr(user.avatar_url)}" alt="">`;
      $("#repoTotal").textContent = user.public_repos;
      $("#followersTotal").textContent = user.followers;
      $("#followingTotal").textContent = user.following;
      $("#gistsTotal").textContent = user.public_gists;
      $("#githubProfileLink").href = user.html_url;
      $("#githubUpdated").textContent = language === "pt" ? "Atualizado agora" : "Just updated";
      $("#repoList").innerHTML = repos.map(r => `<a class="repo-row" href="${escapeAttr(r.html_url)}" target="_blank" rel="noreferrer"><span class="repo-icon">⌘</span><span class="repo-main"><b>${escapeHTML(r.name)}</b><small>${escapeHTML(r.description || (language === "pt" ? "Sem descrição" : "No description"))}</small></span><span class="repo-language">${escapeHTML(r.language || "—")}</span><span class="repo-arrow">↗</span></a>`).join("") || `<div class="repo-empty">${language === "pt" ? "Nenhum repositório público encontrado." : "No public repositories found."}</div>`;
      $$("[data-github-link]").forEach(a => a.href = user.html_url);
      githubLoaded = true;
    } catch (err) {
      $("#githubBio").textContent = translations[language].apiError;
      $("#repoList").innerHTML = `<div class="repo-empty">${translations[language].apiError}</div>`;
    }
  }

  $("#langToggle").addEventListener("click", () => { language = language === "pt" ? "en" : "pt"; applyLanguage(); });
  $("#projectFilters").addEventListener("click", e => {
    const btn = e.target.closest("[data-filter]"); if (!btn) return;
    activeFilter = btn.dataset.filter;
    $$(".filter").forEach(b => b.classList.toggle("active", b === btn));
    renderProjects(activeFilter);
  });
  const menu = $("#mainNav"), menuToggle = $("#menuToggle");
  menuToggle.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    menuToggle.classList.toggle("active", open);
    menuToggle.setAttribute("aria-expanded", String(open));
  });
  $$("#mainNav a").forEach(a => a.addEventListener("click", () => { menu.classList.remove("open"); menuToggle.classList.remove("active"); menuToggle.setAttribute("aria-expanded","false"); }));
  $("#currentYear").textContent = new Date().getFullYear();
  $("#emailLink").href = config.email && config.email !== "SEU_EMAIL" ? `mailto:${config.email}` : "mailto:SEU_EMAIL";
  applyLanguage();
  loadGitHub();

  let observer;
  function observeReveals() {
    if (!("IntersectionObserver" in window)) { $$(".reveal").forEach(el => el.classList.add("visible")); return; }
    if (observer) observer.disconnect();
    observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    $$(".reveal:not(.visible)").forEach(el => observer.observe(el));
  }
  observeReveals();
  const header = $(".topbar");
  window.addEventListener("scroll", () => header.classList.toggle("scrolled", window.scrollY > 20), { passive: true });
})();
