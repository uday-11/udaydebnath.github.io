// ===== Publication data =====
const publications = [
  {
    type: "journal",
    title: "A comprehensive review of heart rate measurement using remote photoplethysmography and deep learning",
    authors: "Debnath, U., Kim, S.",
    venue: "BioMed Eng OnLine 24, 73 (2025)",
    doi: "10.1186/s12938-025-01405-5",
  },
  {
    type: "journal",
    title: "Advanced signal-processing framework for remote photoplethysmography-based heart rate measurement: Integrating adaptive Kalman filtering with discrete wavelet transformation",
    authors: "Debnath U, Kim S",
    venue: "PLoS One 21(1): e0340097 (2026)",
    doi: "10.1371/journal.pone.0340097",
  },
  {
    type: "journal",
    title: "DeepRespNet: a hybrid attention-recurrent framework for non-contact respiratory rate estimation",
    authors: "Srestha SD, Debnath U, Kim S",
    venue: "Front. Physiol. 17:1792689 (2026)",
    doi: "10.3389/fphys.2026.1792689",
  },
  {
    type: "journal",
    title: "Feasibility of heart rate monitoring in hemodialysis patients using visible imaging: a pilot study",
    authors: "Debnath U, Srestha SD, Kim S",
    venue: "Front. Physiol. 17:1909505 (2026)",
    doi: "10.3389/fphys.2026.1909505",
  },
  {
    type: "journal",
    title: "Long-wave infrared imaging for respiratory rate measurement in a patient with amyotrophic lateral sclerosis: A case report",
    authors: "Kim J, Kim S, Sreshta SD, Debnath U, Choo YJ, Chang MC",
    venue: "Journal of International Medical Research 54(3) (2026)",
    doi: "10.1177/03000605261429206",
  },
  {
    type: "journal",
    title: "Benefit of long-wave infrared camera in the measurement of respiratory rate: A pilot study",
    authors: "Kim J, Kim S, Srestha SD, Debnath U, Chang MC",
    venue: "Journal of International Medical Research 53(12) (2025)",
    doi: "10.1177/03000605251404229",
  },
  {
    type: "conference",
    title: "Adaptive Multi-ROI Spectral Analysis and Signal Quality Weighting for Respiratory Rate Estimation using rPPG Method",
    authors: "S. D. Srestha, U. Debnath, S. Kim",
    venue: "25th International Conference on Control, Automation and Systems (ICCAS), Incheon, Korea, 2025, pp. 1021–1024",
    doi: "10.23919/ICCAS66577.2025.11301348",
  },
  {
    type: "conference",
    title: "Adaptive Multi-ROI Motion-Aware rPPG Framework for Heart Rate Monitoring of Hemodialysis Patients",
    authors: "Debnath U, Srestha SD, Kim S",
    venue: "48th Annual International Conference of the IEEE Engineering in Medicine and Biology Society (EMBC), July 2026",
    doi: "",
  },
  {
    type: "conference",
    title: "Motion Robust Facial Region Segmentation for Non Contact Respiration Estimation of Dialysis Patients",
    authors: "Srestha SD, Debnath U, Kim S",
    venue: "48th Annual International Conference of the IEEE Engineering in Medicine and Biology Society (EMBC), July 2026",
    doi: "",
  },
  {
    type: "conference",
    title: "Occlusion-Aware Real-Time Human Pose Estimation Using YOLOv11",
    authors: "Debnath U, Srestha SD, Kim S",
    venue: "Institute of Control, Robotics and Systems (ICROS) Conference Proceedings, Jul 2026, pp. 966–967",
    doi: "",
  },
];

// ===== Render publications =====
const pubList = document.getElementById("pubList");
const pubCount = document.getElementById("pubCount");

function citationText(pub) {
  const doiPart = pub.doi ? ` doi:${pub.doi}` : "";
  return `${pub.authors}. ${pub.title}. ${pub.venue}.${doiPart}`;
}

function renderPublications() {
  pubList.innerHTML = "";
  publications.forEach((pub, i) => {
    const li = document.createElement("li");
    li.className = "pub-item";
    li.dataset.type = pub.type;
    li.dataset.search = `${pub.title} ${pub.authors} ${pub.venue}`.toLowerCase();

    const tagLabel = pub.type === "journal" ? "Journal" : "Conference";
    const doiLink = pub.doi
      ? `<a class="pub-doi" href="https://doi.org/${pub.doi}" target="_blank" rel="noopener">doi:${pub.doi}</a>`
      : "";

    li.innerHTML = `
      <span class="pub-num">${String(i + 1).padStart(2, "0")}</span>
      <div class="pub-body">
        <div class="pub-title-row">
          <span class="pub-title">${pub.title}</span>
          <span class="pub-tag">${tagLabel}</span>
        </div>
        <p class="pub-authors">${pub.authors}</p>
        <p class="pub-venue">${pub.venue}</p>
        <div class="pub-meta-row">
          ${doiLink}
          <button class="copy-btn" type="button">
            <svg class="icon icon-sm" aria-hidden="true"><use href="#icon-copy"/></svg>
            <span class="copy-btn-label">Copy citation</span>
          </button>
        </div>
      </div>
    `;

    li.querySelector(".copy-btn").addEventListener("click", (e) => {
      const btn = e.currentTarget;
      const label = btn.querySelector(".copy-btn-label");
      navigator.clipboard.writeText(citationText(pub)).then(() => {
        const original = label.textContent;
        label.textContent = "Copied";
        btn.classList.add("is-copied");
        setTimeout(() => {
          label.textContent = original;
          btn.classList.remove("is-copied");
        }, 1800);
      });
    });

    pubList.appendChild(li);
  });
  applyFilters();
}

// ===== Filter + search =====
let activeFilter = "all";

function applyFilters() {
  const query = document.getElementById("pubSearch").value.trim().toLowerCase();
  let visibleCount = 0;

  document.querySelectorAll(".pub-item").forEach((item) => {
    const matchesFilter = activeFilter === "all" || item.dataset.type === activeFilter;
    const matchesSearch = !query || item.dataset.search.includes(query);
    const show = matchesFilter && matchesSearch;
    item.classList.toggle("is-hidden", !show);
    if (show) visibleCount++;
  });

  pubCount.textContent = `Showing ${visibleCount} of ${publications.length} publications`;
}

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    activeFilter = btn.dataset.filter;
    applyFilters();
  });
});

document.getElementById("pubSearch").addEventListener("input", applyFilters);

renderPublications();

// ===== Scrollspy nav =====
const navLinks = document.querySelectorAll(".site-nav a");
const sections = ["about", "research", "projects", "publications", "cv", "contact"].map((id) => document.getElementById(id));

const spyObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach((link) => {
          link.classList.toggle("is-active", link.dataset.nav === id);
        });
      }
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);

sections.forEach((section) => section && spyObserver.observe(section));

// ===== Mobile nav toggle =====
const navToggle = document.getElementById("navToggle");
const siteNav = document.getElementById("siteNav");

navToggle.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

siteNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    siteNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

// ===== Footer year =====
document.getElementById("year").textContent = new Date().getFullYear();
