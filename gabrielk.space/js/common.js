// This file is for shared navigation, modal, scroll progress, and footer helpers across all 5 pages

const PROJECT_PAGES = [
  ["index.html", "Home"],
  ["biodata.html", "About Me"],
  ["contact_us.html", "Contact Us"],
  ["posts.html", "Posts"],
  ["freepage.html", "Free Content"]
];

const SECTION_LINKS_ID = [
  ["#sekilas", "Sekilas Astra"],
  ["#triple-p", "Triple-P Roadmap"],
  ["#program", "Program & Kegiatan"],
  ["#berita", "Berita"],
  ["#saham", "Harga Saham"],
  ["#laporan", "Laporan"],
  ["#kontak", "Kontak"]
];

const SECTION_LINKS_EN = [
  ["#sekilas", "Astra at a Glance"],
  ["#triple-p", "Triple-P Roadmap"],
  ["#program", "Programs & Activities"],
  ["#berita", "News & Articles"],
  ["#saham", "Stock Price"],
  ["#laporan", "Reports"],
  ["#kontak", "Contact"]
];

const SOSMED_ICONS = [
  ["IG", "https://instagram.com/SATU_indonesia/", "Instagram Astra"],
  ["TT", "https://tiktok.com/@satu_indonesia", "TikTok Astra"],
  ["X", "https://twitter.com/satu_indonesia", "X Astra"],
  ["FB", "https://facebook.com/semangatastraterpadu/", "Facebook Astra"],
  ["IN", "https://linkedin.com/company/pt.-astra-international", "LinkedIn Astra"],
  ["YT", "https://youtube.com/@SATUIndonesiaAwards", "YouTube Astra"]
];

// Normalize current filename so active state works with or without .html extension
function getCurrentPage() {
  const file = window.location.pathname.split("/").pop();
  if (!file) return "index.html";
  return file.endsWith(".html") ? file : `${file}.html`;
}

// Toggle fullscreen navigation menu or promotional modal
function toggleModal(id, show) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.toggle("hidden", !show);
  el.classList.toggle("flex", show);
  if (show) {
    requestAnimationFrame(() => el.classList.remove("opacity-0"));
  } else {
    el.classList.add("opacity-0");
  }
  document.body.classList.toggle("overflow-hidden", show);
}

(function initCommonLayout() {
  const currentPage = getCurrentPage();
  const isHome = currentPage === "index.html";

  // Populate tablet & desktop top pill navigation
  const desktopNav = document.getElementById("desktop-nav");
  if (desktopNav) {
    desktopNav.innerHTML = PROJECT_PAGES.map(([href, label]) => {
      const active = currentPage === href;
      return `<a href="${href}" ${active ? 'aria-current="page"' : ""} class="whitespace-nowrap rounded-full px-2.5 py-1.5 transition duration-200 ease-out lg:px-4 lg:py-2 ${
        active
          ? "bg-[#1d6de6] text-white shadow-sm"
          : "text-slate-700 hover:bg-blue-50 hover:text-[#1d6de6]"
      }">${label}</a>`;
    }).join("");
  }

  // Populate fullscreen drawer project page links
  const pageNavDrawer = document.getElementById("drawer-pages");
  if (pageNavDrawer) {
    const activeBadgeText = isHome ? "Aktif" : "Active";
    pageNavDrawer.innerHTML = PROJECT_PAGES.map(([href, label]) => {
      const active = currentPage === href;
      return `<li><a href="${href}" onclick="toggleModal('menu',false)" ${active ? 'aria-current="page"' : ""} class="inline-flex items-center gap-3 py-1.5 transition duration-200 ease-out hover:translate-x-2 ${
        active ? "text-[#f6c343]" : "text-white hover:text-white/75"
      }">${label}${active ? `<span class="rounded-full bg-white/15 px-3 py-0.5 text-xs font-semibold tracking-wide text-white uppercase">${activeBadgeText}</span>` : ""}</a></li>`;
    }).join("");
  }

  // Populate fullscreen drawer homepage section jump links
  const sectionNav = document.getElementById("nav-links");
  if (sectionNav) {
    const sectionList = isHome ? SECTION_LINKS_ID : SECTION_LINKS_EN;
    sectionNav.innerHTML = sectionList.map(([hash, label]) => {
      const href = isHome ? hash : `index.html${hash}`;
      return `<li><a href="${href}" onclick="toggleModal('menu',false)" class="block py-1.5 text-white/85 transition duration-200 ease-out hover:translate-x-2 hover:text-white">${label}</a></li>`;
    }).join("");
  }

  // Highlight active page link in footer navigation
  document.querySelectorAll("footer nav a").forEach((link) => {
    if (link.getAttribute("href") === currentPage) {
      link.setAttribute("aria-current", "page");
      link.classList.add("font-bold", "text-[#f6c343]", "underline", "underline-offset-4");
    }
  });

  // Render footer social media icon links
  const sosmedBox = document.getElementById("sosmed-links");
  if (sosmedBox) {
    sosmedBox.innerHTML = SOSMED_ICONS.map(([label, url, title]) =>
      `<a href="${url}" target="_blank" rel="noopener noreferrer" aria-label="${title}" class="grid size-11 place-items-center rounded-full bg-white text-xs font-bold text-[#176fe0] transition duration-200 ease-out hover:scale-110 active:scale-95">${label}</a>`
    ).join("");
  }

  // Close open modals on Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      toggleModal("menu", false);
      toggleModal("popup", false);
    }
  });

  // Update scroll progress bar and back-to-top button visibility
  window.addEventListener("scroll", () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? window.scrollY / docHeight : 0;
    const progress = document.getElementById("progress");
    if (progress) {
      progress.style.transform = `scaleX(${Math.min(1, Math.max(0, pct))})`;
    }
    const topBtn = document.getElementById("to-top");
    if (topBtn) {
      const hidden = window.scrollY < 400;
      topBtn.classList.toggle("opacity-0", hidden);
      topBtn.classList.toggle("pointer-events-none", hidden);
      topBtn.classList.toggle("translate-y-3", hidden);
    }
  }, { passive: true });
})();
