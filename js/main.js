"use strict";

const menuToggle = document.querySelector(".menu-toggle");
const primaryNavigation = document.querySelector("#primary-navigation");

function closeMenu() {
  if (!menuToggle || !primaryNavigation) return;
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Menü öffnen");
  primaryNavigation.classList.remove("is-open");
  document.body.classList.remove("menu-open");
}

if (menuToggle && primaryNavigation) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Menü öffnen" : "Menü schließen");
    primaryNavigation.classList.toggle("is-open", !isOpen);
    document.body.classList.toggle("menu-open", !isOpen);
  });

  primaryNavigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeMenu();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
      menuToggle.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 760) closeMenu();
  });
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    history.replaceState(null, "", link.getAttribute("href"));
  });
});

// TODO: Leistungsumfänge und Beispielpreise vor Veröffentlichung vom Betrieb bestätigen lassen.
const serviceDetails = {
  maintenance: {
    title: "Inspektion & Wartung",
    items: [{
      name: "Ölwechsel",
      description: "Öl, Ölfilter, Dichtungsringe (ggf. Ablassschraube), Altölentsorgung",
      price: "150 €"
    }]
  },
  brakes: {
    title: "Bremsen & Fahrwerk",
    items: [{
      name: "Bremsbeläge vorn erneuern",
      description: "Bremsbeläge an einer Achse erneuern und Bremsanlage prüfen. Teile je nach Fahrzeug.",
      price: "ab 180 €"
    }]
  },
  diagnostics: {
    title: "Diagnose & Elektronik",
    items: [{
      name: "Fehlerspeicher auslesen",
      description: "Elektronische Fehlercodes auslesen und erste Einschätzung des Befunds.",
      price: "ab 39 €"
    }]
  },
  "hu-au": {
    title: "HU / AU Service",
    items: [{
      name: "HU / AU",
      description: "Der Service ist in Vorbereitung und derzeit noch nicht buchbar.",
      price: "Bald verfügbar"
    }]
  },
  tires: {
    title: "Reifenservice",
    items: [{
      name: "Räderwechsel (4 Räder)",
      description: "Saisonaler Wechsel von vier Kompletträdern. Fahrzeug und Umfang können den Preis beeinflussen.",
      price: "ab 35 €"
    }]
  },
  climate: {
    title: "Klimaservice",
    items: [{
      name: "Klimaanlagen-Service",
      description: "Funktionskontrolle und Service. Kältemittel und Umfang sind fahrzeugabhängig.",
      price: "ab 79 €"
    }]
  },
  accident: {
    title: "Unfallschäden",
    items: [{
      name: "Schadensaufnahme",
      description: "Erste Sichtprüfung und Beratung. Reparaturumfang wird nach Begutachtung festgelegt.",
      price: "Auf Anfrage"
    }]
  },
  glass: {
    title: "Scheibenreparatur",
    items: [{
      name: "Steinschlagreparatur",
      description: "Reparatur eines Steinschlags, sofern der Schaden technisch reparabel ist.",
      price: "ab 99 €"
    }]
  }
};

const serviceDetailPanel = document.querySelector("#service-detail-panel");
const serviceDetailTitle = document.querySelector("#service-detail-title");
const serviceDetailRows = document.querySelector("#service-detail-rows");
const serviceDetailClose = document.querySelector(".service-detail-close");
const serviceTriggers = document.querySelectorAll(".service-trigger");
let activeServiceTrigger = null;

if (serviceDetailPanel && serviceDetailTitle && serviceDetailRows) {
  const closeServiceDetails = (restoreFocus = false) => {
    serviceDetailPanel.hidden = true;
    serviceTriggers.forEach((trigger) => trigger.setAttribute("aria-expanded", "false"));
    if (restoreFocus && activeServiceTrigger) activeServiceTrigger.focus();
    activeServiceTrigger = null;
  };

  serviceTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const details = serviceDetails[trigger.dataset.service];
      if (!details) return;

      if (activeServiceTrigger === trigger) {
        closeServiceDetails();
        return;
      }

      serviceDetailTitle.textContent = details.title;
      serviceDetailRows.replaceChildren();
      details.items.forEach((item) => {
        const row = document.createElement("tr");
        [item.name, item.description, item.price].forEach((value) => {
          const cell = document.createElement("td");
          cell.textContent = value;
          row.append(cell);
        });
        serviceDetailRows.append(row);
      });

      serviceTriggers.forEach((item) => item.setAttribute("aria-expanded", String(item === trigger)));
      serviceDetailPanel.hidden = false;
      activeServiceTrigger = trigger;
    });
  });

  if (serviceDetailClose) {
    serviceDetailClose.addEventListener("click", () => closeServiceDetails(true));
  }
}

const teamTrigger = document.querySelector(".team-trigger");
const teamDetailPanel = document.querySelector("#team-detail-panel");
const teamDetailClose = document.querySelector(".team-detail-close");

if (teamTrigger && teamDetailPanel) {
  const closeTeamDetails = (restoreFocus = false) => {
    teamDetailPanel.hidden = true;
    teamTrigger.setAttribute("aria-expanded", "false");
    if (restoreFocus) teamTrigger.focus();
  };

  teamTrigger.addEventListener("click", () => {
    const isOpen = teamTrigger.getAttribute("aria-expanded") === "true";
    teamTrigger.setAttribute("aria-expanded", String(!isOpen));
    teamDetailPanel.hidden = isOpen;
  });

  if (teamDetailClose) {
    teamDetailClose.addEventListener("click", () => closeTeamDetails(true));
  }
}

const inquiryForm = document.querySelector("#inquiry-form");
if (inquiryForm) {
  const inquiryStatus = document.querySelector("#inquiry-status");
  inquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!inquiryForm.reportValidity()) return;

    const formData = new FormData(inquiryForm);
    if (inquiryForm.querySelector("#inquiry-website").value) {
      inquiryStatus.textContent = "Die Anfrage konnte nicht vorbereitet werden. Bitte laden Sie die Seite neu und versuchen Sie es erneut.";
      return;
    }

    const topic = String(formData.get("Thema"));
    const message = String(formData.get("Nachricht"));
    const phone = String(formData.get("Telefonnummer") || "").trim() || "Nicht angegeben";
    const vehicle = String(formData.get("Fahrzeugmarke / Modell"));
    const year = String(formData.get("Baujahr"));
    const subject = encodeURIComponent(topic);
    const body = encodeURIComponent(
      `Thema: ${topic}\nTelefonnummer: ${phone}\nFahrzeugmarke / Modell: ${vehicle}\nBaujahr: ${year}\n\nNachricht:\n${message}`
    );
    inquiryStatus.textContent = "Ihr E-Mail-Programm wird geöffnet. Bitte senden Sie die vorbereitete Nachricht dort ab.";
    window.location.href = `mailto:info@fh-kfz-meisterwerkstatt.de?subject=${subject}&body=${body}`;
  });
}

const currentYear = document.querySelector("#current-year");
if (currentYear) currentYear.textContent = String(new Date().getFullYear());
