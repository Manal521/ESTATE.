document.addEventListener("DOMContentLoaded", () => {

  // ---------- SETTINGS ----------
  const CONTACT_EMAIL = "manal.mansoor241@gmail.com"; // inquiries are delivered here
  const FAVORITES_KEY = "estateFavorites";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- PROPERTY DATA (sample listings) ----------
  const PROPERTIES = [
    { id: "1",  name: "The Modern Residence",   area: "DHA Phase 6",        city: "Karachi",    type: "house",     purpose: "sale", price: 45000000,  beds: 3, baths: 3, sqft: 2400, photo: "1600607687939-ce8a6c25118c", featured: true },
    { id: "2",  name: "Casa Verde",             area: "Gulberg III",        city: "Lahore",     type: "villa",     purpose: "sale", price: 32000000,  beds: 4, baths: 4, sqft: 3000, photo: "1600566753086-00f18fb6b3ea", featured: true },
    { id: "3",  name: "The Oak Apartment",      area: "F-11",               city: "Islamabad",  type: "apartment", purpose: "rent", price: 150000,    beds: 2, baths: 2, sqft: 1600, photo: "1600607687920-4e2a09cf159d", featured: true },
    { id: "4",  name: "Clifton Sea View",       area: "Clifton Block 5",    city: "Karachi",    type: "apartment", purpose: "sale", price: 38500000,  beds: 3, baths: 3, sqft: 2100, photo: "1545324418-cc1a3fa10c00" },
    { id: "5",  name: "Bahria Palm Villa",      area: "Bahria Town",        city: "Lahore",     type: "villa",     purpose: "sale", price: 68000000,  beds: 5, baths: 6, sqft: 5400, photo: "1613490493576-7fde63acd811" },
    { id: "6",  name: "The Skyline Residence",  area: "Gulshan-e-Iqbal",    city: "Karachi",    type: "apartment", purpose: "rent", price: 95000,     beds: 2, baths: 2, sqft: 1250, photo: "1600210492486-724fe5c67fb0" },
    { id: "7",  name: "Margalla Hills House",   area: "E-7",                city: "Islamabad",  type: "house",     purpose: "sale", price: 120000000, beds: 5, baths: 5, sqft: 6000, photo: "1600585154340-be6161a56a0c" },
    { id: "8",  name: "Garden Court Villa",     area: "DHA Phase 5",        city: "Lahore",     type: "villa",     purpose: "rent", price: 320000,    beds: 4, baths: 5, sqft: 4200, photo: "1600047509807-ba8f99d2cdde" },
    { id: "9",  name: "The Pearl Penthouse",    area: "Clifton Block 8",    city: "Karachi",    type: "apartment", purpose: "sale", price: 95000000,  beds: 4, baths: 4, sqft: 3600, photo: "1600596542815-ffad4c1539a9" },
    { id: "10", name: "Willow Lane House",      area: "Bahria Town Phase 4", city: "Rawalpindi", type: "house",    purpose: "sale", price: 28000000,  beds: 4, baths: 3, sqft: 2800, photo: "1564013799919-ab600027ffc6" },
    { id: "11", name: "Urban Loft",             area: "DHA Phase 8",        city: "Karachi",    type: "apartment", purpose: "rent", price: 85000,     beds: 1, baths: 1, sqft: 900,  photo: "1600585154526-990dced4db0d" },
    { id: "12", name: "Serene Heights",         area: "Askari 11",          city: "Lahore",     type: "house",     purpose: "rent", price: 210000,    beds: 4, baths: 4, sqft: 3500, photo: "1512917774080-9991f1c4c750" }
  ];

  const AMENITIES = {
    house:     ["Modern Kitchen", "Spacious Living Area", "Secure Parking", "Private Garden", "Natural Lighting", "Prime Location"],
    villa:     ["Designer Kitchen", "Private Garden", "Covered Parking", "Large Bedrooms", "Gated Community", "24/7 Security"],
    apartment: ["Modern Kitchen", "Elevator Access", "Secure Parking", "Balcony", "24/7 Security", "Prime Location"]
  };

  // ---------- HELPERS ----------
  const num = n => Number(n).toLocaleString("en-US");
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const trim = n => String(Number(n.toFixed(2)));
  const photo = (p, w) => `https://images.unsplash.com/photo-${p.photo}?auto=format&fit=crop&w=${w}&q=85`;
  const where = p => `${p.area}, ${p.city}`;
  const byId = id => PROPERTIES.find(p => p.id === String(id));

  function priceText(p) {
    if (p.purpose === "rent") {
      return p.price >= 100000 ? `PKR ${trim(p.price / 100000)} Lac / mo.` : `PKR ${num(p.price)} / mo.`;
    }
    return p.price >= 10000000 ? `PKR ${trim(p.price / 10000000)} Crore` : `PKR ${trim(p.price / 100000)} Lac`;
  }

  function describe(p) {
    const base = `${p.name} is a ${p.type} in ${where(p)}, with ${p.beds} bedroom${p.beds > 1 ? "s" : ""}, ${p.baths} bathroom${p.baths > 1 ? "s" : ""} and ${num(p.sqft)} sq. ft. of thoughtfully planned space. `;
    return base + (p.purpose === "rent"
      ? "Bright, well-finished and ready to move into, it is an excellent rental in a sought-after neighbourhood."
      : "Elegant architecture, premium finishes and a prime location make it a strong choice for a home or an investment.");
  }

  // ---------- FAVOURITES (saved in the browser's localStorage) ----------
  function getFavs() {
    try {
      const saved = JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]");
      return Array.isArray(saved) ? saved.map(String) : [];
    } catch { return []; }
  }

  function saveFavs(list) {
    try { localStorage.setItem(FAVORITES_KEY, JSON.stringify(list)); } catch { /* storage blocked */ }
  }

  let onFavsChanged = () => {};

  function refreshFavUI() {
    const favs = getFavs();
    document.querySelectorAll(".favorite-btn").forEach(btn => {
      const on = favs.includes(String(btn.dataset.id));
      btn.classList.toggle("is-favorite", on);
      btn.textContent = on ? "♥" : "♡";
      btn.setAttribute("aria-pressed", String(on));
      btn.setAttribute("aria-label", on ? "Remove from favourites" : "Add to favourites");
    });
    document.querySelectorAll("[data-fav-count]").forEach(el => { el.textContent = favs.length; });
  }

  document.addEventListener("click", event => {
    const btn = event.target.closest(".favorite-btn");
    if (!btn) return;
    const id = String(btn.dataset.id);
    let favs = getFavs();
    favs = favs.includes(id) ? favs.filter(x => x !== id) : [...favs, id];
    saveFavs(favs);
    refreshFavUI();
    onFavsChanged();
  });

  // ---------- CARDS ----------
  function cardHTML(p) {
    return `
      <article class="property-card reveal">
        <div class="card-image">
          <img src="${photo(p, 900)}" alt="${p.name}" loading="lazy">
          <span class="listing-status ${p.purpose === "rent" ? "rent-status" : ""}">FOR ${p.purpose === "rent" ? "RENT" : "SALE"}</span>
          <button class="favorite-btn" data-id="${p.id}" aria-label="Add to favourites" aria-pressed="false">♡</button>
        </div>
        <div class="card-info">
          <span class="property-location">${where(p).toUpperCase()}</span>
          <h3><a href="property-details.html?id=${p.id}">${p.name}</a></h3>
          <div class="property-details">
            <span>${p.beds} Bed${p.beds > 1 ? "s" : ""}</span>
            <span>${p.baths} Bath${p.baths > 1 ? "s" : ""}</span>
            <span>${num(p.sqft)} Sq. Ft.</span>
          </div>
          <div class="property-price">
            <strong>${priceText(p)}</strong>
            <a href="property-details.html?id=${p.id}">View Details ↗</a>
          </div>
        </div>
      </article>`;
  }

  function renderCards(container, list) {
    container.innerHTML = list.map(cardHTML).join("");
    container.querySelectorAll(".reveal").forEach((el, i) => el.style.setProperty("--d", `${Math.min(i, 5) * 0.08}s`));
    refreshFavUI();
    observeReveals();
  }

  // broken image → shows the gradient placeholder instead of an ugly icon
  document.addEventListener("error", e => {
    if (e.target.tagName === "IMG") e.target.classList.add("img-broken");
  }, true);

  // ---------- SCROLL REVEAL ----------
  const revealObserver = "IntersectionObserver" in window
    ? new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) { entry.target.classList.add("visible"); obs.unobserve(entry.target); }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -5% 0px" })
    : null;

  function observeReveals() {
    document.querySelectorAll(".reveal:not(.visible)").forEach(el => {
      revealObserver ? revealObserver.observe(el) : el.classList.add("visible");
    });
  }

  // ---------- NAVIGATION ----------
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  function setMenu(open) {
    if (!menuToggle || !navLinks) return;
    navLinks.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
  }

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => setMenu(!navLinks.classList.contains("open")));
    navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setMenu(false)));
    document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
  }

  const navbar = document.querySelector(".navbar");
  const onScroll = () => navbar && navbar.classList.toggle("scrolled", window.scrollY > 20);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // ---------- HOME PAGE ----------
  const featuredGrid = document.getElementById("featuredGrid");
  if (featuredGrid) renderCards(featuredGrid, PROPERTIES.filter(p => p.featured));

  const homeSearchForm = document.getElementById("homeSearchForm");
  if (homeSearchForm) {
    homeSearchForm.addEventListener("submit", event => {
      event.preventDefault();
      const params = new URLSearchParams();
      const location = document.getElementById("homeLocation").value.trim();
      const type = document.getElementById("homeType").value;
      const purpose = document.getElementById("homePurpose").value;
      if (location) params.set("location", location);
      if (type) params.set("type", type);
      if (purpose) params.set("purpose", purpose);
      window.location.href = `properties.html?${params.toString()}`;
    });
  }

  // contact form → email inbox
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    const status = document.getElementById("formStatus");
    const submitBtn = contactForm.querySelector("button[type=submit]");
    const label = submitBtn.querySelector("b");
    const messageBox = document.getElementById("contactMessage");

    const wanted = new URLSearchParams(window.location.search).get("property");
    if (wanted) messageBox.value = `Hello ESTATE, I'm interested in "${wanted}". Please share more details.`;

    const say = (html, isError = false) => { status.innerHTML = html; status.classList.toggle("error", isError); };

    contactForm.addEventListener("submit", async event => {
      event.preventDefault();
      if (document.getElementById("contactHoney").value) return; // bot trap

      const data = {
        name: document.getElementById("contactName").value.trim(),
        email: document.getElementById("contactEmail").value.trim(),
        message: messageBox.value.trim()
      };

      if (!data.name || !data.message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
        say("Please fill in every field with a valid email address.", true);
        return;
      }

      submitBtn.disabled = true;
      label.textContent = "Sending…";
      say("Sending your inquiry…");

      const slow = setTimeout(() => say("Still sending… this can take a few seconds."), 6000);
      const controller = new AbortController();
      const abort = setTimeout(() => controller.abort(), 25000);
      let sent = false, timedOut = false;

      try {
        const response = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            name: data.name, email: data.email, message: data.message,
            _subject: `New ESTATE inquiry from ${data.name}`, _replyto: data.email, _template: "table", _captcha: "false"
          })
        });
        let result = {};
        try { result = await response.json(); } catch { /* non-JSON reply is fine */ }
        sent = response.ok && String(result.success) !== "false";
      } catch (error) {
        timedOut = error.name === "AbortError";
      } finally {
        clearTimeout(slow);
        clearTimeout(abort);
      }

      if (sent) {
        contactForm.reset();
        say("✓ Thank you, your inquiry has been sent. We will reply within two working days.");
        label.textContent = "Sent ✓";
        setTimeout(() => { label.textContent = "Send Inquiry"; submitBtn.disabled = false; }, 3500);
      } else {
        const body = `Name: ${data.name}\nEmail: ${data.email}\n\n${data.message}`;
        const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Property Inquiry")}&body=${encodeURIComponent(body)}`;
        say(`${timedOut ? "This is taking too long. " : "We could not confirm that your message was delivered. "}<a href="${mailto}">Send it from your email app</a> instead if you do not hear back.`, true);
        label.textContent = "Send Inquiry";
        submitBtn.disabled = false;
      }
    });
  }

  // ---------- LISTING PAGE: search, filters, sort, saved ----------
  const listingGrid = document.getElementById("listingGrid");
  if (listingGrid) {
    const searchInput = document.getElementById("propertySearch");
    const typeFilter = document.getElementById("propertyType");
    const purposeFilter = document.getElementById("propertyPurpose");
    const sortFilter = document.getElementById("propertySort");
    const savedToggle = document.getElementById("savedToggle");
    const countEl = document.getElementById("propertyCount");
    const noResults = document.getElementById("noResults");

    const params = new URLSearchParams(window.location.search);
    if (params.get("location")) searchInput.value = params.get("location");
    if (params.get("type")) typeFilter.value = params.get("type");
    if (params.get("purpose")) purposeFilter.value = params.get("purpose");
    if (params.get("saved") === "1") savedToggle.setAttribute("aria-pressed", "true");

    function applyFilters() {
      const q = searchInput.value.toLowerCase().trim();
      const savedOnly = savedToggle.getAttribute("aria-pressed") === "true";
      const favs = getFavs();

      let list = PROPERTIES.filter(p =>
        (!q || `${p.name} ${p.area} ${p.city}`.toLowerCase().includes(q)) &&
        (!typeFilter.value || p.type === typeFilter.value) &&
        (!purposeFilter.value || p.purpose === purposeFilter.value) &&
        (!savedOnly || favs.includes(p.id))
      );

      if (sortFilter.value === "low") list = [...list].sort((a, b) => a.price - b.price);
      if (sortFilter.value === "high") list = [...list].sort((a, b) => b.price - a.price);

      renderCards(listingGrid, list);
      countEl.textContent = list.length;
      noResults.hidden = list.length > 0;
      if (!list.length) {
        noResults.querySelector("p").textContent = savedOnly && !favs.length
          ? "You have not saved any properties yet. Tap the heart on a property to save it."
          : "Try changing your search or filters.";
      }
    }

    [searchInput, typeFilter, purposeFilter, sortFilter].forEach(el => {
      el.addEventListener("input", applyFilters);
      el.addEventListener("change", applyFilters);
    });
    savedToggle.addEventListener("click", () => {
      savedToggle.setAttribute("aria-pressed", String(savedToggle.getAttribute("aria-pressed") !== "true"));
      applyFilters();
    });

    onFavsChanged = () => { if (savedToggle.getAttribute("aria-pressed") === "true") applyFilters(); };
    applyFilters();
  }

  // ---------- DETAILS PAGE ----------
  const detailTitle = document.getElementById("detailTitle");
  if (detailTitle) {
    const set = (id, value) => { const el = document.getElementById(id); if (el) el.textContent = value; };
    const p = byId(new URLSearchParams(window.location.search).get("id") || "1");

    if (!p) {
      detailTitle.textContent = "Property Not Found";
      set("detailLocation", "This listing may have been removed.");
      set("detailDescription", "Sorry, we could not find this property. Please explore our available listings.");
      ["detailGallery", "detailSpecs", "mortgageSection", "detailFeatures"].forEach(id => {
        const el = document.getElementById(id); if (el) el.hidden = true;
      });
    } else {
      document.title = `${p.name} | ESTATE.`;
      detailTitle.textContent = p.name;
      set("detailLocation", `${where(p)}, Pakistan`);
      set("detailPrice", priceText(p));
      set("detailStatus", p.purpose === "rent" ? "For Rent" : "For Sale");
      set("detailBeds", p.beds);
      set("detailBaths", p.baths);
      set("detailArea", num(p.sqft));
      set("detailType", cap(p.type));
      set("detailDescription", describe(p));

      const img = document.getElementById("detailImage");
      img.src = photo(p, 1600);
      img.alt = p.name;
      document.getElementById("detailFav").dataset.id = p.id;

      const amenities = document.getElementById("detailAmenities");
      amenities.replaceChildren(...AMENITIES[p.type].map(item => {
        const span = document.createElement("span");
        span.textContent = `✓ ${item}`;
        return span;
      }));

      const contactLink = document.getElementById("detailContact");
      contactLink.href = `index.html?property=${encodeURIComponent(p.name)}#contact`;

      // Mortgage calculator: only makes sense for properties that are for sale
      const mortgage = document.getElementById("mortgageSection");
      if (p.purpose === "rent") {
        mortgage.innerHTML = `<span class="eyebrow">FINANCIAL PLANNING</span><h2>Mortgage Calculator</h2>
          <p>This property is available for rent, so a mortgage does not apply. The mortgage calculator is available on properties that are for sale.</p>`;
        document.getElementById("mortgageJump").hidden = true;
      } else {
        document.getElementById("propertyPrice").value = p.price;
        document.getElementById("downPayment").value = Math.round(p.price * 0.2);
      }
    }
  }

  // ---------- MORTGAGE CALCULATOR (calculates only when the button is clicked) ----------
  const calcBtn = document.getElementById("calculateMortgage");
  if (calcBtn) {
    const LIMITS = { downMinPct: 5, downMaxPct: 90, rateMin: 1, rateMax: 30, yearsMin: 1, yearsMax: 30, minPrice: 1000000 };
    const result = document.getElementById("monthlyPayment");
    const field = id => document.getElementById(id);
    const PROMPT = "Enter your details and press “Calculate Monthly Payment”.";

    // short PKR text: 22.5 Lac, 4.05 Crore
    const shortPKR = n => n >= 10000000 ? `${trim(n / 10000000)} Crore` : n >= 100000 ? `${trim(n / 100000)} Lac` : num(Math.round(n));

    function updateHints() {
      const price = Number(field("propertyPrice").value);
      const hint = field("downHint");
      const down = Number(field("downPayment").value);
      const lo = price * LIMITS.downMinPct / 100, hi = price * LIMITS.downMaxPct / 100;
      hint.textContent = price > 0
        ? `Allowed: PKR ${shortPKR(lo)} (${LIMITS.downMinPct}%) to PKR ${shortPKR(hi)} (${LIMITS.downMaxPct}%)`
        : "Enter the property price first.";
      const out = field("downPayment").value.trim() !== "" && price > 0 && (down < lo || down > hi);
      hint.classList.toggle("bad", out);
      field("downPayment").classList.toggle("invalid", out);
    }

    const inputIds = ["propertyPrice", "downPayment", "interestRate", "loanYears"];
    const clearInvalid = () => inputIds.forEach(id => field(id).classList.remove("invalid"));

    function showError(message, id) {
      result.classList.add("error");
      result.textContent = "⚠ " + message;
      if (id) field(id).classList.add("invalid");
    }

    function calculate() {
      clearInvalid();
      const raw = id => field(id).value.trim();
      const names = { propertyPrice: "Property price", downPayment: "Down payment", interestRate: "Interest rate", loanYears: "Loan duration" };

      // 1. empty fields
      for (const id of Object.keys(names)) {
        if (raw(id) === "") return showError(`${names[id]} is required.`, id);
      }

      const price = Number(raw("propertyPrice"));
      const down = Number(raw("downPayment"));
      const rate = Number(raw("interestRate"));
      const years = Number(raw("loanYears"));

      // 2. valid numbers, no negatives
      if (![price, down, rate, years].every(Number.isFinite)) return showError("Please enter numbers only.", [price, down, rate, years].findIndex(v => !Number.isFinite(v)) === -1 ? null : inputIds[[price, down, rate, years].findIndex(v => !Number.isFinite(v))]);
      if (price <= 0) return showError("Property price must be greater than zero.", "propertyPrice");
      if (price < LIMITS.minPrice) return showError(`Property price must be at least PKR ${shortPKR(LIMITS.minPrice)}.`, "propertyPrice");
      if (down < 0 || rate < 0 || years < 0) return showError("Negative values are not allowed.", [price, down, rate, years].findIndex(v => v < 0) === 0 ? "propertyPrice" : inputIds[[price, down, rate, years].findIndex(v => v < 0)]);

      // 3. limits
      const minDown = price * LIMITS.downMinPct / 100;
      const maxDown = price * LIMITS.downMaxPct / 100;
      if (down >= price) return showError("Down payment must be less than the property price.", "downPayment");
      if (down < minDown || down > maxDown) {
        return showError(`Down payment must be between ${LIMITS.downMinPct}% and ${LIMITS.downMaxPct}% of the price (PKR ${shortPKR(minDown)} to PKR ${shortPKR(maxDown)}).`, "downPayment");
      }
      if (rate < LIMITS.rateMin || rate > LIMITS.rateMax) {
        return showError(`Interest rate must be between ${LIMITS.rateMin}% and ${LIMITS.rateMax}%.`, "interestRate");
      }
      if (Math.round(rate * 100) / 100 !== rate) return showError("Interest rate can have at most 2 decimal places.", "interestRate");
      if (!Number.isInteger(years)) return showError("Loan duration must be a whole number of years.", "loanYears");
      if (years < LIMITS.yearsMin || years > LIMITS.yearsMax) {
        return showError(`Loan duration must be between ${LIMITS.yearsMin} and ${LIMITS.yearsMax} years.`, "loanYears");
      }

      // 4. calculate
      const loan = price - down;
      const r = rate / 100 / 12;
      const n = years * 12;
      const monthly = loan * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);
      const total = monthly * n;

      result.classList.remove("error");
      result.innerHTML = `Estimated monthly payment
        <span class="big">PKR ${num(Math.round(monthly))}</span>
        <div class="mini">
          <div><b>PKR ${num(Math.round(loan))}</b><small>Loan amount</small></div>
          <div><b>PKR ${num(Math.round(total - loan))}</b><small>Total interest</small></div>
          <div><b>PKR ${num(Math.round(total))}</b><small>Total repayment</small></div>
        </div>`;
    }

    calcBtn.addEventListener("click", calculate);

    // typing never calculates; it only refreshes the hint and tells the visitor the old result is out of date
    ["propertyPrice", "downPayment", "interestRate", "loanYears"].forEach(id => {
      field(id).addEventListener("input", () => {
        field(id).classList.remove("invalid");
        updateHints();
        if (result.querySelector(".big") || result.classList.contains("error")) {
          result.classList.remove("error");
          result.textContent = "Values changed. Press “Calculate Monthly Payment” to update.";
        }
      });
    });

    result.textContent = PROMPT;
    updateHints();
  }

  // ---------- INIT ----------
  refreshFavUI();
  observeReveals();
});