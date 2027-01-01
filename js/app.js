import {
  BRANDS,
  OBJECTS,
  SYSTEMS,
  findPackage,
} from "./data.js";

const state = {
  system: "mono25",
  brand: "samsung",
  object: "",
  flaeche: "",
  details: "",
};

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];


function formatKw(kw) {
  if (!kw || kw === "nach Bedarf") return "Leistung nach Bedarf";
  return `${kw} kW`;
}

function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isPhone(value) {
  const digits = value.replace(/\D/g, "");
  return digits.length >= 6 && digits.length <= 16;
}

function validatePayload(payload) {
  const errors = {};
  if (payload.name.trim().length < 2) errors.name = "Bitte geben Sie Ihren Namen an.";
  if (!payload.kontakt.trim()) {
    errors.kontakt = "Bitte geben Sie eine E-Mail-Adresse oder Telefonnummer an.";
  } else if (!isEmail(payload.kontakt.trim()) && !isPhone(payload.kontakt.trim())) {
    errors.kontakt = "Bitte prüfen Sie E-Mail-Adresse oder Telefonnummer.";
  }
  if (payload.ort.trim().length < 2) errors.ort = "Bitte geben Sie PLZ oder Ort an.";
  if (!payload.datenschutz) errors.datenschutz = "Bitte bestätigen Sie die Datenschutzhinweise.";
  return errors;
}

function systemLabel(id) {
  const sys = SYSTEMS.find((s) => s.id === id);
  return sys ? `${sys.title} · ${sys.detail}` : id;
}

function currentSelection() {
  return findPackage(state.brand, state.system);
}

function selectionText() {
  const found = currentSelection();
  if (!found) return "";
  const objekt = OBJECTS.find((o) => o.id === state.object)?.label;
  return [
    systemLabel(state.system),
    found.brand.name,
    found.pkg.modell,
    objekt ? `Objekt: ${objekt}` : "",
    state.flaeche ? `Raumgröße: ${state.flaeche} m²` : "",
    state.details ? `Details: ${state.details}` : "",
  ]
    .filter(Boolean)
    .join(" · ");
}

function renderCalculator() {
  const sysWrap = $("#system-choices");
  const brandWrap = $("#brand-choices");
  const objWrap = $("#object-choices");
  if (!sysWrap) return;

  sysWrap.innerHTML = SYSTEMS.map(
    (sys) => `
      <button class="choice" type="button" data-system="${sys.id}" aria-pressed="${state.system === sys.id}">
        <strong>${sys.title}</strong>
        <span>${sys.detail}</span>
      </button>`
  ).join("");

  brandWrap.innerHTML = BRANDS.map((brand) => {
    return `
      <button class="choice brand-choice" type="button" data-brand="${brand.id}" aria-pressed="${state.brand === brand.id}">
        <strong>${brand.name}</strong>
        <span>${brand.tier}</span>
      </button>`;
  }).join("");

  objWrap.innerHTML = OBJECTS.map(
    (obj) => `
      <button class="choice" type="button" data-object="${obj.id}" aria-pressed="${state.object === obj.id}">
        <strong>${obj.label}</strong>
      </button>`
  ).join("");

  const found = currentSelection();
  const result = $("#calc-result");
  const highlights = found.brand.strengths.slice(0, 3);
  const objektLabel = OBJECTS.find((o) => o.id === state.object)?.label;
  result.innerHTML = `
    <p class="kicker">Ihre Auswahl für Ihr persönliches Angebot</p>
    <h3>${found.brand.name}</h3>
    <dl class="summary-list">
      <div><dt>System</dt><dd>${systemLabel(state.system)}</dd></div>
      <div><dt>Modell</dt><dd>${found.pkg.modell} · ${formatKw(found.pkg.kw)}</dd></div>
      <div><dt>Objekt</dt><dd>${objektLabel || "nicht angegeben"}</dd></div>
      <div><dt>Raumgröße</dt><dd>${state.flaeche ? escapeHtml(state.flaeche) + " m²" : "nicht angegeben"}</dd></div>
      ${state.details ? `<div><dt>Details</dt><dd>${escapeHtml(state.details)}</dd></div>` : ""}
    </dl>
    <ul class="result-list">
      ${highlights.map((item) => `<li><i class="check" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3"><path d="M4 12.5l5 5L20 6.5"/></svg></i><span>${item}</span></li>`).join("")}
    </ul>
    <button class="btn btn-primary btn-block" type="button" id="ask-package">Weiter: Kontaktdaten eingeben &amp; Angebot anfordern</button>
    <p class="note">Kein Preis vorab: Wir senden Ihnen auf Basis Ihrer Auswahl ein individuelles Angebot inkl. Einbau.</p>
  `;

  const systemField = $("#system");
  if (systemField) systemField.value = selectionText();
  updateSelectionBox();
}

function escapeHtml(v) {
  return String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

function updateSelectionBox() {
  const box = $("#selection-box");
  if (!box) return;
  box.hidden = false;
  box.innerHTML = `<strong>Ihre Auswahl für Ihr persönliches Angebot</strong><p>${escapeHtml(selectionText())}</p>`;
}

function fillFormFromCalculator() {
  const field = $("#system");
  const message = $("#nachricht");
  if (field) field.value = selectionText();
  const objektField = $("#objekt");
  const objekt = OBJECTS.find((o) => o.id === state.object)?.label;
  if (objektField && objekt) objektField.value = objekt;
  if (message && !message.value.trim()) {
    message.value = objekt
      ? `Bitte senden Sie mir ein unverbindliches Angebot für meine Auswahl. Objektart: ${objekt}.`
      : "Bitte senden Sie mir ein unverbindliches Angebot für meine Auswahl.";
  }
  $("#anfrage")?.scrollIntoView({ behavior: "smooth", block: "start" });
  $("#name")?.focus({ preventScroll: true });
}

function renderBrands(activeId = "samsung", filter = "alle") {
  const tabs = $("#brand-tabs");
  const panel = $("#brand-panel");
  if (!tabs || !panel) return;

  tabs.innerHTML = BRANDS.map(
    (brand) =>
      `<button class="tab" type="button" role="tab" data-brand-tab="${brand.id}" aria-selected="${brand.id === activeId}">${brand.name}</button>`
  ).join("");

  const brand = BRANDS.find((b) => b.id === activeId) || BRANDS[0];
  const rows = brand.packages.filter((pkg) => filter === "alle" || pkg.system === filter);
  const missingMulti = filter === "multi2" && !brand.packages.some((p) => p.system === "multi2");

  panel.innerHTML = `
    <article class="card brand-copy">
      <p class="kicker">${brand.tier}</p>
      <h3>${brand.name}</h3>
      <p class="lead">${brand.profile}</p>
      <p class="note">Im Angebot: ${brand.series}. ${brand.extras}.</p>
      <div class="pill-row">${brand.ideal.map((item) => `<span class="pill">${item}</span>`).join("")}</div>
      <ul class="checklist">
        ${brand.strengths.map((item) => `<li><i class="check" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3"><path d="M4 12.5l5 5L20 6.5"/></svg></i><span>${item}</span></li>`).join("")}
      </ul>
    </article>
    <article class="card brand-prices">
      <p class="kicker">Inkl. Einbau</p>
      <h3>Modelle &amp; Ausführungen</h3>
      <table class="price-table">
        <thead><tr><th>Ausführung</th><th>Modell</th><th>Angebot</th></tr></thead>
        <tbody>
          ${
            rows.length
              ? rows
                  .map(
                    (pkg) => `<tr>
                      <td>${pkg.typ}<br><span class="note">${formatKw(pkg.kw)}</span></td>
                      <td>${pkg.modell}</td>
                      <td>Auf Anfrage</td>
                    </tr>`
                  )
                  .join("")
              : `<tr><td colspan="3">${missingMulti ? "Multi-Split für diese Marke derzeit auf Anfrage." : "Passende Modelle nennen wir Ihnen nach der Beratung."}</td></tr>`
          }
        </tbody>
      </table>
      <p class="note">Preise erhalten Sie im persönlichen Angebot inkl. Einbau.</p>
      <div class="hero-actions"><a class="btn btn-primary" href="/konfigurator.html?marke=${brand.id}">${brand.name} konfigurieren</a><a class="btn btn-outline" href="/kontakt.html?marke=${encodeURIComponent(brand.name)}#anfrage">Beratung anfragen</a></div>
    </article>
  `;
}

function setupFaq() {
  $$(".faq-item").forEach((item) => {
    const btn = $(".faq-btn", item);
    btn?.addEventListener("click", () => {
      const open = item.classList.contains("open");
      $$(".faq-item").forEach((other) => {
        other.classList.remove("open");
        $(".faq-btn", other)?.setAttribute("aria-expanded", "false");
        const icon = $(".faq-btn span:last-child", other);
        if (icon) icon.textContent = "+";
      });
      if (!open) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
        const icon = $("span:last-child", btn);
        if (icon) icon.textContent = "−";
      }
    });
  });
}

function setupNav() {
  const toggle = $("#nav-toggle");
  const mobile = $("#mobile-nav");
  toggle?.addEventListener("click", () => {
    const open = mobile.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  $$("#mobile-nav a").forEach((link) => {
    link.addEventListener("click", () => {
      mobile.classList.remove("open");
      toggle?.setAttribute("aria-expanded", "false");
    });
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mobile?.classList.contains("open")) {
      mobile.classList.remove("open");
      toggle?.setAttribute("aria-expanded", "false");
      toggle?.focus();
    }
  });
}

function setError(name, message) {
  const el = $(`[data-error="${name}"]`);
  if (el) el.textContent = message || "";
  const field = $(`#${name}`);
  if (field) field.setAttribute("aria-invalid", message ? "true" : "false");
}

function showErrors(errors) {
  ["name", "kontakt", "ort", "datenschutz"].forEach((key) => setError(key, errors[key] || ""));
  const first = ["name", "kontakt", "ort", "datenschutz"].find((key) => errors[key]);
  const field = first ? $(`#${first}`) : null;
  field?.focus({ preventScroll: true });
  field?.scrollIntoView({ behavior: "smooth", block: "center" });
}

async function submitForm(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const status = $("#form-status");
  const confirm = $("#form-confirm");
  ["name", "kontakt", "ort", "datenschutz"].forEach((key) => setError(key, ""));
  status.textContent = "";
  confirm.classList.remove("show");

  const payload = {
    name: form.name.value,
    kontakt: form.kontakt.value,
    ort: form.ort.value,
    objekt: form.objekt.value,
    system: form.system.value || selectionText(),
    nachricht: form.nachricht.value,
    datenschutz: form.datenschutz.checked,
  };

  const clientErrors = validatePayload(payload);
  if (Object.keys(clientErrors).length) {
    showErrors(clientErrors);
    status.textContent = "Bitte prüfen Sie Ihre Angaben.";
    return;
  }

  const submitBtn = $("#submit-anfrage");
  if (submitBtn.disabled) return;
  submitBtn.disabled = true;
  submitBtn.textContent = "Wird gesendet …";

  let redirecting = false;
  try {
    // Versand per E-Mail über GForms. FormSubmit.co ist seit Ende Dezember 2026 nicht mehr erreichbar.
    const recipient = "kontakt@klimawerk.net";
    const isLive = ["www.klimawerk.net", "klimawerk.net"].includes(location.hostname);
    const protocol = isLive && location.protocol === "https:" ? "https:" : "http:";
    const dataToSend = {
      ...payload,
      datenschutz: payload.datenschutz ? "Ja" : "Nein",
      _subject: "Neue Anfrage über klimawerk.net",
      _template: "table",
      _url: location.origin + location.pathname,
      _honey: "",
    };
    if (isEmail(payload.kontakt.trim())) dataToSend._replyto = payload.kontakt.trim();

    let sent = false;
    let rejected = false;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    try {
      const res = await fetch("https://gforms.org/ajax/" + recipient, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        referrerPolicy: "strict-origin-when-cross-origin",
        body: JSON.stringify(dataToSend),
        signal: controller.signal,
      });
      const data = await res.json().catch(() => ({})) || {};
      // Auch vor der einmaligen Aktivierung speichert GForms die Anfrage
      // und stellt sie nach der Bestätigung zu. Deshalb kein Duplikat senden.
      sent = (res.ok && (data.success === true || data.success === "true")) ||
        (res.ok &&
          (data.activation === true || data.activation === "true"));
      if (!sent && res.status >= 400 && res.status < 500) rejected = true;
    } catch {}
    finally {
      clearTimeout(timer);
    }

    if (!sent) {
      if (rejected) {
        status.textContent = "Ihre Anfrage konnte leider nicht gesendet werden. Bitte versuchen Sie es später erneut oder rufen Sie uns an: 0800 7627323.";
        return;
      }
      // Fallback: normales HTML-Formular, falls der AJAX-Versand nicht möglich ist.
      const fallback = document.createElement("form");
      fallback.method = "POST";
      fallback.action = "https://gforms.org/" + recipient;
      fallback.acceptCharset = "UTF-8";
      fallback.enctype = "application/x-www-form-urlencoded";
      fallback.hidden = true;
      fallback.dataset.gformsFallback = "";
      const fields = {
        ...dataToSend,
        _next: protocol + "//www.klimawerk.net/danke.html",
        _captcha: "false",
      };
      for (const [key, value] of Object.entries(fields)) {
        const input = document.createElement("input");
        input.type = "hidden";
        input.name = key;
        input.value = value == null ? "" : String(value);
        fallback.appendChild(input);
      }
      document.body.appendChild(fallback);
      status.textContent = "Ihre Anfrage wird gesendet …";
      HTMLFormElement.prototype.submit.call(fallback);
      redirecting = true;
      return;
    }

    const inquiry = {
      ...payload,
      id: "KW-" + Math.random().toString(36).slice(2, 7).toUpperCase(),
      createdAt: new Date().toISOString(),
    };
    form.reset();
    $("#system").value = selectionText();
    confirm.innerHTML = `
      <strong>Vielen Dank, ${inquiry.name}. Ihre Anfrage ist bei uns eingegangen.</strong>
      <p>Wir senden Ihnen auf Basis Ihrer Auswahl ein persönliches Angebot – in der Regel innerhalb eines Werktags. Ihre Angaben im Überblick:</p>
      <dl>
        <div><dt>Name</dt><dd>${inquiry.name}</dd></div>
        <div><dt>Kontakt</dt><dd>${inquiry.kontakt}</dd></div>
        <div><dt>PLZ / Ort</dt><dd>${inquiry.ort}</dd></div>
        <div><dt>Objekt</dt><dd>${inquiry.objekt || "nicht angegeben"}</dd></div>
        <div><dt>Ihre Auswahl</dt><dd>${inquiry.system || "noch offen"}</dd></div>
        <div><dt>Nachricht</dt><dd>${inquiry.nachricht || "keine zusätzliche Nachricht"}</dd></div>
        <div><dt>Vorgangsnummer</dt><dd>${inquiry.id}</dd></div>
      </dl>
    `;
    confirm.classList.add("show");
    confirm.scrollIntoView({ behavior: "smooth", block: "center" });
  } catch {
    status.textContent = "Die Verbindung ist fehlgeschlagen. Bitte versuchen Sie es erneut.";
  } finally {
    if (!redirecting) {
      submitBtn.disabled = false;
      submitBtn.textContent = "Unverbindlich anfragen";
    }
  }
}

window.addEventListener("pageshow", (event) => {
  if (!event.persisted) return;
  const btn = $("#submit-anfrage");
  if (btn) {
    btn.disabled = false;
    btn.textContent = "Unverbindlich anfragen";
    const status = $("#form-status");
    if (status && status.textContent === "Ihre Anfrage wird gesendet …") status.textContent = "";
    document.querySelectorAll("form[data-gforms-fallback]").forEach((f) => f.remove());
  }
});

function bindEvents() {
  document.addEventListener("click", (event) => {
    const sys = event.target.closest("[data-system]");
    const brand = event.target.closest("[data-brand]");
    const objekt = event.target.closest("[data-object]");
    const tab = event.target.closest("[data-brand-tab]");
    const filter = event.target.closest("[data-filter]");
    const pick = event.target.closest("[data-pick-brand]");
    const ask = event.target.closest("#ask-package");

    if (sys) {
      state.system = sys.dataset.system;
      renderCalculator();
    }
    if (brand) {
      state.brand = brand.dataset.brand;
      renderCalculator();
    }
    if (objekt) {
      state.object = state.object === objekt.dataset.object ? "" : objekt.dataset.object;
      renderCalculator();
    }
    if (tab) {
      const activeFilter = $("[data-filter][aria-pressed='true']")?.dataset.filter || "alle";
      renderBrands(tab.dataset.brandTab, activeFilter);
    }
    if (filter) {
      $$("[data-filter]").forEach((btn) => btn.setAttribute("aria-pressed", String(btn === filter)));
      const activeBrand = $("[data-brand-tab][aria-selected='true']")?.dataset.brandTab || "samsung";
      renderBrands(activeBrand, filter.dataset.filter);
    }
    if (pick) {
      location.href = "/konfigurator.html?marke=" + encodeURIComponent(pick.dataset.pickBrand);
    }
    if (ask) fillFormFromCalculator();
  });

  $("#anfrage-form")?.addEventListener("submit", submitForm);
  document.addEventListener("input", (event) => {
    if (event.target.id === "cfg-flaeche") { state.flaeche = event.target.value.trim(); renderCalculator(); }
    if (event.target.id === "cfg-details") { state.details = event.target.value.trim(); renderCalculator(); }
  });
}

function setupBlogFilter() {
  const chips = $$("[data-blog-cat]");
  if (!chips.length) return;
  chips.forEach((chip) => chip.addEventListener("click", () => {
    const cat = chip.dataset.blogCat;
    chips.forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
    $$(".post-card").forEach((card) => {
      card.style.display = cat === "Alle" || card.dataset.cat === cat ? "" : "none";
    });
  }));
}

function setupCitySearch() {
  const input = $("#city-search");
  if (!input) return;
  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    let any = false;
    $$("[data-region]").forEach((card) => {
      let vis = 0;
      $$("[data-city]", card).forEach((a) => {
        const m = a.dataset.city.indexOf(q) > -1;
        a.parentNode.style.display = m ? "" : "none";
        if (m) vis++;
      });
      card.style.display = vis ? "" : "none";
      if (vis) any = true;
    });
    const empty = $("#city-empty");
    if (empty) empty.hidden = any;
  });
}

function applyQueryParams() {
  const params = new URLSearchParams(location.search);
  const marke = (params.get("marke") || "").toLowerCase();
  if (marke) {
    const brand = BRANDS.find((b) => b.id === marke || b.name.toLowerCase() === marke);
    if (brand) {
      state.brand = brand.id;
      if ($("#system-choices")) renderCalculator();
      const sys = $("#system");
      if (sys && !$("#system-choices")) sys.value = "Wunsch-Marke: " + brand.name;
    }
  }
  const thema = params.get("thema");
  const msg = $("#nachricht");
  if (thema && msg && !msg.value.trim()) msg.value = "Ich interessiere mich für das Thema: " + thema.slice(0, 120) + ".";
  const ort = params.get("ort");
  const ortField = $("#ort");
  if (ort && ortField) ortField.value = ort.slice(0, 80);
  if ((ort || thema || (marke && !$("#system-choices"))) && $("#anfrage")) {
    setTimeout(() => $("#anfrage")?.scrollIntoView({ block: "start" }), 50);
  }
  const hash = location.hash.replace("#", "");
  if (hash && $("#brand-panel") && BRANDS.some((b) => b.id === hash)) renderBrands(hash);
}

document.addEventListener("DOMContentLoaded", () => {
  renderCalculator();
  renderBrands();
  setupFaq();
  setupNav();
  bindEvents();
  setupBlogFilter();
  setupCitySearch();
  applyQueryParams();
});
