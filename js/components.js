/**
 * KiKollektive Modular UI Components
 * --------------------------------------------------------------------------
 * Lightweight native Web Components that read from window.SITE_CONFIG.
 * Works both on Netlify and when opening HTML files directly from disk.
 */

(function () {
  const config = window.SITE_CONFIG || {
    brand: { name: "KiKollektive", tagline: "", location: "" },
    navigation: [],
    featured: [],
    gallery: [],
    socials: []
  };

  const ICONS = {
    instagram: `
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
      </svg>`,
    facebook: `
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
      </svg>`,
    arrow: `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <line x1="5" y1="12" x2="19" y2="12"></line>
        <polyline points="12 5 19 12 12 19"></polyline>
      </svg>`,
    external: `
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
        <polyline points="15 3 21 3 21 9"></polyline>
        <line x1="10" y1="14" x2="21" y2="3"></line>
      </svg>`,
    expand: `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <polyline points="15 3 21 3 21 9"></polyline>
        <polyline points="9 21 3 21 3 15"></polyline>
        <line x1="21" y1="3" x2="14" y2="10"></line>
        <line x1="3" y1="21" x2="10" y2="14"></line>
      </svg>`,
    chevronLeft: `
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <polyline points="15 18 9 12 15 6"></polyline>
      </svg>`,
    chevronRight: `
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <polyline points="9 18 15 12 9 6"></polyline>
      </svg>`,
    close: `
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
      </svg>`,
    play: `
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <polygon points="6 4 20 12 6 20 6 4"></polygon>
      </svg>`,
    menu: `
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <line x1="3" y1="7" x2="21" y2="7"></line>
        <line x1="3" y1="12" x2="21" y2="12"></line>
        <line x1="3" y1="17" x2="21" y2="17"></line>
      </svg>`
  };

  function getLocalIsoDate() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  /* ------------------------------------------------------------------------
     <site-header current="home">
     ------------------------------------------------------------------------ */
  class SiteHeader extends HTMLElement {
    connectedCallback() {
      const currentPage = this.getAttribute("current") || "";
      const navItems = config.navigation
        .map((item) => {
          const isCurrent = item.id === currentPage ? ' aria-current="page"' : "";
          return `<li><a class="site-nav__link" href="${item.href}"${isCurrent}>${item.label}</a></li>`;
        })
        .join("");

      const brandLockup = config.brand.wordmark
        ? `${config.brand.logoMark ? `<img class="site-brand__mark" src="${config.brand.logoMark}" alt="" aria-hidden="true">` : ""}
           <img class="site-brand__wordmark" src="${config.brand.wordmark}" alt="${config.brand.name}">`
        : `${config.brand.name}<span class="site-brand__dot" aria-hidden="true"></span>`;

      this.innerHTML = `
        <header class="site-header">
          <div class="container site-header__inner">
            <a class="site-brand" href="index.html" aria-label="${config.brand.name} home">
              ${brandLockup}
            </a>

            <button class="nav-toggle" type="button" aria-label="Toggle navigation menu" aria-expanded="false">
              ${ICONS.menu}
            </button>

            <nav class="site-nav" aria-label="Primary">
              <ul class="site-nav__list">
                ${navItems}
              </ul>
            </nav>
          </div>
        </header>
      `;

      const toggleBtn = this.querySelector(".nav-toggle");
      const nav = this.querySelector(".site-nav");
      if (toggleBtn && nav) {
        toggleBtn.addEventListener("click", () => {
          const isOpen = nav.classList.toggle("is-open");
          toggleBtn.setAttribute("aria-expanded", String(isOpen));
        });

        nav.querySelectorAll("a").forEach((link) => {
          link.addEventListener("click", () => {
            nav.classList.remove("is-open");
            toggleBtn.setAttribute("aria-expanded", "false");
          });
        });
      }
    }
  }

  /* ------------------------------------------------------------------------
     <featured-spotlight>
     Renders all active releases/events from window.SITE_CONFIG.featured.
     ------------------------------------------------------------------------ */
  class FeaturedSpotlight extends HTMLElement {
    connectedCallback() {
      const activeItems = (config.featured || []).filter((item) => item.active !== false);
      if (activeItems.length === 0) {
        const parentSection = this.closest("section");
        if (parentSection) parentSection.hidden = true;
        this.hidden = true;
        return;
      }

      const today = getLocalIsoDate();

      this._videos = [];

      const cards = activeItems
        .map((item) => {
          const isUpcoming = Boolean(item.date && today < item.date);
          const statusText = item.dateLabel
            ? isUpcoming
              ? `Releasing ${item.dateLabel}`
              : `Out Now · ${item.dateLabel}`
            : item.type;

          const ctaLabel = isUpcoming
            ? item.ctaLabelPre || "Learn More"
            : item.ctaLabelLive || item.ctaLabelPre || "Listen Now";

          const hasUrl = Boolean(item.ctaUrl);
          const ctaMarkup = hasUrl
            ? `<a class="btn btn--primary" href="${item.ctaUrl}" target="_blank" rel="noopener noreferrer">
                 ${ctaLabel}
                 ${ICONS.external}
               </a>`
            : "";

          const video = item.video;
          const hasVideo = Boolean(video && (video.src || video.embedUrl));
          let videoBtnMarkup = "";

          if (hasVideo) {
            const videoIdx = this._videos.length;
            const labelText = video.label || video.eyebrow || "Sneak Peek";
            this._videos.push({ ...video, itemTitle: item.title, labelText });
            videoBtnMarkup = `<button type="button" class="btn btn--ghost spotlight-video-trigger" data-video-index="${videoIdx}">
                 ${ICONS.play}
                 ${labelText}
               </button>`;
          }

          const artworkMarkup = item.image
            ? hasUrl
              ? `<a class="spotlight-card__media" href="${item.ctaUrl}" target="_blank" rel="noopener noreferrer" aria-label="${ctaLabel}">
                   <img src="${item.image}" alt="${item.imageAlt || item.title}" loading="eager">
                 </a>`
              : `<div class="spotlight-card__media">
                   <img src="${item.image}" alt="${item.imageAlt || item.title}" loading="eager">
                 </div>`
            : "";

          return `
            <article class="spotlight-card${item.image ? "" : " spotlight-card--no-media"}">
              ${artworkMarkup}
              <div class="spotlight-card__body">
                <div class="spotlight-card__meta">
                  <span class="eyebrow">${item.type || "Featured"}</span>
                  <span class="spotlight-badge${isUpcoming ? " spotlight-badge--upcoming" : ""}">${statusText}</span>
                </div>
                <h2 class="spotlight-card__title">${item.title}</h2>
                <p class="spotlight-card__desc">${item.description || ""}</p>
                <div class="spotlight-card__actions">
                  ${ctaMarkup}
                  ${videoBtnMarkup}
                </div>
              </div>
            </article>
          `;
        })
        .join("");

      const modalMarkup = this._videos.length
        ? `<div class="video-modal" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Video preview">
             <button type="button" class="lightbox__close video-modal__close" aria-label="Close video preview">${ICONS.close}</button>
             <div class="video-modal__content">
               <div class="video-modal__header">
                 <span class="video-modal__label"></span>
               </div>
               <div class="video-modal__frame"></div>
             </div>
           </div>`
        : "";

      this.innerHTML = `<div class="spotlight-stack">${cards}</div>${modalMarkup}`;

      if (this._videos.length) {
        this._bindVideoModal();
      }
    }

    disconnectedCallback() {
      if (this._videoKeyHandler) {
        document.removeEventListener("keydown", this._videoKeyHandler);
      }
      if (this._closeTimer) {
        clearTimeout(this._closeTimer);
      }
    }

    _bindVideoModal() {
      const modal = this.querySelector(".video-modal");
      const closeBtn = this.querySelector(".video-modal__close");
      if (!modal) return;

      this.querySelectorAll(".spotlight-video-trigger").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = parseInt(btn.getAttribute("data-video-index"), 10);
          this._openVideoModal(idx);
        });
      });

      if (closeBtn) closeBtn.addEventListener("click", () => this._closeVideoModal());
      modal.addEventListener("click", (e) => {
        if (e.target === modal) this._closeVideoModal();
      });

      this._videoKeyHandler = (e) => {
        if (e.key === "Escape" && modal.classList.contains("is-open")) {
          this._closeVideoModal();
        }
      };
      document.addEventListener("keydown", this._videoKeyHandler);
    }

    _openVideoModal(index) {
      const video = this._videos[index];
      const modal = this.querySelector(".video-modal");
      const frame = this.querySelector(".video-modal__frame");
      const labelEl = this.querySelector(".video-modal__label");
      if (!video || !modal || !frame) return;

      if (this._closeTimer) {
        clearTimeout(this._closeTimer);
        this._closeTimer = null;
      }

      const isVertical = video.aspect === "9:16";
      frame.className = `video-modal__frame ${isVertical ? "video-modal__frame--vertical" : "video-modal__frame--landscape"}`;

      if (labelEl) {
        const heading = video.title || video.itemTitle;
        labelEl.textContent = heading
          ? `${heading} · ${video.labelText}`
          : video.labelText;
      }

      frame.innerHTML = video.embedUrl
        ? `<iframe
             src="${video.embedUrl}"
             title="${video.title || video.labelText}"
             allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
             allowfullscreen
           ></iframe>`
        : `<video
             controls
             autoplay
             playsinline${video.poster ? `
             poster="${video.poster}"` : ""}
             aria-label="${video.title || video.labelText}"
           >
             <source src="${video.src}" type="video/mp4">
             Your browser does not support HTML5 video.
           </video>`;

      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      requestAnimationFrame(() => {
        modal.classList.add("is-open");
      });
    }

    _closeVideoModal() {
      const modal = this.querySelector(".video-modal");
      const frame = this.querySelector(".video-modal__frame");
      if (!modal || !modal.classList.contains("is-open")) return;

      const activeVideo = frame && frame.querySelector("video");
      if (activeVideo) activeVideo.pause();

      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");

      this._closeTimer = setTimeout(() => {
        if (!modal.classList.contains("is-open")) {
          if (frame) frame.innerHTML = "";
          document.body.style.overflow = "";
        }
        this._closeTimer = null;
      }, 450);
    }
  }

  /* ------------------------------------------------------------------------
     <media-gallery limit="optional-number">
     Data-driven photo gallery with automatic category filters & lightbox.
     Works seamlessly inline on index.html or on a dedicated gallery.html page.
     ------------------------------------------------------------------------ */
  class MediaGallery extends HTMLElement {
    connectedCallback() {
      const allItems = config.gallery || [];
      if (allItems.length === 0) {
        const parentSection = this.closest("section");
        if (parentSection) parentSection.hidden = true;
        this.hidden = true;
        return;
      }

      if (this.getAttribute("variant") === "teaser") {
        this._renderTeaser(allItems);
        return;
      }

      const limitAttr = parseInt(this.getAttribute("limit"), 10);
      this._allItems = Number.isFinite(limitAttr) && limitAttr > 0
        ? allItems.slice(0, limitAttr)
        : allItems;

      this._activeCategory = "All";
      this._visibleItems = [...this._allItems];
      this._lightboxIndex = -1;

      this._categories = Array.from(
        new Set(this._allItems.map((i) => i.category).filter(Boolean))
      );

      this.render();
      this._bindKeyHandler();
    }

    _renderTeaser(allItems) {
      const heroPhoto = allItems.find((item) => item.featured) || allItems[0];
      const countLabel = `${allItems.length} ${allItems.length === 1 ? "Photo" : "Photos"}`;

      this.innerHTML = `
        <article class="gallery-teaser">
          <div class="gallery-teaser__body">
            <div class="spotlight-card__meta">
              <span class="eyebrow">Gallery</span>
              <span class="spotlight-badge">${countLabel}</span>
            </div>
            <h2 class="section-heading gallery-teaser__title">Snapshots &amp; Sessions</h2>
            <p class="gallery-teaser__desc">
              Band portraits, studio sessions, and candid moments behind the music. Explore the full gallery to view every shot in detail.
            </p>
            <div class="gallery-teaser__actions">
              <a href="gallery.html" class="btn btn--ghost">
                Explore Full Gallery
                ${ICONS.arrow}
              </a>
            </div>
          </div>

          <a class="gallery-teaser__media" href="gallery.html" aria-label="Open full photo gallery (${countLabel})">
            <img src="${heroPhoto.src}" alt="${heroPhoto.alt || "KiKollektive studio session"}" loading="lazy">
            <span class="gallery-teaser__pill">View all ${allItems.length} photos ${ICONS.arrow}</span>
          </a>
        </article>
      `;
    }

    disconnectedCallback() {
      if (this._keyHandler) {
        document.removeEventListener("keydown", this._keyHandler);
      }
    }

    _getFilteredItems() {
      if (this._activeCategory === "All") return this._allItems;
      return this._allItems.filter((item) => item.category === this._activeCategory);
    }

    render() {
      this._visibleItems = this._getFilteredItems();

      const hideFilters = this.hasAttribute("hide-filters");
      // Only show filter tabs once there are 2+ distinct categories (unless hidden for teasers)
      const filtersMarkup = !hideFilters && this._categories.length > 1
        ? `<div class="gallery-filters" role="tablist" aria-label="Filter gallery by category">
            ${["All", ...this._categories]
              .map(
                (cat) => `
              <button
                type="button"
                class="gallery-filter-btn${cat === this._activeCategory ? " is-active" : ""}"
                data-category="${cat}"
                role="tab"
                aria-selected="${cat === this._activeCategory}"
              >${cat}</button>`
              )
              .join("")}
          </div>`
        : "";

      const gridMarkup = this._visibleItems
        .map(
          (item, idx) => `
          <button
            type="button"
            class="gallery-item"
            data-index="${idx}"
            aria-label="View photo: ${item.caption || item.alt || `Photo ${idx + 1}`}"
          >
            <img src="${item.src}" alt="${item.alt || item.caption || "KiKollektive photo"}" loading="lazy">
            <span class="gallery-item__overlay" aria-hidden="true">
              <span class="gallery-item__icon">${ICONS.expand}</span>
            </span>
          </button>`
        )
        .join("");

      this.innerHTML = `
        ${filtersMarkup}
        <div class="gallery-grid">${gridMarkup}</div>

        <div class="lightbox" hidden role="dialog" aria-modal="true" aria-label="Photo viewer">
          <button type="button" class="lightbox__close" aria-label="Close photo viewer">${ICONS.close}</button>
          <button type="button" class="lightbox__nav lightbox__nav--prev" aria-label="Previous photo">${ICONS.chevronLeft}</button>
          <figure class="lightbox__figure">
            <img class="lightbox__img" src="" alt="">
            <figcaption class="lightbox__caption">
              <span class="lightbox__caption-text"></span>
              <span class="lightbox__counter"></span>
            </figcaption>
          </figure>
          <button type="button" class="lightbox__nav lightbox__nav--next" aria-label="Next photo">${ICONS.chevronRight}</button>
        </div>
      `;

      // Bind filter buttons
      this.querySelectorAll(".gallery-filter-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          this._activeCategory = btn.getAttribute("data-category") || "All";
          this.render();
        });
      });

      // Bind thumbnails -> open lightbox
      this.querySelectorAll(".gallery-item").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = parseInt(btn.getAttribute("data-index"), 10);
          this._openLightbox(idx);
        });
      });

      // Bind lightbox controls
      const lightbox = this.querySelector(".lightbox");
      const closeBtn = this.querySelector(".lightbox__close");
      const prevBtn = this.querySelector(".lightbox__nav--prev");
      const nextBtn = this.querySelector(".lightbox__nav--next");

      if (closeBtn) closeBtn.addEventListener("click", () => this._closeLightbox());
      if (prevBtn) prevBtn.addEventListener("click", () => this._stepLightbox(-1));
      if (nextBtn) nextBtn.addEventListener("click", () => this._stepLightbox(1));

      if (lightbox) {
        lightbox.addEventListener("click", (e) => {
          if (e.target === lightbox) this._closeLightbox();
        });
      }
    }

    _openLightbox(index) {
      if (index < 0 || index >= this._visibleItems.length) return;
      this._lightboxIndex = index;
      const lightbox = this.querySelector(".lightbox");
      if (!lightbox) return;

      this._updateLightboxView();
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
    }

    _closeLightbox() {
      const lightbox = this.querySelector(".lightbox");
      if (!lightbox || lightbox.hidden) return;
      lightbox.hidden = true;
      this._lightboxIndex = -1;
      document.body.style.overflow = "";
    }

    _stepLightbox(delta) {
      if (this._lightboxIndex < 0 || this._visibleItems.length === 0) return;
      const total = this._visibleItems.length;
      this._lightboxIndex = (this._lightboxIndex + delta + total) % total;
      this._updateLightboxView();
    }

    _updateLightboxView() {
      const item = this._visibleItems[this._lightboxIndex];
      if (!item) return;

      const img = this.querySelector(".lightbox__img");
      const caption = this.querySelector(".lightbox__caption-text");
      const counter = this.querySelector(".lightbox__counter");

      if (img) {
        img.src = item.src;
        img.alt = item.alt || item.caption || "KiKollektive photo";
      }
      if (caption) caption.textContent = item.caption || "";
      if (counter) counter.textContent = `${this._lightboxIndex + 1} / ${this._visibleItems.length}`;
    }

    _bindKeyHandler() {
      if (this._keyHandler) return;
      this._keyHandler = (e) => {
        if (this._lightboxIndex < 0) return;
        if (e.key === "Escape") this._closeLightbox();
        if (e.key === "ArrowLeft") this._stepLightbox(-1);
        if (e.key === "ArrowRight") this._stepLightbox(1);
      };
      document.addEventListener("keydown", this._keyHandler);
    }
  }

  /* ------------------------------------------------------------------------
     <social-links variant="cards" | "icons">
     ------------------------------------------------------------------------ */
  class SocialLinks extends HTMLElement {
    connectedCallback() {
      const variant = this.getAttribute("variant") || "cards";

      if (variant === "icons") {
        const items = config.socials
          .map((s) => {
            const href = s.url || "#connect";
            const externalAttrs = s.url ? ' target="_blank" rel="noopener noreferrer"' : "";
            return `
            <a class="social-icon-btn" href="${href}"${externalAttrs} aria-label="${config.brand.name} on ${s.name}">
              ${ICONS[s.id] || ""}
            </a>`;
          })
          .join("");
        this.innerHTML = `<div class="social-icons">${items}</div>`;
        return;
      }

      const cards = config.socials
        .map((s) => {
          const href = s.url || "#connect";
          const externalAttrs = s.url ? ' target="_blank" rel="noopener noreferrer"' : "";
          return `
          <a class="social-card" href="${href}"${externalAttrs}>
            <div class="social-card__left">
              <span class="social-card__icon">${ICONS[s.id] || ""}</span>
              <div>
                <div class="social-card__title">${s.name}</div>
                <div class="social-card__handle">${s.handle} &middot; ${s.description}</div>
              </div>
            </div>
            <span class="social-card__arrow">${ICONS.arrow}</span>
          </a>`;
        })
        .join("");

      this.innerHTML = `<div class="social-grid">${cards}</div>`;
    }
  }

  /* ------------------------------------------------------------------------
     <site-footer>
     ------------------------------------------------------------------------ */
  class SiteFooter extends HTMLElement {
    connectedCallback() {
      const year = new Date().getFullYear();
      const brandLockup = config.brand.wordmark
        ? `${config.brand.logoMark ? `<img class="site-brand__mark" src="${config.brand.logoMark}" alt="" aria-hidden="true">` : ""}
           <img class="site-brand__wordmark" src="${config.brand.wordmark}" alt="${config.brand.name}">`
        : `${config.brand.name}<span class="site-brand__dot" aria-hidden="true"></span>`;
      this.innerHTML = `
        <footer class="site-footer">
          <div class="container">
            <div class="site-footer__inner">
              <div class="site-footer__brand">
                <a class="site-brand" href="index.html" aria-label="${config.brand.name} home">
                  ${brandLockup}
                </a>
                <p>${config.brand.tagline}</p>
              </div>
              <social-links variant="icons"></social-links>
            </div>
            <div class="site-footer__bottom">
              <span>&copy; ${year} ${config.brand.name}. All rights reserved.</span>
              <span>${config.brand.location}</span>
            </div>
          </div>
        </footer>
      `;
    }
  }

  customElements.define("site-header", SiteHeader);
  customElements.define("featured-spotlight", FeaturedSpotlight);
  customElements.define("media-gallery", MediaGallery);
  customElements.define("social-links", SocialLinks);
  customElements.define("site-footer", SiteFooter);

  /* ------------------------------------------------------------------------
     Progressive AJAX Enhancement for Netlify Mailing List Form
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector('form[name="mailing-list"]');
    if (!form) return;

    const statusEl = form.querySelector(".form-status");
    const submitBtn = form.querySelector('button[type="submit"]');

    const showStatus = (message, type) => {
      if (!statusEl) return;
      statusEl.textContent = message;
      statusEl.className = `form-status is-visible form-status--${type}`;
    };

    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      // Local file:// preview mode (Netlify Forms only runs once deployed)
      if (window.location.protocol === "file:") {
        showStatus(
          "Local preview: form validation passed! Once deployed to Netlify, submissions will appear in your Netlify Forms dashboard.",
          "success"
        );
        form.reset();
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Joining...";
      }

      try {
        const formData = new FormData(form);
        const body = new URLSearchParams(formData).toString();

        const response = await fetch("/", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body
        });

        if (response.ok) {
          showStatus(
            "You're on the list! We'll keep you posted on upcoming shows and new releases.",
            "success"
          );
          form.reset();
        } else {
          throw new Error("Form submission failed");
        }
      } catch (_err) {
        showStatus(
          "Something went wrong while signing up. Please try again in a moment.",
          "error"
        );
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = "Join the List";
        }
      }
    });
  });
})();
