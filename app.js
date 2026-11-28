// Storage helpers
const STORAGE_KEY = "campus-shelf-books-v1";
const IDENTITY_KEY = "campus-shelf-identity-v1";
const MEETUP_KEY = "campus-shelf-meetup-v1";
const WANTED_KEY = "campus-shelf-wanted-v1";

const sampleBooks = [
  { title: "Engineering Mathematics", author: "K. A. Stroud", subject: "Mathematics", department: "Engineering", semester: "Year 1 · Semester 2", condition: "Good", mode: "Low-cost", price: 180, note: "A few pencil notes, all pages intact.", donorName: "Arjun Menon", donorContact: "arjun.menon@campus.edu" },
  { title: "Concepts of Physics, Vol. 1", author: "H. C. Verma", subject: "Physics", department: "Engineering", semester: "Year 1 · Semester 1", condition: "Fair", mode: "Free", price: "", note: "Some underlining. Great for problem practice.", donorName: "Meera Nair", donorContact: "meera.nair@campus.edu" },
  { title: "Organic Chemistry", author: "Morrison & Boyd", subject: "Chemistry", department: "Science", semester: "Year 2 · Semester 3", condition: "Good", mode: "Lend", price: "", note: "Happy to lend for the semester. Please return in good shape.", donorName: "Rohan Das", donorContact: "98765 43210" },
  { title: "Introduction to Algorithms", author: "Cormen, Leiserson, Rivest & Stein", subject: "Computer Science", department: "Computer Science", semester: "Year 2 · Semester 4", condition: "New", mode: "Low-cost", price: 350, note: "Unmarked copy; used for one course.", donorName: "Diya Iyer", donorContact: "diya.iyer@campus.edu" },
  { title: "Principles of Economics", author: "N. Gregory Mankiw", subject: "Economics", department: "Commerce", semester: "Year 1 · Semester 2", condition: "Good", mode: "Free", price: "", note: "A few sticky tabs, no highlighting.", donorName: "Kabir Shah", donorContact: "kabir.shah@campus.edu" },
  { title: "Data Structures Using C", author: "Reema Thareja", subject: "Computer Science", department: "Computer Science", semester: "Year 1 · Semester 2", condition: "Fair", mode: "Low-cost", price: 120, note: "Cover is worn; content is complete.", donorName: "Ananya Rao", donorContact: "ananya.rao@campus.edu" },
  { title: "Campbell Biology", author: "Urry, Cain, Wasserman et al.", subject: "Biology", department: "Life Sciences", semester: "Year 1 · Semester 1", condition: "Good", mode: "Lend", price: "", note: "Can lend through the end of term.", donorName: "Nikhil Thomas", donorContact: "nikhil.thomas@campus.edu" },
  { title: "A Textbook of Engineering Drawing", author: "P. J. Shah", subject: "Engineering Drawing", department: "Engineering", semester: "Year 1 · Semester 1", condition: "Good", mode: "Free", price: "", note: "Includes a few extra practice sheets.", donorName: "Ishita Sen", donorContact: "98111 23456" },
  { title: "Operating System Concepts", author: "Silberschatz, Galvin & Gagne", subject: "Computer Science", department: "Computer Science", semester: "Year 3 · Semester 5", condition: "New", mode: "Low-cost", price: 400, note: "No notes or marks.", donorName: "Vikram Patel", donorContact: "vikram.patel@campus.edu" },
  { title: "Fundamentals of Electric Circuits", author: "Charles K. Alexander", subject: "Electrical Engineering", department: "Electrical", semester: "Year 2 · Semester 3", condition: "Fair", mode: "Free", price: "", note: "Older edition but useful for fundamentals.", donorName: "Sara Joseph", donorContact: "sara.joseph@campus.edu" },
  { title: "Indian Polity", author: "M. Laxmikanth", subject: "Political Science", department: "Humanities", semester: "Year 2 · Semester 4", condition: "Good", mode: "Lend", price: "", note: "Please return after your exam.", donorName: "Neil Kulkarni", donorContact: "neil.kulkarni@campus.edu" },
  { title: "Calculus: Early Transcendentals", author: "James Stewart", subject: "Mathematics", department: "Science", semester: "Year 1 · Semester 1", condition: "Good", mode: "Low-cost", price: 220, note: "Light highlighting in two chapters.", donorName: "Tara Bose", donorContact: "tara.bose@campus.edu" },
];

const sampleWantedPosts = [
  { title: "Engineering Mathematics", author: "K. A. Stroud", department: "Engineering", semester: "Year 1 · Semester 2", note: "A used copy is perfect. I can collect after class.", requesterName: "Isha Nair", contact: "isha.nair@campus.edu" },
  { title: "Introduction to Algorithms", author: "Cormen et al.", department: "Computer Science", semester: "Year 2 · Semester 4", note: "Looking for an affordable copy for this semester.", requesterName: "Aarav Kulkarni", contact: "aarav.kulkarni@campus.edu" },
  { title: "Principles of Economics", author: "N. Gregory Mankiw", department: "Commerce", semester: "Year 1 · Semester 2", note: "Happy to borrow or buy in good condition.", requesterName: "Dev Shah", contact: "98765 11223" },
];

const state = {
  books: [],
  wanted: [],
  identity: { role: "junior", name: "" },
  view: "browse",
  editingId: null,
  activeRequestBookId: null,
  filters: { query: "", department: "", semester: "", condition: "" },
};

const appView = document.getElementById("appView");
const nav = document.getElementById("mainNav");
const requestDialog = document.getElementById("requestDialog");
const toast = document.getElementById("toast");
let toastTimer;
let scrollRevealObserver;
let scrollProgressFrame = 0;
let celebrationTimer;
const statAnimationFrames = new WeakMap();

function makeId() {
  return globalThis.crypto?.randomUUID?.() ?? `book-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function seedBooks() {
  return sampleBooks.map((book, index) => ({
    ...book,
    id: makeId(),
    status: index === 11 ? "Handed over" : index === 8 ? "Reserved" : "Available",
    requests: index === 8
      ? [{ id: makeId(), name: "Ananya Rao", contact: "ananya.rao@campus.edu", message: "Could I pick this up after class?", status: "Accepted", createdAt: new Date().toISOString() }]
      : [],
    createdAt: new Date(Date.now() - index * 3600000).toISOString(),
  }));
}

function seedWantedPosts() {
  return sampleWantedPosts.map((post, index) => ({
    ...post,
    id: makeId(),
    status: "Open",
    createdAt: new Date(Date.now() - index * 3600000).toISOString(),
  }));
}

function loadStorage() {
  try {
    const savedBooks = localStorage.getItem(STORAGE_KEY);
    state.books = savedBooks ? JSON.parse(savedBooks) : seedBooks();
    if (!Array.isArray(state.books)) throw new Error("Saved book data is invalid.");
    if (!savedBooks) saveBooks();
  } catch {
    state.books = seedBooks();
    saveBooks();
    showToast("Sample books were restored because saved data could not be read.", true);
  }

  try {
    const savedIdentity = JSON.parse(localStorage.getItem(IDENTITY_KEY) || "null");
    if (savedIdentity && ["senior", "junior"].includes(savedIdentity.role)) {
      state.identity = { role: savedIdentity.role, name: String(savedIdentity.name || "") };
    }
  } catch {
    localStorage.removeItem(IDENTITY_KEY);
  }
}

function loadWanted() {
  try {
    const savedWanted = localStorage.getItem(WANTED_KEY);
    state.wanted = savedWanted ? JSON.parse(savedWanted) : seedWantedPosts();
    if (!Array.isArray(state.wanted)) throw new Error("Saved wanted-book data is invalid.");
    if (!savedWanted) saveWanted();
  } catch {
    state.wanted = seedWantedPosts();
    saveWanted();
    showToast("Sample wanted posts were restored because saved data could not be read.", true);
  }
}

function saveBooks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.books));
    return true;
  } catch {
    showToast("Could not save changes in this browser. Check available storage.", true);
    return false;
  }
}

function saveWanted() {
  try {
    localStorage.setItem(WANTED_KEY, JSON.stringify(state.wanted));
    return true;
  } catch {
    showToast("Could not save wanted-book posts in this browser. Check available storage.", true);
    return false;
  }
}

function saveIdentity() {
  localStorage.setItem(IDENTITY_KEY, JSON.stringify(state.identity));
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]);
}

function formatRupees(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency", currency: "INR", maximumFractionDigits: 0,
  }).format(Number(amount) || 0);
}

function normalized(value) {
  return String(value || "").trim().toLocaleLowerCase();
}

function getOwnedBooks() {
  const name = normalized(state.identity.name);
  return name ? state.books.filter((book) => normalized(book.donorName) === name) : [];
}

function getMyRequests() {
  const name = normalized(state.identity.name);
  if (!name) return [];
  return state.books.flatMap((book) => (book.requests || [])
    .filter((request) => normalized(request.name) === name)
    .map((request) => ({ ...request, book })))
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

function estimatedSavings() {
  return state.books.reduce((total, book) => {
    if (book.status !== "Handed over") return total;
    if (book.mode === "Low-cost") return total + Math.max(0, 1500 - Number(book.price || 0));
    return total + 1200;
  }, 0);
}

function renderStats() {
  animateStat(document.getElementById("sharedCount"), state.books.filter((book) => book.status === "Handed over").length);
  animateStat(document.getElementById("requestCount"), state.books.reduce((total, book) => total + (book.requests || []).length, 0));
  animateStat(document.getElementById("savedAmount"), estimatedSavings(), formatRupees);
}

function animateStat(element, target, formatter = (value) => String(value)) {
  if (!element || Number(element.dataset.statTarget) === target) return;
  const previousFrame = statAnimationFrames.get(element);
  if (previousFrame) cancelAnimationFrame(previousFrame);

  const startValue = Number(element.dataset.statCurrent) || 0;
  element.dataset.statTarget = String(target);
  const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion || document.visibilityState === "hidden" || startValue === target) {
    element.textContent = formatter(target);
    element.dataset.statCurrent = String(target);
    return;
  }

  const startTime = performance.now();
  const duration = 850;
  const update = (now) => {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - (1 - progress) ** 3;
    const current = Math.round(startValue + (target - startValue) * eased);
    element.textContent = formatter(current);
    element.dataset.statCurrent = String(current);
    if (progress < 1) {
      statAnimationFrames.set(element, requestAnimationFrame(update));
    } else {
      statAnimationFrames.delete(element);
    }
  };
  statAnimationFrames.set(element, requestAnimationFrame(update));
}

function updateScrollProgress() {
  scrollProgressFrame = 0;
  const progress = document.getElementById("scrollProgress");
  if (progress) {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const percentage = scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) : 0;
    progress.style.transform = `scaleX(${percentage})`;
  }

  const layers = document.querySelectorAll(".hero-art [data-parallax]");
  if (!layers.length) return;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
    layers.forEach((layer) => layer.style.setProperty("--parallax-y", "0px"));
    return;
  }
  const hero = document.querySelector(".hero");
  if (!hero) return;
  const heroScroll = Math.max(0, -hero.getBoundingClientRect().top);
  layers.forEach((layer) => {
    const speed = Number(layer.dataset.parallax) || 0;
    const offset = Math.min(heroScroll * speed, 24);
    layer.style.setProperty("--parallax-y", `${offset.toFixed(2)}px`);
  });
}

function scheduleScrollProgress() {
  if (scrollProgressFrame) return;
  scrollProgressFrame = requestAnimationFrame(updateScrollProgress);
}

function celebrateHandover() {
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
  const celebration = document.getElementById("celebration");
  if (!celebration) return;
  const colors = ["#2563eb", "#78a5f4", "#aecbff", "#f0c66d", "#8cc9ad"];
  const particles = Array.from({ length: 28 }, (_, index) => {
    const particle = document.createElement("span");
    particle.className = "confetti-piece";
    particle.style.setProperty("--confetti-color", colors[index % colors.length]);
    particle.style.setProperty("--confetti-x", `${Math.round((Math.random() - 0.5) * window.innerWidth * 0.9)}px`);
    particle.style.setProperty("--confetti-turn", `${Math.round((Math.random() - 0.5) * 900)}deg`);
    particle.style.setProperty("--confetti-delay", `${Math.floor(Math.random() * 180)}ms`);
    particle.style.setProperty("--confetti-radius", index % 3 === 0 ? "50%" : "2px");
    return particle;
  });

  window.clearTimeout(celebrationTimer);
  celebration.replaceChildren(...particles);
  celebrationTimer = window.setTimeout(() => celebration.replaceChildren(), 1800);
}

function visibleViews() {
  return state.identity.role === "senior"
    ? [["browse", "Browse books"], ["wanted", "Wanted board"], ["donate", "Donate a book"], ["listings", "My listings"], ["requests", "My requests"]]
    : [["browse", "Browse books"], ["wanted", "Wanted board"], ["requests", "My requests"]];
}

function renderNav() {
  nav.innerHTML = visibleViews().map(([key, label]) => `
    <button class="nav-tab ${state.view === key ? "active" : ""}" type="button" data-view="${key}" aria-current="${state.view === key ? "page" : "false"}">${label}</button>
  `).join("");
  document.querySelectorAll(".role-button").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.role === state.identity.role));
  });
  document.getElementById("studentName").value = state.identity.name;
}

function render() {
  const availableViews = visibleViews().map(([key]) => key);
  if (!availableViews.includes(state.view)) state.view = "browse";
  renderNav();
  renderStats();
  if (state.view === "browse") renderBrowse();
  else if (state.view === "wanted") renderWantedBoard();
  else if (state.view === "donate") renderDonateForm();
  else if (state.view === "listings") renderListings();
  else renderRequests();
  appView.classList.remove("view-enter");
  if (!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
    void appView.offsetWidth;
    appView.classList.add("view-enter");
  }
  setupScrollReveals();
}

function setupScrollReveals() {
  const targets = document.querySelectorAll(
    ".hero-copy, .hero-art, .stat-card, #appView .section-heading, #appView .filter-bar, #appView .book-card, #appView .wanted-card, #appView .form-panel, #appView .listing-panel, #appView .request-panel, #appView .helper-banner, #appView .empty-state",
  );
  const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const groupCounts = new Map();

  if (!reduceMotion && "IntersectionObserver" in window && !scrollRevealObserver) {
    scrollRevealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.dataset.reveal = "visible";
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -24px 0px" });
  }

  targets.forEach((element) => {
    if (element.dataset.reveal) return;
    if (reduceMotion || !scrollRevealObserver) {
      element.dataset.reveal = "visible";
      return;
    }

    const parent = element.parentElement;
    const index = groupCounts.get(parent) || 0;
    groupCounts.set(parent, index + 1);
    element.style.setProperty("--reveal-delay", `${Math.min(index * 70, 350)}ms`);
    element.dataset.reveal = "hidden";
    scrollRevealObserver.observe(element);
  });

  if (!reduceMotion && window.matchMedia?.("(pointer: fine)").matches) {
    document.querySelectorAll(".book-card").forEach((card) => {
      if (card.dataset.tiltReady) return;
      card.dataset.tiltReady = "true";
      card.addEventListener("pointermove", (event) => {
        if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
          card.style.transform = "";
          return;
        }
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 7).toFixed(2)}deg) translateY(-3px)`;
      });
      card.addEventListener("pointerleave", () => {
        card.style.transform = "";
      });
    });
  }
}

function renderBrowse() {
  const available = state.books.filter((book) => book.status === "Available");
  const departments = [...new Set(available.map((book) => book.department))].sort();
  const semesters = [...new Set(available.map((book) => book.semester))].sort();
  appView.innerHTML = `
    <div class="section-heading">
      <div><h2>Find your next read</h2><p>Good course books, passed along by students who’ve already taken the class.</p></div>
      <span class="result-count" id="resultCount"></span>
    </div>
    <div class="filter-bar">
      <label class="filter-control search"><span class="search-mark" aria-hidden="true">⌕</span><span class="sr-only">Search title or author</span><input id="searchBooks" type="search" placeholder="Search title or author…" value="${escapeHtml(state.filters.query)}"></label>
      <label class="filter-control"><span class="sr-only">Filter by department</span><select id="filterDepartment"><option value="">All departments</option>${departments.map((item) => `<option ${state.filters.department === item ? "selected" : ""} value="${escapeHtml(item)}">${escapeHtml(item)}</option>`).join("")}</select></label>
      <label class="filter-control"><span class="sr-only">Filter by semester</span><select id="filterSemester"><option value="">All semesters</option>${semesters.map((item) => `<option ${state.filters.semester === item ? "selected" : ""} value="${escapeHtml(item)}">${escapeHtml(item)}</option>`).join("")}</select></label>
      <label class="filter-control"><span class="sr-only">Filter by condition</span><select id="filterCondition"><option value="">Any condition</option>${["New", "Good", "Fair"].map((item) => `<option ${state.filters.condition === item ? "selected" : ""} value="${item}">${item}</option>`).join("")}</select></label>
    </div>
    <div id="bookResults"></div>
  `;
  renderBookResults();
}

function filteredBooks() {
  const query = normalized(state.filters.query);
  return state.books.filter((book) => book.status === "Available")
    .filter((book) => !query || normalized(`${book.title} ${book.author}`).includes(query))
    .filter((book) => !state.filters.department || book.department === state.filters.department)
    .filter((book) => !state.filters.semester || book.semester === state.filters.semester)
    .filter((book) => !state.filters.condition || book.condition === state.filters.condition)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

function renderWantedBoard() {
  const posts = [...state.wanted].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  const openCount = posts.filter((post) => post.status === "Open").length;
  const form = state.identity.role === "junior" ? `
    <form class="form-panel" id="wantedForm" novalidate>
      <div class="form-grid">
        <label class="field-label wide">Book you need<input name="title" maxlength="120" required placeholder="e.g. Data Structures Using C"></label>
        <label class="field-label">Author <span class="field-help">Optional</span><input name="author" maxlength="100" placeholder="Author name"></label>
        <label class="field-label">Department<select name="department" required><option value="">Choose department</option>${["Engineering", "Computer Science", "Science", "Commerce", "Life Sciences", "Electrical", "Humanities", "Arts & Design", "Other"].map((item) => `<option value="${item}">${item}</option>`).join("")}</select></label>
        <label class="field-label">Year / semester<select name="semester" required><option value="">Choose year / semester</option>${Array.from({ length: 8 }, (_, index) => `Year ${Math.floor(index / 2) + 1} · Semester ${index + 1}`).map((item) => `<option value="${item}">${item}</option>`).join("")}</select></label>
        <label class="field-label">Your name<input name="requesterName" maxlength="60" required value="${escapeHtml(state.identity.name)}" placeholder="Name students will see"></label>
        <label class="field-label">Your contact<input name="contact" maxlength="120" required placeholder="Email or phone"></label>
        <label class="field-label wide">A note for students<textarea name="note" maxlength="200" rows="2" placeholder="Condition, edition, or when you need it…"></textarea></label>
      </div>
      <p class="form-error" id="wantedFormError" role="alert"></p>
      <div class="form-actions"><button class="button button-primary" type="submit">Post wanted book <span aria-hidden="true">→</span></button></div>
    </form>` : `
    <div class="helper-banner"><strong>Looking for something?</strong> Switch to “I’m a junior” to post a wanted book.</div>`;
  appView.innerHTML = `
    <div class="section-heading">
      <div><h2>Wanted board</h2><p>See what students need and connect them with a book from your shelf.</p></div>
      <span class="result-count">${openCount} open request${openCount === 1 ? "" : "s"}</span>
    </div>
    <div class="helper-banner"><strong>How it works:</strong> Juniors post the books they need. Seniors can contact them directly using the details shown on open requests.</div>
    ${form}
    <div class="section-heading wanted-results-heading"><div><h3>Students looking for books</h3></div></div>
    ${posts.length
      ? `<div class="wanted-grid">${posts.map(wantedCard).join("")}</div>`
      : emptyState("No requests on the board yet", "Post the first book you need and help seniors know what to share.")}
  `;
}

function wantedCard(post) {
  const isOwner = state.identity.role === "junior"
    && normalized(state.identity.name) === normalized(post.requesterName);
  const canContact = post.status === "Open" && (state.identity.role === "senior" || isOwner);
  const contact = canContact
    ? `<p>Contact: ${contactLink(post.contact)}</p>`
    : state.identity.role === "junior" && !isOwner && post.status === "Open"
      ? "<p>Contact details are available to seniors and the requester.</p>"
      : "";
  const actions = isOwner ? `
    <div class="listing-actions">
      ${post.status === "Open" ? `<button class="button button-secondary button-small" data-action="wanted-found" data-wanted-id="${escapeHtml(post.id)}">Mark found</button>` : ""}
      <button class="button button-danger button-small" data-action="wanted-delete" data-wanted-id="${escapeHtml(post.id)}">Remove</button>
    </div>` : "";
  return `
    <article class="listing-panel wanted-card">
      <div class="listing-topline">
        <div><h3 class="listing-title">${escapeHtml(post.title)}</h3><p class="listing-subtitle">${escapeHtml(post.author || "Author not specified")} · ${escapeHtml(post.department)} · ${escapeHtml(post.semester)}</p></div>
        ${statusPill(post.status)}
      </div>
      <div class="request-info">
        <p>Requested by <strong>${escapeHtml(post.requesterName)}</strong> · ${new Date(post.createdAt).toLocaleDateString()}</p>
        ${post.note ? `<p>${escapeHtml(post.note)}</p>` : ""}
        ${contact}
      </div>
      ${actions}
    </article>
  `;
}

function modeLabel(book) {
  if (book.mode === "Free") return `<span class="mode-price">Free</span>`;
  if (book.mode === "Lend") return `<span class="mode-price lend">Lend</span>`;
  return `<span class="mode-price cost">${formatRupees(book.price)}</span>`;
}

function bookCard(book, index) {
  const canRequest = state.identity.role === "junior" && normalized(state.identity.name) !== normalized(book.donorName);
  const requestButton = canRequest
    ? `<button class="button button-primary button-small" type="button" data-action="request" data-book-id="${escapeHtml(book.id)}">Request this book <span aria-hidden="true">→</span></button>`
    : `<span class="result-count">${state.identity.role === "senior" ? "Switch to junior to request" : "Add your name to request"}</span>`;
  const coverLetters = book.title.split(/\s+/).slice(0, 3).map((part) => part[0]).join("").toUpperCase();
  return `
    <article class="book-card">
      <div class="book-cover cover-${index % 5}" aria-hidden="true">
        <span class="cover-shine"></span>
        <span class="cover-subject">${escapeHtml(book.subject)}</span>
        <span class="cover-letters">${escapeHtml(coverLetters)}</span>
        <span class="cover-rule"></span>
        <span class="cover-imprint">CAMPUS<br>EDITION</span>
      </div>
      <div class="book-card-content">
        <div class="book-card-top"><span class="subject-chip">${escapeHtml(book.subject)}</span><span class="condition-chip">${escapeHtml(book.condition)}</span></div>
        <h3>${escapeHtml(book.title)}</h3>
        <p class="book-author">${escapeHtml(book.author)}</p>
        <div class="book-meta"><span>${escapeHtml(book.department)}</span><span>${escapeHtml(book.semester)}</span></div>
        ${book.note ? `<p class="book-note">${escapeHtml(book.note)}</p>` : ""}
        <div class="book-card-footer"><div>${modeLabel(book)}<span class="donor-caption">Shared by ${escapeHtml(book.donorName)}</span></div>${requestButton}</div>
      </div>
    </article>
  `;
}

function renderBookResults() {
  const results = document.getElementById("bookResults");
  if (!results) return;
  const books = filteredBooks();
  document.getElementById("resultCount").textContent = `${books.length} ${books.length === 1 ? "book" : "books"}`;
  results.innerHTML = books.length
    ? `<div class="book-grid">${books.map((book, index) => bookCard(book, index)).join("")}</div>`
    : `<div class="empty-state"><div class="empty-icon" aria-hidden="true">⌕</div><h3>No books match your search</h3><p>Try another title or clear a filter to see more books.</p></div>`;
  setupScrollReveals();
}

function renderDonateForm(book = null) {
  const editing = Boolean(book);
  const current = book || {
    title: "", author: "", subject: "", department: "", semester: "",
    condition: "Good", mode: "Free", price: "", note: "",
    donorName: state.identity.name, donorContact: "",
  };
  appView.innerHTML = `
    <div class="section-heading"><div><h2>${editing ? "Edit your listing" : "Donate a book"}</h2><p>${editing ? "Update the details students see." : "Share a textbook in under a minute. A clear title and condition go a long way."}</p></div></div>
    <div class="helper-banner"><strong>Quick tip:</strong> Free, lend, and low-cost books all help a classmate get started.</div>
    <form class="form-panel" id="bookForm" novalidate>
      <div class="form-grid">
        <label class="field-label wide">Book title<input name="title" maxlength="120" required value="${escapeHtml(current.title)}" placeholder="e.g. Engineering Mathematics"></label>
        <label class="field-label">Author<input name="author" maxlength="100" required value="${escapeHtml(current.author)}" placeholder="Author name"></label>
        <label class="field-label">Subject<input name="subject" maxlength="60" required value="${escapeHtml(current.subject)}" placeholder="e.g. Calculus"></label>
        <label class="field-label">Department<select name="department" required><option value="">Choose department</option>${["Engineering", "Computer Science", "Science", "Commerce", "Life Sciences", "Electrical", "Humanities", "Arts & Design", "Other"].map((item) => `<option ${current.department === item ? "selected" : ""} value="${item}">${item}</option>`).join("")}</select></label>
        <label class="field-label">Year / semester<select name="semester" required><option value="">Choose year / semester</option>${Array.from({ length: 8 }, (_, index) => `Year ${Math.floor(index / 2) + 1} · Semester ${index + 1}`).map((item) => `<option ${current.semester === item ? "selected" : ""} value="${item}">${item}</option>`).join("")}</select></label>
        <label class="field-label">Condition<select name="condition" required>${["New", "Good", "Fair"].map((item) => `<option ${current.condition === item ? "selected" : ""}>${item}</option>`).join("")}</select></label>
        <label class="field-label">How would you share it?<select name="mode" id="listingMode" required>${["Free", "Lend", "Low-cost"].map((item) => `<option ${current.mode === item ? "selected" : ""}>${item}</option>`).join("")}</select></label>
        <label class="field-label conditional-price ${current.mode === "Low-cost" ? "" : ""}" id="priceField" ${current.mode === "Low-cost" ? "" : "hidden"}>Price in rupees<input name="price" type="number" min="1" max="100000" step="1" value="${escapeHtml(current.price)}" placeholder="e.g. 150"><span class="field-help">Keep it student-friendly.</span></label>
        <label class="field-label">Your name<input name="donorName" maxlength="60" required value="${escapeHtml(current.donorName)}" placeholder="Name students will see"></label>
        <label class="field-label">Your contact<input name="donorContact" maxlength="120" required value="${escapeHtml(current.donorContact)}" placeholder="Email or phone"></label>
        <label class="field-label wide">Optional note<textarea name="note" maxlength="240" placeholder="Edition, highlights, or a good pickup time…">${escapeHtml(current.note)}</textarea></label>
      </div>
      <p class="form-error" id="bookFormError" role="alert"></p>
      <div class="form-actions"><button class="button button-secondary" type="button" data-action="cancel-edit">Cancel</button><button class="button button-primary" type="submit">${editing ? "Save changes" : "List this book"} <span aria-hidden="true">→</span></button></div>
    </form>
  `;
  const modeSelect = document.getElementById("listingMode");
  modeSelect.addEventListener("change", () => {
    document.getElementById("priceField").hidden = modeSelect.value !== "Low-cost";
  });
}

function statusPill(status) {
  const className = status.toLowerCase().replace(/\s+/g, "-");
  return `<span class="status ${className}">${escapeHtml(status)}</span>`;
}

function contactLink(contact) {
  const value = String(contact || "").trim();
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return `<a href="mailto:${escapeHtml(value)}">${escapeHtml(value)}</a>`;
  const tel = value.replace(/[^\d+]/g, "");
  if (/^\+?\d{7,15}$/.test(tel)) return `<a href="tel:${escapeHtml(tel)}">${escapeHtml(value)}</a>`;
  return escapeHtml(value);
}

function renderListings() {
  const books = getOwnedBooks().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  appView.innerHTML = `
    <div class="section-heading">
      <div><h2>My listings</h2><p>Track your books and respond when someone requests one.</p></div>
      <button class="button button-primary" type="button" data-action="new-listing">+ Donate a book</button>
    </div>
    ${books.length ? `<div class="listing-list">${books.map(listingCard).join("")}</div>` : emptyState("Nothing on your shelf yet", "List a textbook and help someone in the next semester.", "new-listing", "Donate a book")}
  `;
}

function listingCard(book) {
  const pending = (book.requests || []).filter((request) => request.status === "Pending");
  const accepted = (book.requests || []).find((request) => request.status === "Accepted");
  const incoming = pending.length ? `
    <div class="incoming-box">
      <h4>Incoming request${pending.length > 1 ? "s" : ""}</h4>
      ${pending.map((request) => `
        <div class="incoming-request">
          <div class="request-info"><strong>${escapeHtml(request.name)}</strong> · ${contactLink(request.contact)}<p>${escapeHtml(request.message || "No message added.")}</p></div>
          <div class="request-actions"><button class="button button-primary button-small" data-action="accept" data-book-id="${escapeHtml(book.id)}" data-request-id="${escapeHtml(request.id)}">Accept</button><button class="button button-secondary button-small" data-action="decline" data-book-id="${escapeHtml(book.id)}" data-request-id="${escapeHtml(request.id)}">Decline</button></div>
        </div>
      `).join("")}
    </div>` : "";
  const handoff = accepted && book.status !== "Handed over" ? `
    <div class="meetup-card"><strong>Accepted request · ${escapeHtml(accepted.name)}</strong><br>
      Contact: ${contactLink(accepted.contact)}<br>
      Meetup: <input class="meetup-input" data-meetup="${escapeHtml(book.id)}" value="${escapeHtml(accepted.meetup || getMeetup())}" maxlength="80" aria-label="Meetup suggestion">
      <button class="button button-primary button-small" data-action="handover" data-book-id="${escapeHtml(book.id)}">Mark handed over</button>
    </div>` : accepted && book.status === "Handed over"
      ? `<div class="meetup-card"><strong>Handed over to ${escapeHtml(accepted.name)}.</strong> ${contactLink(accepted.contact)}</div>`
      : "";
  const actions = book.status === "Available" ? `
    <div class="listing-actions"><button class="button button-secondary button-small" data-action="edit" data-book-id="${escapeHtml(book.id)}">Edit</button><button class="button button-danger button-small" data-action="delete" data-book-id="${escapeHtml(book.id)}">Delete</button></div>` : "";
  return `
    <article class="listing-panel">
      <div class="listing-topline"><div><h3 class="listing-title">${escapeHtml(book.title)}</h3><p class="listing-subtitle">${escapeHtml(book.author)} · ${escapeHtml(book.department)} · ${modeLabelText(book)}</p></div>${statusPill(book.status)}</div>
      ${incoming}${handoff}${actions}
    </article>
  `;
}

function modeLabelText(book) {
  return book.mode === "Low-cost" ? formatRupees(book.price) : book.mode;
}

function getMeetup() {
  return localStorage.getItem(MEETUP_KEY) || "Library entrance, 4 PM";
}

function emptyState(title, message, action, label) {
  return `<div class="empty-state"><div class="empty-icon" aria-hidden="true">＋</div><h3>${escapeHtml(title)}</h3><p>${escapeHtml(message)}</p>${action ? `<button class="button button-secondary" style="margin-top:13px" data-action="${escapeHtml(action)}">${escapeHtml(label)}</button>` : ""}</div>`;
}

function renderRequests() {
  const requests = getMyRequests();
  appView.innerHTML = `
    <div class="section-heading"><div><h2>My requests</h2><p>Keep an eye on the books you’ve asked for.</p></div></div>
    ${requests.length ? `<div class="request-panel">${requests.map((item) => requestRow(item)).join("")}</div>` : emptyState("No requests yet", "Browse available books and request one that fits your next semester.", "browse", "Browse books")}
  `;
}

function requestRow(item) {
  const statusClass = item.status.toLowerCase();
  const handoff = item.status === "Accepted" || item.book.status === "Handed over"
    ? `<div class="meetup-card"><strong>${item.book.status === "Handed over" ? "Handover complete." : "Your book is reserved."}</strong><br>
        Donor: ${escapeHtml(item.book.donorName)} · ${contactLink(item.book.donorContact)}<br>
        Meetup: ${escapeHtml(item.meetup || getMeetup())}</div>` : "";
  return `
    <article class="request-row">
      <div class="request-info"><strong>${escapeHtml(item.book.title)}</strong><p>${escapeHtml(item.book.author)} · Requested ${new Date(item.createdAt).toLocaleDateString()}</p>${item.message ? `<p>“${escapeHtml(item.message)}”</p>` : ""}${handoff}</div>
      <span class="request-status ${statusClass}">${escapeHtml(item.status)}</span>
    </article>
  `;
}

function showToast(message, isError = false) {
  toast.textContent = message;
  toast.classList.toggle("error", isError);
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3200);
}

function contactLooksValid(value) {
  const contact = String(value || "").trim();
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)) return true;
  const digits = contact.replace(/\D/g, "");
  return /^\+?[\d\s().-]+$/.test(contact) && digits.length >= 7 && digits.length <= 15;
}

function handleBookSubmit(form) {
  const data = new FormData(form);
  const mode = data.get("mode");
  const price = mode === "Low-cost" ? Number(data.get("price")) : "";
  const error = document.getElementById("bookFormError");
  if (state.identity.role !== "senior") {
    error.textContent = "Switch to “I’m a senior” to list a book.";
    return;
  }
  if (!String(data.get("title")).trim() || !String(data.get("author")).trim() || !String(data.get("subject")).trim()
      || !String(data.get("department")).trim() || !String(data.get("semester")).trim()) {
    error.textContent = "Add a title, author, subject, department, and year / semester.";
    return;
  }
  if (!String(data.get("donorName")).trim()) {
    error.textContent = "Add your name so students know who listed the book.";
    return;
  }
  if (!contactLooksValid(data.get("donorContact"))) {
    error.textContent = "Enter a valid email address or phone number.";
    return;
  }
  if (mode === "Low-cost" && (!Number.isFinite(price) || price <= 0 || price > 100000)) {
    error.textContent = "Add a price from ₹1 to ₹100,000 for a low-cost listing.";
    return;
  }

  const existing = state.books.find((book) => book.id === state.editingId);
  const book = {
    id: existing?.id || makeId(),
    title: String(data.get("title")).trim(),
    author: String(data.get("author")).trim(),
    subject: String(data.get("subject")).trim(),
    department: String(data.get("department")),
    semester: String(data.get("semester")),
    condition: String(data.get("condition")),
    mode: String(mode),
    price,
    note: String(data.get("note") || "").trim(),
    donorName: String(data.get("donorName")).trim(),
    donorContact: String(data.get("donorContact")).trim(),
    status: existing?.status || "Available",
    requests: existing?.requests || [],
    createdAt: existing?.createdAt || new Date().toISOString(),
  };

  if (existing) state.books = state.books.map((item) => item.id === existing.id ? book : item);
  else state.books.unshift(book);

  if (!saveBooks()) return;
  state.editingId = null;
  state.view = "listings";
  showToast(existing ? "Your listing was updated." : "Your book is now on the campus shelf.");
  render();
}

function handleWantedSubmit(form) {
  const data = new FormData(form);
  const title = String(data.get("title") || "").trim();
  const requesterName = String(data.get("requesterName") || "").trim();
  const contact = String(data.get("contact") || "").trim();
  const error = document.getElementById("wantedFormError");
  if (state.identity.role !== "junior") {
    error.textContent = "Switch to “I’m a junior” to post a wanted book.";
    return;
  }
  if (!title || !requesterName || !String(data.get("department")).trim() || !String(data.get("semester")).trim()) {
    error.textContent = "Add a book title, your name, department, and year / semester.";
    return;
  }
  if (!contactLooksValid(contact)) {
    error.textContent = "Enter a valid email address or phone number so students can reach you.";
    return;
  }
  if (state.wanted.some((post) => post.status === "Open"
      && normalized(post.requesterName) === normalized(requesterName)
      && normalized(post.title) === normalized(title))) {
    error.textContent = "You already have an open request for this book.";
    return;
  }

  state.wanted.unshift({
    id: makeId(),
    title,
    author: String(data.get("author") || "").trim(),
    department: String(data.get("department")),
    semester: String(data.get("semester")),
    note: String(data.get("note") || "").trim(),
    requesterName,
    contact,
    status: "Open",
    createdAt: new Date().toISOString(),
  });
  if (!saveWanted()) return;
  state.identity.name = requesterName;
  saveIdentity();
  showToast("Your wanted book is now on the board.");
  render();
}

function openRequestDialog(bookId) {
  const book = state.books.find((item) => item.id === bookId);
  if (!book || book.status !== "Available") {
    showToast("This book is no longer available.", true);
    return;
  }
  if (!state.identity.name.trim()) {
    showToast("Add your name first so the donor knows who’s requesting.", true);
    document.getElementById("studentName").focus();
    return;
  }
  state.activeRequestBookId = bookId;
  document.getElementById("requestBookTitle").textContent = `${book.title} · ${book.author}`;
  const form = document.getElementById("requestForm");
  form.elements.bookId.value = bookId;
  form.elements.name.value = state.identity.name;
  form.elements.contact.value = "";
  form.elements.message.value = "";
  document.getElementById("requestError").textContent = "";
  requestDialog.showModal();
  form.elements.contact.focus();
}

function handleRequestSubmit(form) {
  const data = new FormData(form);
  const name = String(data.get("name") || "").trim();
  const contact = String(data.get("contact") || "").trim();
  const book = state.books.find((item) => item.id === String(data.get("bookId")));
  const error = document.getElementById("requestError");
  if (!name) { error.textContent = "Add your name so the donor knows who’s requesting."; return; }
  if (!contactLooksValid(contact)) { error.textContent = "Enter a valid email address or phone number."; return; }
  if (!book || book.status !== "Available") { error.textContent = "Sorry, this book is no longer available."; return; }
  if (normalized(book.donorName) === normalized(name)) { error.textContent = "You can’t request your own listing."; return; }
  if (book.requests.some((request) => normalized(request.name) === normalized(name) && request.status !== "Declined")) {
    error.textContent = "You already have an active request for this book.";
    return;
  }

  book.requests.push({
    id: makeId(),
    name,
    contact,
    message: String(data.get("message") || "").trim(),
    status: "Pending",
    createdAt: new Date().toISOString(),
  });
  state.identity.name = name;
  saveIdentity();
  if (!saveBooks()) return;
  requestDialog.close();
  state.view = "requests";
  showToast("Request sent. The donor will see it in My listings.");
  render();
}

function handleAccept(bookId, requestId) {
  const book = state.books.find((item) => item.id === bookId);
  if (!book || book.status !== "Available") {
    showToast("Another request has already reserved this book.", true);
    render();
    return;
  }
  const request = book.requests.find((item) => item.id === requestId && item.status === "Pending");
  if (!request) return;
  request.status = "Accepted";
  request.meetup = getMeetup();
  book.status = "Reserved";
  book.requests.filter((item) => item.id !== request.id && item.status === "Pending")
    .forEach((item) => { item.status = "Declined"; });
  saveBooks();
  showToast("Request accepted. Both students can now see contact details.");
  render();
}

function handleAction(event) {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const { action, bookId, requestId } = button.dataset;
  if (action === "request") openRequestDialog(bookId);
  else if (action === "new-listing") {
    state.editingId = null;
    state.view = "donate";
    render();
  } else if (action === "browse") {
    state.view = "browse";
    render();
  } else if (action === "cancel-edit") {
    state.editingId = null;
    state.view = "listings";
    render();
  } else if (action === "edit") {
    const book = state.books.find((item) => item.id === bookId);
    if (book && book.status === "Available") {
      state.editingId = book.id;
      state.view = "donate";
      renderDonateForm(book);
      renderNav();
    }
  } else if (action === "delete") {
    const book = state.books.find((item) => item.id === bookId);
    if (book && window.confirm(`Delete “${book.title}” from your listings?`)) {
      state.books = state.books.filter((item) => item.id !== book.id);
      saveBooks();
      showToast("Listing deleted.");
      render();
    }
  } else if (action === "accept") handleAccept(bookId, requestId);
  else if (action === "decline") {
    const book = state.books.find((item) => item.id === bookId);
    const request = book?.requests.find((item) => item.id === requestId && item.status === "Pending");
    if (request) {
      request.status = "Declined";
      saveBooks();
      showToast("Request declined.");
      render();
    }
  } else if (action === "handover") {
    const book = state.books.find((item) => item.id === bookId);
    if (book?.status === "Reserved" && book.requests.some((item) => item.status === "Accepted")) {
      const input = document.querySelector(`[data-meetup="${CSS.escape(bookId)}"]`);
      if (input?.value.trim()) {
        localStorage.setItem(MEETUP_KEY, input.value.trim());
        const accepted = book.requests.find((item) => item.status === "Accepted");
        accepted.meetup = input.value.trim();
      }
      book.status = "Handed over";
      if (!saveBooks()) return;
      celebrateHandover();
      showToast("Marked handed over. The book is no longer in Browse.");
      render();
    }
  } else if (action === "wanted-found" || action === "wanted-delete") {
    const post = state.wanted.find((item) => item.id === button.dataset.wantedId);
    const isOwner = state.identity.role === "junior"
      && post
      && normalized(post.requesterName) === normalized(state.identity.name);
    if (!isOwner) {
      showToast("Only the student who posted this request can update it.", true);
      return;
    }
    if (action === "wanted-found") {
      if (post.status !== "Open") return;
      post.status = "Found";
      if (!saveWanted()) return;
      showToast("Marked found. Thanks for using the wanted board.");
    } else {
      state.wanted = state.wanted.filter((item) => item.id !== post.id);
      if (!saveWanted()) return;
      showToast("Wanted request removed.");
    }
    render();
  }
}

function handleFilterEvent(event) {
  const target = event.target;
  if (target.id === "searchBooks") state.filters.query = target.value;
  else if (target.id === "filterDepartment") state.filters.department = target.value;
  else if (target.id === "filterSemester") state.filters.semester = target.value;
  else if (target.id === "filterCondition") state.filters.condition = target.value;
  else return;
  renderBookResults();
}

function handleSubmit(event) {
  const form = event.target;
  if (form.id === "identityForm") {
    event.preventDefault();
    const name = document.getElementById("studentName").value.trim();
    if (!name) return;
    state.identity.name = name;
    saveIdentity();
    showToast("Name saved for this browser.");
    render();
  } else if (form.id === "bookForm") {
    event.preventDefault();
    handleBookSubmit(form);
  } else if (form.id === "wantedForm") {
    event.preventDefault();
    handleWantedSubmit(form);
  } else if (form.id === "requestForm") {
    event.preventDefault();
    handleRequestSubmit(form);
  }
}

function handleClick(event) {
  const roleButton = event.target.closest("[data-role]");
  if (roleButton) {
    state.identity.role = roleButton.dataset.role;
    saveIdentity();
    render();
    return;
  }
  const viewButton = event.target.closest("[data-view]");
  if (viewButton) {
    event.preventDefault();
    state.view = viewButton.dataset.view;
    state.editingId = null;
    render();
    const scrollTarget = viewButton.dataset.scrollTarget;
    if (scrollTarget) {
      requestAnimationFrame(() => {
        document.getElementById(scrollTarget)?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
    return;
  }
  if (event.target.closest("[data-close-dialog]")) requestDialog.close();
  handleAction(event);
}

function handleMeetupInput(event) {
  const input = event.target.closest("[data-meetup]");
  if (!input) return;
  localStorage.setItem(MEETUP_KEY, input.value);
  const book = state.books.find((item) => item.id === input.dataset.meetup);
  const request = book?.requests.find((item) => item.status === "Accepted");
  if (request) request.meetup = input.value;
  saveBooks();
}

function init() {
  loadStorage();
  loadWanted();
  window.addEventListener("scroll", scheduleScrollProgress, { passive: true });
  window.addEventListener("resize", scheduleScrollProgress, { passive: true });
  updateScrollProgress();
  document.addEventListener("click", handleClick);
  document.addEventListener("submit", handleSubmit);
  document.addEventListener("input", handleFilterEvent);
  document.addEventListener("change", handleFilterEvent);
  document.addEventListener("input", handleMeetupInput);
  document.addEventListener("click", (event) => {
    if (event.target === requestDialog) requestDialog.close();
  });
  window.addEventListener("storage", (event) => {
    if (event.key === STORAGE_KEY || event.key === IDENTITY_KEY) {
      loadStorage();
      render();
    }
    if (event.key === WANTED_KEY) {
      loadWanted();
      render();
    }
  });
  render();
}

init();
