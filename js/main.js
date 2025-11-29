const API_KEY = "eba8b9a7199efdcb0ca1f96879b83c44"; 
const BASE = "https://api.themoviedb.org/3";
const TRENDING = `${BASE}/trending/all/day?api_key=${API_KEY}`;
const SEARCH_EP = (q) => `${BASE}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(q)}`;
const IMG_BASE = "https://image.tmdb.org/t/p/w500";
const FALLBACK_IMG = "https://via.placeholder.com/500x750/222/FFFFFF?text=No+Image";


const container = document.querySelector("section.section1 .container");
const contactHeading = container ? container.querySelector(".text-white.mt-5") : null;
const searchInput = document.getElementById("exampleFormControlInput1");


if (!container) console.error("Expected container not found: section.section1 .container");

function escapeHtml(s) {
    if (!s) return "";
    return String(s)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}
function truncate(s, n = 160) {
    if (!s) return "";
    return s.length > n ? s.slice(0, n - 1) + "…" : s;
}
function debounce(fn, wait = 400) {
    let t;
    return function (...a) { clearTimeout(t); t = setTimeout(() => fn.apply(this, a), wait); };
}
function removeExistingRowsBeforeContact() {
    if (!container) return;
    const children = Array.from(container.children);

    const contactIndex = children.indexOf(contactHeading);
    const limit = contactIndex === -1 ? children.length : contactIndex;
    for (let i = 0; i < limit; i++) {
        const el = children[i];
        if (el && el.classList && el.classList.contains("row")) el.remove();
    }
}

function createCard(movie) {
    const title = movie.title || movie.name || "No Title";
    const overview = movie.overview || "No overview available.";
    const vote = movie.vote_average ?? "—";
    const date = movie.release_date || movie.first_air_date || "Unknown";
    const poster = movie.poster_path ? IMG_BASE + movie.poster_path : FALLBACK_IMG;

    const card = document.createElement("div");
    card.className = "card col-md-4 position-relative fade-in";  

    card.innerHTML = `
    <div class="imgg">
      <div class="layer text-white">
        <div class="container">
          <h2 class="text-center mt-4">${escapeHtml(title)}</h2>
          <p>${escapeHtml(truncate(overview, 170))}</p>
          <p><strong>Rate:</strong> ${escapeHtml(String(vote))} &nbsp; <strong>Date:</strong> ${escapeHtml(date)}</p>
        </div>
      </div>
      <img src="${poster}" alt="${escapeHtml(title)}" onerror="this.src='${FALLBACK_IMG}'">
    </div>
  `;

    return card;
}

function renderMovies(list = []) {
    if (!container) return;
    removeExistingRowsBeforeContact();

    const fragment = document.createDocumentFragment();
    let row = null;

    list.forEach((m, i) => {
        if (i % 3 === 0) {
            row = document.createElement("div");
            row.className = "row g-5 mt-2";
            fragment.appendChild(row);
        }
        row.appendChild(createCard(m));
    });

    if (contactHeading && contactHeading.parentNode === container) {
        container.insertBefore(fragment, contactHeading);
    } else {
        container.appendChild(fragment);
    }
}
async function fetchAndRender(url) {
    if (!container) return;

    const existing = container.querySelector(".loading-msg");
    if (existing) existing.remove();
    const loading = document.createElement("div");
    loading.className = "text-white mt-4 loading-msg";
    loading.textContent = "Loading movies…";
    if (contactHeading && contactHeading.parentNode === container) container.insertBefore(loading, contactHeading);
    else container.appendChild(loading);

    try {
        const res = await fetch(url);
        loading.remove();
        if (!res.ok) {
            console.error("Fetch failed:", res.status, res.statusText);
            const err = document.createElement("div");
            err.className = "text-white mt-4";
            err.textContent = ` ${res.status} ${res.statusText}`;
            container.insertBefore(err, contactHeading || null);
            return;
        }
        const data = await res.json();
        if (!data || !data.results) {
            console.error("No results", data);
            return;
        }
        renderMovies(data.results);
    } catch (e) {
        loading.remove();
        console.error("Network/error:", e);
        const msg = document.createElement("div");
        msg.className = "text-white mt-4";
        
        container.insertBefore(msg, contactHeading || null);
    }
}
fetchAndRender(TRENDING);
if (searchInput) {
    searchInput.addEventListener("input", debounce(function (e) {
        const q = e.target.value.trim();
        if (!q) {
            fetchAndRender(TRENDING);
            return;
        }
        fetchAndRender(SEARCH_EP(q));
    }, 450));
} else {
    console.warn("Search input not found (id=exampleFormControlInput1).");
}

const nameRegex = /^[\p{L}][\p{L}\s'-]{1,29}$/u;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const phoneRegex = /^\+?\d{7,15}$/;
const messageRegex = /^(.|\s){10,1000}$/;


const ENDPOINTS = {
    now: `${BASE}/movie/now_playing?api_key=${API_KEY}`,
    popular: `${BASE}/movie/popular?api_key=${API_KEY}`,
    top: `${BASE}/movie/top_rated?api_key=${API_KEY}`,
    trending: `${BASE}/trending/movie/day?api_key=${API_KEY}`,
    upcoming: `${BASE}/movie/upcoming?api_key=${API_KEY}`,
};

const navLinks = document.querySelectorAll("[data-type]");

navLinks.forEach(link => {
    link.addEventListener("click", (e) => {
        const type = e.target.dataset.type;

        if (!type || !ENDPOINTS[type]) return;


        getMovies(ENDPOINTS[type]);

        const offcanvasEl = document.querySelector(".offcanvas");
        if (offcanvasEl) {
            const bsOffcanvas = bootstrap.Offcanvas.getInstance(offcanvasEl);
            if (bsOffcanvas) bsOffcanvas.hide();
        }
    });
});

var nameInput = document.getElementById("nameInput");
var emailInput = document.getElementById("emailInput");
var phoneInput = document.getElementById("phoneInput");
var ageInput = document.getElementById("ageInput");
var passInput = document.getElementById("passInput");
var repassInput = document.getElementById("repassInput");
var submitBtn = document.getElementById("submitBtn");

var nameAlert = document.getElementById("nameAlert");
var emailAlert = document.getElementById("emailAlert");
var phoneAlert = document.getElementById("phoneAlert");
var ageAlert = document.getElementById("ageAlert");
var passAlert = document.getElementById("passAlert");
var repassAlert = document.getElementById("repassAlert");

function checkFormValidity() {
    if (
        validateName() &&
        validateEmail() &&
        validatePhone() &&
        validateAge() &&
        validatePass() &&
        validateRepass()
    ) {
        submitBtn.disabled = false;
    } else {
        submitBtn.disabled = true;
    }
}

function validateName() {
    var regex = /^[a-zA-Z\s]{3,}$/;
    if (regex.test(nameInput.value)) {
        nameAlert.classList.add("d-none");
        return true;
    } else {
        nameAlert.classList.remove("d-none");
        return false;
    }
}

function validateEmail() {
    var regex = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;
    if (regex.test(emailInput.value)) {
        emailAlert.classList.add("d-none");
        return true;
    } else {
        emailAlert.classList.remove("d-none");
        return false;
    }
}

function validatePhone() {
    var regex = /^01[0125][0-9]{8}$/;
    if (regex.test(phoneInput.value)) {
        phoneAlert.classList.add("d-none");
        return true;
    } else {
        phoneAlert.classList.remove("d-none");
        return false;
    }
}

function validateAge() {
    if (ageInput.value >= 16 && ageInput.value <= 80) {
        ageAlert.classList.add("d-none");
        return true;
    } else {
        ageAlert.classList.remove("d-none");
        return false;
    }
}

function validatePass() {
    if (passInput.value.length >= 6) {
        passAlert.classList.add("d-none");
        return true;
    } else {
        passAlert.classList.remove("d-none");
        return false;
    }
}

function validateRepass() {
    if (repassInput.value === passInput.value && repassInput.value !== "") {
        repassAlert.classList.add("d-none");
        return true;
    } else {
        repassAlert.classList.remove("d-none");
        return false;
    }
}


const NAV_ENDPOINTS = {
    now: `${BASE}/movie/now_playing?api_key=${API_KEY}`,
    popular: `${BASE}/movie/popular?api_key=${API_KEY}`,
    top: `${BASE}/movie/top_rated?api_key=${API_KEY}`,
    trending: `${BASE}/trending/movie/day?api_key=${API_KEY}`,
    upcoming: `${BASE}/movie/upcoming?api_key=${API_KEY}`,
};

const TEXT_MAP = {
    "now playing": "now",
    "nowplaying": "now",
    "now": "now",
    "popular": "popular",
    "top rated": "top",
    "toprated": "top",
    "top": "top",
    "trending": "trending",
    "upcoming": "upcoming"
};

const possibleLinks = document.querySelectorAll(".offcanvas .nav-link, nav .nav-link, .navbar-nav .nav-link, .yyy, .nav-link");

if (possibleLinks.length === 0) {
    console.warn("Navbar links not found by selector. Confirm your nav links have class 'nav-link' or are inside .offcanvas/nav element.");
}

possibleLinks.forEach(link => {

    const txt = (link.dataset && link.dataset.type) ? link.dataset.type.trim().toLowerCase() : (link.textContent || "").trim().toLowerCase();

    link.addEventListener("click", (e) => {
        
        if (link.tagName.toLowerCase() === "a") e.preventDefault();

        let key = link.dataset && link.dataset.type ? link.dataset.type.trim().toLowerCase() : null;
        if (!key) {

            const raw = (link.textContent || "").trim().toLowerCase();
            key = TEXT_MAP[raw] || null;
        }
        if (!key || !NAV_ENDPOINTS[key]) {

            return;
        }

        const url = NAV_ENDPOINTS[key];

        if (typeof fetchAndRender === "function") {
            fetchAndRender(url);

        } else if (typeof getMovies === "function") {

            getMovies(url);

        } else {

            fetch(url)
                .then(r => {
                    if (!r.ok) throw new Error(`HTTP ${r.status}`);
                    return r.json();
                })
                .then(data => {
                    if (typeof renderMovies === "function") {
                        renderMovies(data.results);
                    } else if (typeof displayMovies === "function") {
                        displayMovies(data.results);

                    } else {

                        console.warn("No renderMovies/displayMovies found — you can add renderMovies or displayMovies to handle data.");

                        const container = document.querySelector("section.section1 .container");
                        const contact = container ? container.querySelector(".text-white.mt-5") : null;


                        if (!container) return;
                        Array.from(container.querySelectorAll("div.row")).forEach(r => r.remove());
                        const frag = document.createDocumentFragment();
                        let row;
                        data.results.forEach((m, i) => {
                            if (i % 3 === 0) {
                                row = document.createElement("div");
                                row.className = "row g-5 mt-2";
                                frag.appendChild(row);
                            }
                            const col = document.createElement("div");
                            col.className = "card col-md-4 position-relative";
                            const title = m.title || m.name || "No Title";
                            const overview = m.overview || "";
                            const poster = m.poster_path ? (IMG_BASE + m.poster_path) : FALLBACK_IMG;
                            col.innerHTML = `
                <div class="imgg">
                  <div class="layer text-white">
                    <div class="container">
                      <h2 class="text-center mt-4">${title}</h2>
                      <p>${overview.slice(0, 160)}...</p>
                      <p><strong>Rate:</strong> ${m.vote_average ?? "—"} &nbsp; <strong>Date:</strong> ${m.release_date || m.first_air_date || "Unknown"}</p>
                    </div>
                  </div>
                  <img src="${poster}" alt="${title}" onerror="this.src='${FALLBACK_IMG}'">
                </div>
              `;
                            row.appendChild(col);
                        });
                        if (contact && contact.parentNode === container) container.insertBefore(frag, contact);
                        else container.appendChild(frag);
                    }
                })
                .catch(err => {
                    console.error("Navbar fetch error:", err);
                });
        }

        const offEl = document.querySelector(".offcanvas");
        if (offEl && typeof bootstrap !== "undefined") {
            const inst = bootstrap.Offcanvas.getInstance(offEl) || new bootstrap.Offcanvas(offEl);
            try { inst.hide(); } catch (e) {  }
        }
    });
});




nameInput.addEventListener("input", checkFormValidity);
emailInput.addEventListener("input", checkFormValidity);
phoneInput.addEventListener("input", checkFormValidity);
ageInput.addEventListener("input", checkFormValidity);
passInput.addEventListener("input", checkFormValidity);
repassInput.addEventListener("input", checkFormValidity);

document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Form Submitted Successfully!");
});
