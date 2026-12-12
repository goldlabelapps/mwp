var g = Object.defineProperty;
var w = (a, n, e) => n in a ? g(a, n, { enumerable: !0, configurable: !0, writable: !0, value: e }) : a[n] = e;
var l = (a, n, e) => w(a, typeof n != "symbol" ? n + "" : n, e);
const c = /* @__PURE__ */ new Map(), f = {
  /**
   * Register a compiled movie definition into the global runtime.
   */
  register(a) {
    if (!a || !a.manifest || !a.manifest.id) {
      console.warn("[FlashPlayer] Attempted to register invalid movie definition:", a);
      return;
    }
    c.set(a.manifest.id, a);
  },
  /**
   * Retrieve a movie definition by identifier.
   */
  get(a) {
    return c.get(a);
  },
  /**
   * Check whether a movie identifier is registered.
   */
  has(a) {
    return c.has(a);
  },
  /**
   * List all registered movie identifiers.
   */
  list() {
    return Array.from(c.keys());
  },
  /**
   * Clear all registered movies (used in test harnesses).
   */
  clear() {
    c.clear();
  }
}, y = {
  version: "0.7.0",
  registry: f,
  registerMovie(a) {
    f.register(a);
  },
  getMovie(a) {
    return f.get(a);
  }
};
if (typeof window < "u") {
  const a = window;
  a.FlashPlayer = y;
}
const E = `
:host {
  display: block;
  position: relative;
  overflow: hidden;
  user-select: none;
  -webkit-user-select: none;
  touch-action: manipulation;
  background-color: transparent;
  width: 100%;
  height: 100%;
  min-height: 120px;
}

*, *::before, *::after {
  box-sizing: border-box;
}

.flash-stage-viewport {
  width: 100%;
  height: 100%;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  overscroll-behavior: none;
}

.flash-stage-canvas {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Scale mode: showAll (letterboxed / contain) */
:host([scale-mode="showAll"]) .flash-stage-canvas {
  max-width: 100%;
  max-height: 100%;
}

/* Scale mode: exactFit (stretch 100%) */
:host([scale-mode="exactFit"]) .flash-stage-canvas {
  width: 100% !important;
  height: 100% !important;
}

/* Scale mode: noScale (fixed natural center) */
:host([scale-mode="noScale"]) .flash-stage-canvas {
  width: auto;
  height: auto;
}

.flash-loading-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background-color: #111318;
  color: #f4f4f5;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 12px;
  z-index: 50;
  transition: opacity 0.25s ease-out;
  pointer-events: none;
  padding: 16px;
  text-align: center;
}

.flash-loading-overlay.hidden {
  opacity: 0;
  visibility: hidden;
}

.flash-preloader-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-width: 220px;
  max-width: 90%;
}

.flash-preloader-meta {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  flex-wrap: wrap;
  letter-spacing: 0.02em;
}

.flash-preloader-filename {
  font-weight: 600;
  color: #ffffff;
}

.flash-preloader-size {
  color: #a1a1aa;
}

.flash-preloader-track {
  width: 220px;
  max-width: 100%;
  height: 6px;
  background: rgba(255, 255, 255, 0.14);
  border-radius: 999px;
  overflow: hidden;
}

.flash-preloader-fill {
  height: 100%;
  width: 0%;
  background: #f4f4f5;
  border-radius: 999px;
  transition: width 0.12s linear;
}

.flash-preloader-fill.indeterminate {
  width: 40%;
  animation: flash-preloader-slide 1.1s ease-in-out infinite;
}

.flash-preloader-status {
  font-size: 11px;
  color: #a1a1aa;
}

@keyframes flash-preloader-slide {
  0% { transform: translateX(-110%); }
  100% { transform: translateX(260%); }
}

.flash-error-banner {
  padding: 16px 20px;
  background: #18181B;
  border: 1px solid #EF4444;
  border-radius: 6px;
  color: #F87171;
  font-family: monospace;
  font-size: 12px;
  max-width: 90%;
  text-align: center;
}
`;
class m extends HTMLElement {
  constructor() {
    super();
    l(this, "shadow");
    l(this, "viewportEl");
    l(this, "canvasEl");
    l(this, "overlayEl");
    l(this, "preloaderFilenameEl");
    l(this, "preloaderSizeEl");
    l(this, "preloaderFillEl");
    l(this, "preloaderStatusEl");
    l(this, "activeInstance", null);
    l(this, "activeDefinition", null);
    l(this, "audioCtx", null);
    this.shadow = this.attachShadow({ mode: "open" });
  }
  static get observedAttributes() {
    return [
      "src",
      "movie",
      "width",
      "height",
      "aspect-ratio",
      "scale-mode",
      "background",
      "color",
      "autoplay",
      "loop",
      "speed",
      "sound-enabled",
      "headline",
      "tagline",
      "cta-label",
      "href",
      "target"
    ];
  }
  get definition() {
    return this.activeDefinition;
  }
  connectedCallback() {
    this.renderInitialChrome(), this.applyHostStyles(), this.resolveAndMountMovie();
  }
  disconnectedCallback() {
    this.destroyActiveMovie();
  }
  attributeChangedCallback(e, s, t) {
    s !== t && (e === "src" || e === "movie" ? this.isConnected && this.resolveAndMountMovie() : e === "width" || e === "height" || e === "aspect-ratio" || e === "background" || e === "color" ? this.applyHostStyles() : this.activeInstance && this.activeInstance.setProps(this.collectProps()));
  }
  /**
   * Programmatic API: Load a movie by URL or registered ID.
   */
  async load(e, s) {
    e.includes("/") || e.endsWith(".js") ? this.setAttribute("src", e) : this.setAttribute("movie", e), s && Object.entries(s).forEach(([t, i]) => {
      (typeof i == "string" || typeof i == "number" || typeof i == "boolean") && this.setAttribute(`data-${t}`, String(i));
    }), await this.resolveAndMountMovie();
  }
  /**
   * Programmatic API: Trigger movie playback.
   */
  play() {
    var e;
    (e = this.activeInstance) == null || e.play(), this.dispatchCustomEvent("flash:play");
  }
  /**
   * Programmatic API: Pause movie playback.
   */
  pause() {
    var e;
    (e = this.activeInstance) == null || e.pause(), this.dispatchCustomEvent("flash:pause");
  }
  /**
   * Programmatic API: Stop movie playback and reset to initial state.
   */
  stop() {
    var e;
    (e = this.activeInstance) == null || e.stop(), this.dispatchCustomEvent("flash:stop");
  }
  /**
   * Programmatic API: Dynamically update movie properties.
   */
  setProps(e) {
    var s;
    (s = this.activeInstance) == null || s.setProps(e);
  }
  /**
   * Programmatic API: Clean up the movie instance.
   */
  destroy() {
    this.destroyActiveMovie();
  }
  renderInitialChrome() {
    if (this.shadow.querySelector(".flash-stage-viewport")) return;
    const e = document.createElement("style");
    e.textContent = E, this.viewportEl = document.createElement("div"), this.viewportEl.className = "flash-stage-viewport", this.canvasEl = document.createElement("div"), this.canvasEl.className = "flash-stage-canvas", this.overlayEl = document.createElement("div"), this.overlayEl.className = "flash-loading-overlay hidden", this.overlayEl.innerHTML = `
      <div class="flash-preloader-card" role="status" aria-live="polite">
        <div class="flash-preloader-meta">
          <span class="flash-preloader-filename">Loading…</span>
          <span class="flash-preloader-size"></span>
        </div>
        <div class="flash-preloader-track">
          <div class="flash-preloader-fill indeterminate"></div>
        </div>
        <span class="flash-preloader-status">Loading…</span>
      </div>
    `, this.preloaderFilenameEl = this.overlayEl.querySelector(".flash-preloader-filename"), this.preloaderSizeEl = this.overlayEl.querySelector(".flash-preloader-size"), this.preloaderFillEl = this.overlayEl.querySelector(".flash-preloader-fill"), this.preloaderStatusEl = this.overlayEl.querySelector(".flash-preloader-status"), this.viewportEl.appendChild(this.canvasEl), this.viewportEl.appendChild(this.overlayEl), this.shadow.appendChild(e), this.shadow.appendChild(this.viewportEl);
  }
  applyHostStyles() {
    const e = this.getAttribute("width"), s = this.getAttribute("height"), t = this.getAttribute("aspect-ratio"), i = this.getAttribute("background") || this.getAttribute("color"), o = this.getAttribute("scale-mode") || "showAll";
    e && (this.style.width = e), s && (this.style.height = s), t && (this.style.aspectRatio = t), i && (this.style.backgroundColor = i), this.setAttribute("scale-mode", o);
  }
  collectProps() {
    const e = {};
    return Object.entries({
      headline: "headline",
      tagline: "tagline",
      "cta-label": "ctaLabel",
      href: "href",
      target: "target",
      speed: "speed",
      autoplay: "autoPlay",
      loop: "loop",
      "sound-enabled": "soundEnabled",
      "show-domain-badge": "showDomainBadge"
    }).forEach(([t, i]) => {
      if (this.hasAttribute(t)) {
        const o = this.getAttribute(t);
        o === "" || o === "true" ? e[i] = !0 : o === "false" ? e[i] = !1 : i === "speed" && o !== null ? e[i] = parseFloat(o) || 1 : e[i] = o;
      }
    }), Array.from(this.attributes).forEach((t) => {
      if (t.name.startsWith("data-")) {
        const i = t.name.slice(5).replace(/-([a-z])/g, (o, r) => r.toUpperCase());
        e[i] = t.value;
      }
    }), e;
  }
  async resolveAndMountMovie() {
    const e = this.getAttribute("src"), s = this.getAttribute("movie");
    if (!(!e && !s)) {
      this.destroyActiveMovie(), this.showLoading(!0), this.dispatchCustomEvent("flash:loading", { src: e, movieId: s });
      try {
        let t;
        if (s && f.has(s) ? t = f.get(s) : e && (t = await this.loadMovieAsset(e)), !t)
          throw new Error(`Flash Movie could not be resolved from src="${e}" or movie="${s}".`);
        this.activeDefinition = t, this.mountMovie(t), this.showLoading(!1), this.dispatchCustomEvent("flash:loaded", {
          manifest: t.manifest,
          scaleMode: this.getAttribute("scale-mode") || "showAll"
        });
      } catch (t) {
        this.showLoading(!1), this.renderError(t.message), this.dispatchCustomEvent("flash:error", { error: t });
      }
    }
  }
  extractFilename(e) {
    try {
      return new URL(e, document.baseURI).pathname.split("/").filter(Boolean).pop() || e;
    } catch {
      return e.split("/").filter(Boolean).pop() || e;
    }
  }
  formatBytes(e) {
    return !Number.isFinite(e) || e <= 0 ? "0 B" : e < 1024 ? `${e} B` : e < 1024 * 1024 ? `${(e / 1024).toFixed(1)} KB` : `${(e / (1024 * 1024)).toFixed(2)} MB`;
  }
  updatePreloader(e, s, t) {
    if (this.overlayEl)
      if (this.preloaderFilenameEl.textContent = e, this.preloaderSizeEl.textContent = t > 0 ? `(${this.formatBytes(t)})` : s > 0 ? `(${this.formatBytes(s)})` : "", t > 0) {
        const i = Math.min(100, Math.round(s / t * 100));
        this.preloaderFillEl.classList.remove("indeterminate"), this.preloaderFillEl.style.width = `${i}%`, this.preloaderStatusEl.textContent = `Loading ${this.formatBytes(s)} of ${this.formatBytes(t)}`;
      } else
        this.preloaderFillEl.classList.add("indeterminate"), this.preloaderFillEl.style.width = "", this.preloaderStatusEl.textContent = s > 0 ? `Loading ${this.formatBytes(s)}…` : "Loading…";
  }
  async loadMovieAsset(e) {
    const s = new URL(e, document.baseURI).href, t = this.extractFilename(e);
    this.updatePreloader(t, 0, 0);
    try {
      const r = await fetch(s);
      if (!r.ok)
        throw new Error(`Failed to fetch "${e}" (HTTP ${r.status}).`);
      const d = Number(r.headers.get("content-length")) || 0;
      let h = 0;
      if (this.updatePreloader(t, 0, d), r.body) {
        const p = r.body.getReader();
        for (; ; ) {
          const { done: v, value: u } = await p.read();
          if (v) break;
          u && (h += u.byteLength, this.updatePreloader(t, h, d), this.dispatchCustomEvent("flash:progress", {
            filename: t,
            loadedBytes: h,
            totalBytes: d
          }));
        }
      } else
        h = (await r.arrayBuffer()).byteLength, this.updatePreloader(t, h, d || h);
    } catch (r) {
      if (r instanceof Error && r.message.startsWith('Failed to fetch "'))
        throw r;
    }
    const i = await import(
      /* @vite-ignore */
      s
    ), o = i.default || i.FlashMovie || i.definition;
    if (!o || typeof o.mount != "function")
      throw new Error(`Movie module at "${e}" does not export a valid FlashMovieDefinition.`);
    return o;
  }
  mountMovie(e) {
    var o, r;
    const s = this.getAttribute("scale-mode") || "showAll", t = {
      ...e.manifest.defaultProps,
      ...this.collectProps()
    };
    !this.getAttribute("background") && !this.getAttribute("color") && (o = e.manifest.stage) != null && o.backgroundColor && (this.style.backgroundColor = e.manifest.stage.backgroundColor), !this.getAttribute("aspect-ratio") && ((r = e.manifest.stage) != null && r.aspectRatio) && (this.style.aspectRatio = e.manifest.stage.aspectRatio);
    const i = {
      container: this.canvasEl,
      shadowRoot: this.shadow,
      manifest: e.manifest,
      props: t,
      audioContext: this.getAudioContext(),
      scaleMode: s,
      onComplete: () => {
        this.dispatchCustomEvent("flash:complete", { id: e.manifest.id });
      },
      dispatchEvent: (d, h) => {
        this.dispatchCustomEvent(d, h);
      }
    };
    this.activeInstance = e.mount(i);
  }
  destroyActiveMovie() {
    if (this.activeInstance) {
      try {
        this.activeInstance.destroy();
      } catch (e) {
        console.error("[FlashPlayer] Error destroying active movie instance:", e);
      }
      this.activeInstance = null;
    }
    this.canvasEl && (this.canvasEl.innerHTML = ""), this.activeDefinition = null;
  }
  showLoading(e) {
    this.overlayEl && (e ? this.overlayEl.classList.remove("hidden") : this.overlayEl.classList.add("hidden"));
  }
  renderError(e) {
    this.canvasEl && (this.canvasEl.innerHTML = `
      <div class="flash-error-banner" role="alert">
        <strong>Flash Player Error</strong><br />
        <span>${e}</span>
      </div>
    `);
  }
  getAudioContext() {
    if (typeof window > "u") return null;
    if (!this.audioCtx) {
      const e = window.AudioContext || window.webkitAudioContext;
      e && (this.audioCtx = new e());
    }
    return this.audioCtx;
  }
  dispatchCustomEvent(e, s) {
    this.dispatchEvent(
      new CustomEvent(e, {
        bubbles: !0,
        composed: !0,
        detail: s
      })
    );
  }
}
typeof window < "u" && !customElements.get("flash-player") && customElements.define("flash-player", m);
typeof window < "u" && !customElements.get("flash-player") && customElements.define("flash-player", m);
export {
  y as FlashPlayerAPI,
  m as FlashPlayerElement,
  f as FlashRegistry,
  y as default
};
