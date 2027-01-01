// Site layout and navigation. Edit content.js to change the lab information.
(() => {
  const $ = s => document.querySelector(s);
  const all = s => Array.from(document.querySelectorAll(s));
  const esc = value => String(value ?? "").replace(/[&<>"']/g, c =>
    ({"&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"})[c]);
  const link = (href, label) => '<a href="' + esc(href) + '">' + esc(label) + '</a>';
  const links = obj => Object.entries(obj || {}).filter(([,url]) => url)
    .map(([label,url]) => link(url,label)).join("");
  const recentFirst = (a,b) => b.date.localeCompare(a.date);
  const email = "mailto:" + lab.email;
  const contact = link(email,lab.email);
  $("#mail").href = email;
  $("#mail").textContent = lab.email;
  $("#summary").textContent = lab.summary;
  const newsLimit = 5;
  const newsItems = [...lab.news].sort(recentFirst).map(n => {
    const date = new Date(n.date + "-01T00:00Z");
    const label = date.toLocaleDateString("en-US",{month:"short",year:"numeric",timeZone:"UTC"});
    return '<li><time datetime="' + esc(n.date) + '">' + label + '</time><span>' +
      (n.link ? link(n.link,n.text) : esc(n.text)) +
      (n.ko ? '<span lang="ko">' + esc(n.ko) + '</span>' : '') + '</span></li>';
  });
  $("#updates").innerHTML = newsItems.slice(0,newsLimit).join("");
  $("#older-updates").innerHTML = newsItems.slice(newsLimit).join("");
  $(".more-news").hidden = newsItems.length <= newsLimit;

  // Each diagram depicts a student's research area without using a portrait.
  const icons = {
    safety: '<path d="M40 8Q52 16 65 17V36Q64 57 40 71Q16 57 15 36V17Q27 16 40 8Z"/><path d="M24 46V33L34 23L49 32V41M44 46V41H54V46"/><circle cx="34" cy="23" r="4"/><circle cx="49" cy="32" r="4"/><path class="accent" d="M29 52H52"/>',
    vision: '<rect x="12" y="15" width="56" height="43" rx="6"/><path d="M21 31V24H28M52 24H59V31M21 42V49H28M52 49H59V42M30 58L24 66H56L50 58"/><path class="accent" d="M29 30L40 24L51 30V43L40 49L29 43ZM29 30L40 37L51 30M40 37V49"/>',
    reach: '<path class="accent" d="M8 52L12 42L23 40L31 49L27 59L16 61ZM23 41L30 27L46 25L55 37L48 51L32 53ZM39 28L49 10L66 11L73 29L63 47L46 46Z"/><path d="M11 54Q26 47 38 39T64 21L56 21M64 21L64 29"/><circle cx="19" cy="50" r="3"/><circle cx="38" cy="39" r="3"/>',
    force: '<path d="M10 64H70M14 64V55H28V64M21 55V39L34 18L57 29V37M50 45V37H64V45"/><circle cx="21" cy="39" r="5"/><circle cx="34" cy="18" r="5"/><circle cx="57" cy="29" r="4"/><path class="accent" d="M57 42V56M51 50L57 56L63 50M45 64V59H69V64"/>',
    docking: '<path d="M12 33V15H68V33M22 28V22H58V28"/><path class="accent" d="M40 44V30M34 36L40 30L46 36M30 34L21 50M50 34L59 50" stroke-dasharray="3 4"/><rect x="26" y="45" width="28" height="22" rx="6"/><path d="M21 51V61M59 51V61M36 56H44"/>',
  };
  function member(p) {
    const name = '<h3 class="name">' + esc(p.name) +
      (p.korean ? ' <small lang="ko">' + esc(p.korean) + '</small>' : '') + '</h3>';
    const role = '<p class="muted">' + esc(p.role) + '</p>';
    if (p.keywords) {
      return '<article class="student"><svg viewBox="0 0 80 80" aria-hidden="true">' +
        (icons[p.icon] || '') + '</svg><div>' + name + role +
        link('mailto:' + p.email,p.email) + '<p class="keywords">' +
        p.keywords.map(esc).join(' · ') + '</p></div></article>';
    }
    const degrees = p.history.map(([year,item]) => '<p><span>' + esc(year) +
      '</span><span>' + esc(item) + '</span></p>').join("");
    const courses = Object.entries(p.courses).map(([level,titles]) =>
      '<section><h4>' + esc(level) + '</h4><ul>' + titles.map(t =>
      '<li>' + esc(t) + '</li>').join('') + '</ul></section>').join('');
    return '<article class="member"><img src="' + esc(p.photo) + '" alt="' + esc(p.name) +
      '" width="590" height="787"><div>' + name + role +
      '<p>' + esc(p.bio) + '</p><p>' + esc(p.research) + '</p>' +
      '<div class="email">' + contact + ' · ' + esc(lab.office) + '</div>' +
      '<div class="links">' + links(p.links) + '</div></div></article>' +
      '<div class="bio"><h3>Education</h3>' + degrees +
      '<h3>Teaching</h3><div class="courses">' + courses + '</div></div>';
  }
  const groups = [...new Set(lab.people.map(p => p.group))];
  $("#roster").innerHTML = groups.map(group => '<h2>' + esc(group) + '</h2>' +
    lab.people.filter(p => p.group === group).map(member).join("")).join("");

  function citation(p) {
    const conference = p.type === "conference";
    const key = p.authors.split(",")[0].split(" ").pop() + p.date.slice(0,4) +
      p.title.replace(/[^a-zA-Z]/g,"").slice(0,13);
    const parts = p.details?.match(/^(\d+)(?:\((\d+)\))?, (\d+(?:–\d+)?)$/);
    const fields = {
      title: "{" + p.title.replace(/∞/g,"$\\infty$").replace(/₂/g,"$_2$") + "}",
      author: p.authors.split(", ").join(" and "),
      [conference ? "booktitle" : "journal"]: p.venue,
      year: p.date.slice(0,4),
      volume: parts?.[1], number: parts?.[2],
      pages: (parts?.[3] || (conference ? p.details?.match(/\d+–\d+$/)?.[0] : undefined))?.replace("–","--"),
      doi: p.doi, url: p.program?.split("#")[0],
    };
    return "@" + (conference ? "inproceedings" : "article") + "{" + key + ",\n" +
      Object.entries(fields).filter(([,v]) => v).map(([k,v]) => "  " + k + " = {" +
        String(v).replace(/&/g,"\\&").replace(/–/g,"--") + "}").join(",\n") + "\n}";
  }
  function paper(p) {
    const resources = { DOI:p.doi && "https://doi.org/" + p.doi, PDF:p.pdf, Program:p.program, Code:p.code };
    const field = p.type !== "conference" && lab.topJournals[p.venue];
    const rank = field ? "JCR · 2025 JIF · Top 10% in " + esc(field) : "";
    const badge = field ? '<span class="top-ten" role="img" aria-label="' + rank + '" title="' + rank +
      '"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2h8v3c0 3-1.8 5-4 5S4 8 4 5zM4 3H1.5C1.5 6 3 7.5 5 7.5M12 3h2.5c0 3-1.5 4.5-3.5 4.5M8 10v3M5 14h6"/></svg>TOP 10%</span>' : "";
    return '<article class="paper"><h3>' + esc(p.title) + '</h3><p>' +
      esc(p.authors).replaceAll("Seungyong Han","<strong>Seungyong Han</strong>") +
      '</p><p class="venue">' + badge + '<em>' + esc(p.venue) + '</em>' + (p.details ? ' · ' + esc(p.details) : '') +
      '</p><div class="links">' + links(resources) + '<details><summary>BibTeX</summary><pre>' +
      esc(citation(p)) + '</pre></details></div></article>';
  }
  const filters = all("[data-kind]");
  const byKind = kind => lab.papers.filter(p => kind === "all" || (p.type || "journal") === kind);
  function renderPapers(kind) {
    const papers = byKind(kind).sort(recentFirst);
    const years = [...new Set(papers.map(p => p.date.slice(0,4)))];
    $("#papers").innerHTML = years.map(year =>
      '<section class="paper-year"><h2>' + esc(year) + '</h2><div>' +
      papers.filter(p => p.date.startsWith(year)).map(paper).join("") + '</div></section>').join("");
    filters.forEach(b => b.setAttribute("aria-pressed", b.dataset.kind === kind));
  }
  filters.forEach(b => {
    b.textContent += " (" + byKind(b.dataset.kind).length + ")";
    b.addEventListener("click", () => renderPapers(b.dataset.kind));
  });
  renderPapers("all");

  function project(p) {
    const fields = [["지급기관",p.funder],["연구비",p.budget],["연구기간",p.period],[p.outputType,p.output]];
    const src = esc(p.image);
    return '<article class="project" lang="ko"><a class="figure" href="' + src +
      '" target="_blank" rel="noopener" aria-label="' + esc(p.title) +
      ' 그림 크게 보기"><img loading="lazy" src="' + src + '" alt=""></a><div>' +
      (p.program ? '<p class="program">' + esc(p.program) + '</p>' : '') +
      '<h3>' + esc(p.title) + '</h3><dl>' + fields.map(([label,value]) =>
        '<dt>' + esc(label) + '</dt><dd>' + esc(value || '—') + '</dd>').join('') +
      '</dl></div></article>';
  }
  const statuses = {ongoing:["Ongoing","진행 중"], completed:["Completed","종료"]};
  $("#research").innerHTML = '<div class="project-nav">' +
    Object.entries(statuses).map(([status,[name,ko]]) =>
      '<a href="#' + status + '">' + name + ' <span lang="ko">' + ko + '</span></a>').join('') +
    '</div>' + Object.entries(statuses).map(([status,[name,ko]]) => {
      const items = lab.projects.filter(p => p.status === status);
      return '<section id="' + status + '"><h2>' + name + ' <small lang="ko">' +
        ko + ' · ' + items.length + '</small></h2>' + items.map(project).join('') + '</section>';
    }).join('');

  $("#join-us").innerHTML = '<p>' + esc(lab.join.en) + '</p><h2 lang="ko">학부연구생 및 대학원생 모집</h2>' +
    '<p lang="ko">' + esc(lab.join.ko) + '</p><address>Prof. Seungyong Han · 한승용<br>' + contact +
    '<br>' + esc(lab.office) + ' · Jeonbuk National University<br>567 Baekje-daero, Deokjin-gu, Jeonju, Republic of Korea</address>';

  const button = $(".menu");
  const close = () => button.setAttribute("aria-expanded","false");
  button.addEventListener("click", () => button.setAttribute("aria-expanded", button.getAttribute("aria-expanded") !== "true"));
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && button.getAttribute("aria-expanded") === "true") { close(); button.focus(); }
  });
  const originalTitle = document.title;
  const nav = all("nav a");
  function showPage() {
    const anchor = location.hash.slice(1);
    const isProject = Object.hasOwn(statuses,anchor);
    const chosen = nav.find(a => a.hash === (isProject ? "#projects" : location.hash)) || nav[0];
    nav.forEach(a => a === chosen ? a.setAttribute("aria-current","page") : a.removeAttribute("aria-current"));
    all("[data-page]").forEach(section => section.hidden = "#" + section.dataset.page !== chosen.hash);
    document.title = chosen === nav[0] ? originalTitle : chosen.textContent + " · DSCL | Jeonbuk National University";
    close();
    if (isProject) document.getElementById(anchor).scrollIntoView();
    else if (location.hash !== "#main") window.scrollTo(0,0);
  }
  $("header").addEventListener("click",e => { if (e.target.closest("a")) close(); });
  window.addEventListener("hashchange",() => {
    if (location.hash !== "#main") showPage();
    $("#main").focus({preventScroll:true});
  });
  showPage();
})();
