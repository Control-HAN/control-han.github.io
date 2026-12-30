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
  $("#updates").innerHTML = [...lab.news].sort(recentFirst).map(n => {
    const date = new Date(n.date + "-01T00:00Z");
    const label = date.toLocaleDateString("en-US",{month:"short",year:"numeric",timeZone:"UTC"});
    return '<li><time datetime="' + esc(n.date) + '">' + label + '</time><span>' +
      (n.link ? link(n.link,n.text) : esc(n.text)) + '</span></li>';
  }).join("");

  function member(p) {
    const portrait = p.photo ? '<img src="' + esc(p.photo) + '" alt="' + esc(p.name) + '">' : "";
    const timeline = p.history?.map(([date,item]) => '<p><span>' + esc(date) + '</span><span>' + esc(item) + '</span></p>').join("");
    const courses = p.courses?.map(title => '<li>' + esc(title) + '</li>').join("");
    return '<article class="member' + (portrait ? '' : ' no-photo') + '">' + portrait +
      '<div><h3 class="name">' + esc(p.name) + (p.korean ? ' <small lang="ko">' + esc(p.korean) + '</small>' : '') + '</h3>' +
      (p.role ? '<p class="muted">' + esc(p.role) + '</p>' : '') +
      (p.bio ? '<p>' + esc(p.bio) + '</p>' : '') +
      (p.contact ? '<div class="email">' + contact + ' · ' + esc(lab.office) + '</div>' : '') +
      (p.links ? '<div class="links">' + links(p.links) + '</div>' : '') + '</div></article>' +
      (timeline || courses ? '<div class="bio">' +
        (timeline ? '<h3>Education &amp; Appointments</h3>' + timeline : '') +
        (courses ? '<h3>Teaching</h3><ul>' + courses + '</ul>' : '') + '</div>' : '');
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
    return '<article class="paper"><h3>' + esc(p.title) + '</h3><p>' +
      esc(p.authors).replaceAll("Seungyong Han","<strong>Seungyong Han</strong>") +
      '</p><p class="venue"><em>' + esc(p.venue) + '</em>' + (p.details ? ' · ' + esc(p.details) : '') +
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

  // Small illustrative diagrams for each research area.
  const icon = {
    manipulator:'<path d="M35 143h175M57 142v-13h40v13M78 129V99l-26-51 83 14 32 33v13" stroke-width="10"/><g fill="white"><circle cx="78" cy="99" r="11"/><circle cx="52" cy="48" r="12"/><circle cx="135" cy="62" r="11"/></g><path d="M154 124v-16h26v16"/><rect fill="#f2ae1d" stroke="none" x="159" y="125" width="16" height="16"/>',
    prediction:'<path d="M26 30v110h189" stroke="#b1bdc6" stroke-width="2"/><path d="M26 105Q50 36 85 92T143 78T209 43" stroke="#dc9b11" stroke-dasharray="4 7"/><path d="M26 110Q50 50 85 96T143 79T209 51"/><path d="M105 28v112" stroke="#8499aa" stroke-dasharray="2 6" stroke-width="2"/><circle cx="105" cy="110" r="6" fill="white"/>',
    samples:'<path d="M23 30v111h193" stroke="#b1bdc6" stroke-width="2"/><path d="M24 116C67 116 61 39 103 65S150 115 209 43" stroke="#e1a01b"/><path d="M24 116H54V97H76V63H114V73H139V88H184V69H208"/><g fill="white">' + [[54,97],[76,63],[114,73],[139,88],[184,69],[208,44]].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="4"/>').join("")+'</g>',
    drone:'<path d="M53 59l134 37m-134 0 134-37M53 96V82m134 14V82M53 59V43m134 16V43" stroke-width="6"/><path d="M104 79l-9 28m41-28 9 28m-55 0h13m35 0h13"/><rect x="91" y="65" width="58" height="22" rx="9" fill="#fff"/><g stroke="#d99709"><ellipse cx="53" cy="43" rx="28" ry="6"/><ellipse cx="187" cy="43" rx="28" ry="6"/><ellipse cx="53" cy="82" rx="28" ry="6"/><ellipse cx="187" cy="82" rx="28" ry="6"/></g><path d="M54 134h132" stroke="#a9b8c6" stroke-width="2"/>',
    mobile:'<path d="M23 128C118 142 93 27 209 42" stroke="#dc9900" stroke-dasharray="5 8"/>' + [[55,126,-14],[116,82,-51],[186,43,-10]].map(([x,y,a])=>'<g transform="translate('+x+' '+y+') rotate('+a+')"><rect x="-18" y="-13" rx="4" width="36" height="26" fill="#fff"/><path d="M-12-16H3m-15 32H3" stroke-width="6"/><path d="M-5 0H9l-5-5m5 5-5 5"/></g>').join(""),
  };
  function diagram(image) {
    if (!image) return "";
    return icon[image] ? '<svg aria-hidden="true" viewBox="0 0 240 172" fill="none" stroke="#263f56" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">' + icon[image] + '</svg>' :
      '<img src="' + esc(image) + '" alt="">';
  }
  $("#research").innerHTML = lab.projects.map(p =>
    '<article class="project' + (p.image ? '' : ' no-photo') + '">' + diagram(p.image) +
    '<div><h2>' + esc(p.title) + '</h2><p>' + esc(p.question) + '</p><p>' + esc(p.text) +
    '</p><div class="links">' + links(p.links) + '</div></div></article>').join("");
  $("#join-us").innerHTML = '<p>' + esc(lab.join.en) + '</p><h2 lang="ko">학부연구생 및 대학원생 모집</h2>' +
    '<p lang="ko">' + esc(lab.join.ko) + '</p><address>Prof. Seungyong Han · 한승용<br>' + contact +
    '<br>' + esc(lab.office) + ' · Jeonbuk National University<br>567 Baekje-daero, Deokjin-gu, Jeonju, Republic of Korea</address>' +
    '<div class="links">' + link("#projects","Explore our projects") + link("#publications","Read our papers") + '</div>';

  const button = $(".menu");
  const close = () => button.setAttribute("aria-expanded","false");
  button.addEventListener("click", () => button.setAttribute("aria-expanded", button.getAttribute("aria-expanded") !== "true"));
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && button.getAttribute("aria-expanded") === "true") { close(); button.focus(); }
  });
  const originalTitle = document.title;
  const nav = all("nav a");
  function showPage() {
    const chosen = nav.find(a => a.hash === location.hash) || nav[0];
    nav.forEach(a => a === chosen ? a.setAttribute("aria-current","page") : a.removeAttribute("aria-current"));
    all("[data-page]").forEach(section => section.hidden = "#" + section.dataset.page !== chosen.hash);
    document.title = chosen === nav[0] ? originalTitle : chosen.textContent + " · DSCL | Jeonbuk National University";
    close();
  }
  $("header").addEventListener("click",e => { if (e.target.closest("a")) close(); });
  window.addEventListener("hashchange",() => {
    if (location.hash !== "#main") { showPage(); window.scrollTo(0,0); }
    $("#main").focus({preventScroll:true});
  });
  showPage();
})();
