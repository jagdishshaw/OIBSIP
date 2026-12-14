(() => {
  const profile = window.PORTFOLIO_DATA || {};
  const byId = (id) => document.getElementById(id);
  const make = (tag, className, value) => { const el = document.createElement(tag); if (className) el.className = className; if (value !== undefined) el.textContent = value; return el; };

  byId("year").textContent = new Date().getFullYear();
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");
  menuButton.addEventListener("click", () => { const open = menuButton.getAttribute("aria-expanded") !== "true"; menuButton.setAttribute("aria-expanded", String(open)); menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation"); nav.classList.toggle("open", open); });
  nav.addEventListener("click", (event) => { if (event.target.closest("a")) { nav.classList.remove("open"); menuButton.setAttribute("aria-expanded", "false"); menuButton.setAttribute("aria-label", "Open navigation"); } });

  // The JS monogram's orbit is intentionally gentle and stops when motion is reduced.
  const initials = document.querySelectorAll(".brand-mark");
  initials.forEach((mark) => mark.setAttribute("aria-label", "Jagdish Shaw monogram"));
  const photo = byId("profile-photo");
  photo.addEventListener("error", () => { photo.hidden = true; document.querySelector(".avatar-initials").classList.add("visible"); }, { once: true });
  const role = byId("typed-role");
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches && profile.roles?.length) {
    let word = 0, char = profile.roles[0].length, deleting = true;
    const type = () => { const current = profile.roles[word]; role.textContent = current.slice(0, char); if (deleting) { char--; if (char < 0) { deleting = false; word = (word + 1) % profile.roles.length; char = 0; } } else { char++; if (char > profile.roles[word].length) { deleting = true; setTimeout(type, 1250); return; } } setTimeout(type, deleting ? 48 : 85); };
    setTimeout(type, 1800);
  }

  const educationList = byId("education-list");
  (profile.education || []).forEach((item) => {
    const row = make("article", "timeline-item education-card");
    const schoolLogo = make("span", "school-logo");
    const schoolImage = document.createElement("img"); schoolImage.src = item.logo; schoolImage.alt = `${item.school} logo`;
    schoolImage.addEventListener("error", () => { schoolImage.hidden = true; schoolLogo.classList.add("fallback"); }, { once: true });
    schoolLogo.append(schoolImage, make("span", "school-initials", item.school.startsWith("RVS") ? "RVS" : "JNV"));
    const detail = make("div", "timeline-detail education-detail");
    const title = make("div", "education-title"); title.append(make("h3", "", item.degree), make("p", "", item.school));
    const meta = make("div", "education-meta");
    [["▦", item.years], ["♧", item.level], ["✦", item.status]].forEach(([icon, label], index) => { const tag = make("span", `education-tag tag-${index}`, `${icon} ${label}`); meta.append(tag); });
    detail.append(title, meta, make("small", "education-location", item.location));
    row.append(schoolLogo, detail); educationList.append(row);
  });
  const skillGrid = byId("skill-grid");
  const skillLogos = {
    JavaScript: ["javascript", "F7DF1E", "JS"], Java: ["assets/skill-icons/java.svg", "ED8B00", "J"], HTML5: ["html5", "E34F26", "5"], CSS3: ["assets/skill-icons/css3.svg", "1572B6", "3"],
    "Responsive design": ["assets/skill-icons/responsive.svg", "58A6FF", "↔"], "Flexbox & Grid": ["assets/skill-icons/flexbox.svg", "1572B6", "▦"], DOM: ["javascript", "F7DF1E", "DOM"], React: ["react", "61DAFB", "R"], "Next.js": ["nextdotjs", "FFFFFF", "N"],
    "Node.js": ["nodedotjs", "339933", "N"], "REST API": ["assets/skill-icons/rest-api.svg", "52D6E9", "API"], MySQL: ["mysql", "4479A1", "SQL"], MongoDB: ["mongodb", "47A248", "M"],
    Git: ["git", "F05032", "G"], GitHub: ["github", "FFFFFF", "GH"], "Browser DevTools": ["googlechrome", "4285F4", "DEV"], Debugging: ["assets/skill-icons/debugging.svg", "A783FF", "⌕"]
  };
  (profile.skills || []).forEach((group) => {
    const card = make("article", "skill-card"); card.append(make("span", "skill-index", group.icon), make("h3", "", group.title));
    const tags = make("div", "skill-tags");
    group.items.forEach((item) => {
      const label = typeof item === "string" ? item : item.label;
      const lookup = label.startsWith("Java ") ? "Java" : label.startsWith("React") ? "React" : label.startsWith("Next.js") ? "Next.js" : label.startsWith("Node.js") ? "Node.js" : label.startsWith("REST API") ? "REST API" : label;
      const [slug, color, fallback] = skillLogos[lookup] || [null, "9B83E8", label.slice(0, 2).toUpperCase()];
      const chip = make("span", "skill-chip"); const logo = make("span", "skill-logo"); logo.style.setProperty("--logo-color", `#${color}`);
      if (slug) { const image = document.createElement("img"); image.src = slug.startsWith("assets/") ? slug : `https://cdn.simpleicons.org/${slug}/${color}`; image.alt = ""; image.loading = "lazy"; image.addEventListener("error", () => { image.hidden = true; logo.classList.add("fallback"); }, { once: true }); logo.append(image); }
      logo.append(make("span", "skill-logo-fallback", fallback)); chip.append(logo, make("b", "skill-label", label)); tags.append(chip);
    });
    card.append(tags); skillGrid.append(card);
  });

  const certs = window.PORTFOLIO_CERTIFICATES || [];
  if (certs.length) {
    const holder = byId("certificate-list"); holder.className = "certificate-grid"; holder.replaceChildren();
    certs.forEach((item) => { const card = make("article", "certificate-card"); card.append(make("span", "certificate-icon", "✳"), make("h3", "", item.title || "Certificate"), make("p", "", [item.issuer, item.date].filter(Boolean).join(" · "))); if (item.url) { const link = make("a", "text-link", "View credential ↗"); link.href = item.url; link.target = "_blank"; link.rel = "noreferrer"; card.append(link); } holder.append(card); });
  }

  const grid = byId("project-grid"), filters = byId("project-filters"), status = byId("github-status");
  let repositories = [], selectedFilter = "all";
  const languageColor = { JavaScript: "#f0db4f", TypeScript: "#3178c6", Python: "#3776ab", HTML: "#e34f26", CSS: "#663399", Java: "#e76f00" };
  const renderFilters = () => {
    filters.replaceChildren(); const names = ["all", ...new Set(repositories.map((repo) => repo.language).filter(Boolean))];
    names.forEach((name) => { const button = make("button", `filter${selectedFilter === name ? " active" : ""}`, name === "all" ? "All" : name); button.type = "button"; button.setAttribute("aria-pressed", String(selectedFilter === name)); button.addEventListener("click", () => { selectedFilter = name; renderFilters(); renderRepos(); }); filters.append(button); });
  };
  const renderRepos = () => {
    grid.replaceChildren(); const shown = repositories.filter((repo) => selectedFilter === "all" || repo.language === selectedFilter);
    shown.forEach((repo, index) => {
      const card = make("article", "project-card"); card.style.setProperty("--card-order", index);
      const top = make("div", "project-card-top"); top.append(make("span", "repo-mark", "↗"));
      if (repo.language) { const lang = make("span", "language", repo.language); lang.style.setProperty("--lang", languageColor[repo.language] || "#8a70ff"); top.append(lang); }
      card.append(top, make("h3", "", repo.name));
      card.append(make("p", "project-description", repo.description || "Public repository on GitHub. Open the repository to see its README and source.") );
      const meta = make("div", "repo-meta"); const stats = [repo.stargazers_count ? `★ ${repo.stargazers_count}` : "", repo.forks_count ? `⑂ ${repo.forks_count}` : ""].filter(Boolean).join(" · "); meta.append(make("span", "", stats || (repo.updated_at ? `Updated ${new Date(repo.updated_at).toLocaleDateString(undefined, { month: "short", year: "numeric" })}` : "GitHub repository")));
      const link = make("a", "", "View project ↗"); link.href = repo.html_url || `https://github.com/${profile.githubUser}/${encodeURIComponent(repo.name)}`; link.target = "_blank"; link.rel = "noreferrer"; meta.append(link); card.append(meta);
      if (repo.homepage && /^https?:\/\//.test(repo.homepage) && !/^https?:\/\/(www\.)?github\.com\//i.test(repo.homepage)) { const demo = make("a", "demo-link", "Live demo ↗"); demo.href = repo.homepage; demo.target = "_blank"; demo.rel = "noreferrer"; card.append(demo); }
      grid.append(card);
    });
    if (!shown.length) grid.append(make("p", "empty-state", "No repositories in this category yet."));
  };
  const fallback = () => {
    repositories = (profile.fallbackRepos || []).map((repo) => ({ ...repo, html_url: `https://github.com/${profile.githubUser}/${encodeURIComponent(repo.name)}` }));
    byId("repo-count").textContent = String(repositories.length);
    status.textContent = "Showing selected public repositories. GitHub’s live data could not be reached."; renderFilters(); renderRepos();
  };
  fetch(`https://api.github.com/users/${encodeURIComponent(profile.githubUser)}/repos?per_page=100&sort=updated`, { headers: { Accept: "application/vnd.github+json" } })
    .then((response) => { if (!response.ok) throw new Error("GitHub API unavailable"); return response.json(); })
    .then((data) => { if (!Array.isArray(data)) throw new Error("Unexpected repository response"); repositories = data.filter((repo) => !repo.fork).sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at)); byId("repo-count").textContent = String(repositories.length); status.textContent = `${repositories.length} public repositories · live from GitHub`; renderFilters(); renderRepos(); })
    .catch(fallback);

  const form = byId("contact-form");
  form.addEventListener("submit", (event) => { event.preventDefault(); const data = new FormData(form); const subject = `Portfolio message from ${String(data.get("name")).trim()}`; const body = `${String(data.get("message")).trim()}\n\nFrom: ${String(data.get("name")).trim()}\nReply to: ${String(data.get("email")).trim()}`; const href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`; byId("form-note").textContent = "Your email app should open with this message. If it doesn’t, use the email link above."; window.location.href = href; });

  const sections = [...document.querySelectorAll("main section[id]")];
  if ("IntersectionObserver" in window) { const observer = new IntersectionObserver((entries) => { entries.forEach((entry) => { if (entry.isIntersecting) { document.querySelectorAll(".nav-links a,.section-dock a").forEach((a) => a.classList.toggle("current", a.getAttribute("href") === `#${entry.target.id}`)); } }); }, { rootMargin: "-35% 0px -55% 0px" }); sections.forEach((section) => observer.observe(section)); }
})();
