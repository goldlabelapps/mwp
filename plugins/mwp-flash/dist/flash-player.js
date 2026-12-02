var p = Object.defineProperty;
var v = (s, n, t) => n in s ? p(s, n, { enumerable: !0, configurable: !0, writable: !0, value: t }) : s[n] = t;
var r = (s, n, t) => v(s, typeof n != "symbol" ? n + "" : n, t);
const l = /* @__PURE__ */ new Map(), h = {
  /**
   * Register a compiled movie definition into the global runtime.
   */
  register(s) {
    if (!s || !s.manifest || !s.manifest.id) {
      console.warn("[FlashPlayer] Attempted to register invalid movie definition:", s);
      return;
    }
    l.set(s.manifest.id, s);
  },
  /**
   * Retrieve a movie definition by identifier.
   */
  get(s) {
    return l.get(s);
  },
  /**
   * Check whether a movie identifier is registered.
   */
  has(s) {
    return l.has(s);
  },
  /**
   * List all registered movie identifiers.
   */
  list() {
    return Array.from(l.keys());
  },
  /**
   * Clear all registered movies (used in test harnesses).
   */
  clear() {
    l.clear();
  }
}, g = {
  version: "0.7.0",
  registry: h,
  registerMovie(s) {
    h.register(s);
  },
  getMovie(s) {
    return h.get(s);
  }
};
if (typeof window < "u") {
  const s = window;
  s.FlashPlayer = g;
}
const m = `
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
  gap: 12px;
  background-color: rgba(7, 7, 9, 0.85);
  color: #FFFFFF;
  font-family: monospace;
  font-size: 13px;
  z-index: 50;
  transition: opacity 0.25s ease-out;
  pointer-events: none;
}

.flash-loading-overlay.hidden {
  opacity: 0;
  visibility: hidden;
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
class d extends HTMLElement {
  constructor() {
    super();
    r(this, "shadow");
    r(this, "viewportEl");
    r(this, "canvasEl");
    r(this, "overlayEl");
    r(this, "activeInstance", null);
    r(this, "activeDefinition", null);
    r(this, "audioCtx", null);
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
  attributeChangedCallback(t, i, e) {
    i !== e && (t === "src" || t === "movie" ? this.isConnected && this.resolveAndMountMovie() : t === "width" || t === "height" || t === "aspect-ratio" || t === "background" || t === "color" ? this.applyHostStyles() : this.activeInstance && this.activeInstance.setProps(this.collectProps()));
  }
  /**
   * Programmatic API: Load a movie by URL or registered ID.
   */
  async load(t, i) {
    t.includes("/") || t.endsWith(".js") ? this.setAttribute("src", t) : this.setAttribute("movie", t), i && Object.entries(i).forEach(([e, a]) => {
      (typeof a == "string" || typeof a == "number" || typeof a == "boolean") && this.setAttribute(`data-${e}`, String(a));
    }), await this.resolveAndMountMovie();
  }
  /**
   * Programmatic API: Trigger movie playback.
   */
  play() {
    var t;
    (t = this.activeInstance) == null || t.play(), this.dispatchCustomEvent("flash:play");
  }
  /**
   * Programmatic API: Pause movie playback.
   */
  pause() {
    var t;
    (t = this.activeInstance) == null || t.pause(), this.dispatchCustomEvent("flash:pause");
  }
  /**
   * Programmatic API: Stop movie playback and reset to initial state.
   */
  stop() {
    var t;
    (t = this.activeInstance) == null || t.stop(), this.dispatchCustomEvent("flash:stop");
  }
  /**
   * Programmatic API: Dynamically update movie properties.
   */
  setProps(t) {
    var i;
    (i = this.activeInstance) == null || i.setProps(t);
  }
  /**
   * Programmatic API: Clean up the movie instance.
   */
  destroy() {
    this.destroyActiveMovie();
  }
  renderInitialChrome() {
    if (this.shadow.querySelector(".flash-stage-viewport")) return;
    const t = document.createElement("style");
    t.textContent = m, this.viewportEl = document.createElement("div"), this.viewportEl.className = "flash-stage-viewport", this.canvasEl = document.createElement("div"), this.canvasEl.className = "flash-stage-canvas", this.overlayEl = document.createElement("div"), this.overlayEl.className = "flash-loading-overlay hidden", this.overlayEl.innerHTML = "<span>Loading Flash Movie...</span>", this.viewportEl.appendChild(this.canvasEl), this.viewportEl.appendChild(this.overlayEl), this.shadow.appendChild(t), this.shadow.appendChild(this.viewportEl);
  }
  applyHostStyles() {
    const t = this.getAttribute("width"), i = this.getAttribute("height"), e = this.getAttribute("aspect-ratio"), a = this.getAttribute("background") || this.getAttribute("color"), o = this.getAttribute("scale-mode") || "showAll";
    t && (this.style.width = t), i && (this.style.height = i), e && (this.style.aspectRatio = e), a && (this.style.backgroundColor = a), this.setAttribute("scale-mode", o);
  }
  collectProps() {
    const t = {};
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
    }).forEach(([e, a]) => {
      if (this.hasAttribute(e)) {
        const o = this.getAttribute(e);
        o === "" || o === "true" ? t[a] = !0 : o === "false" ? t[a] = !1 : a === "speed" && o !== null ? t[a] = parseFloat(o) || 1 : t[a] = o;
      }
    }), Array.from(this.attributes).forEach((e) => {
      if (e.name.startsWith("data-")) {
        const a = e.name.slice(5).replace(/-([a-z])/g, (o, c) => c.toUpperCase());
        t[a] = e.value;
      }
    }), t;
  }
  async resolveAndMountMovie() {
    const t = this.getAttribute("src"), i = this.getAttribute("movie");
    if (!(!t && !i)) {
      this.destroyActiveMovie(), this.showLoading(!0), this.dispatchCustomEvent("flash:loading", { src: t, movieId: i });
      try {
        let e;
        if (i && h.has(i) ? e = h.get(i) : t && (e = await this.loadMovieAsset(t)), !e)
          throw new Error(`Flash Movie could not be resolved from src="${t}" or movie="${i}".`);
        this.activeDefinition = e, this.mountMovie(e), this.showLoading(!1), this.dispatchCustomEvent("flash:loaded", {
          manifest: e.manifest,
          scaleMode: this.getAttribute("scale-mode") || "showAll"
        });
      } catch (e) {
        this.showLoading(!1), this.renderError(e.message), this.dispatchCustomEvent("flash:error", { error: e });
      }
    }
  }
  async loadMovieAsset(t) {
    const e = await import(new URL(t, document.baseURI).href), a = e.default || e.FlashMovie || e.definition;
    if (!a || typeof a.mount != "function")
      throw new Error(`Movie module at "${t}" does not export a valid FlashMovieDefinition.`);
    return a;
  }
  mountMovie(t) {
    var o, c;
    const i = this.getAttribute("scale-mode") || "showAll", e = {
      ...t.manifest.defaultProps,
      ...this.collectProps()
    };
    !this.getAttribute("background") && !this.getAttribute("color") && (o = t.manifest.stage) != null && o.backgroundColor && (this.style.backgroundColor = t.manifest.stage.backgroundColor), !this.getAttribute("aspect-ratio") && ((c = t.manifest.stage) != null && c.aspectRatio) && (this.style.aspectRatio = t.manifest.stage.aspectRatio);
    const a = {
      container: this.canvasEl,
      shadowRoot: this.shadow,
      manifest: t.manifest,
      props: e,
      audioContext: this.getAudioContext(),
      scaleMode: i,
      onComplete: () => {
        this.dispatchCustomEvent("flash:complete", { id: t.manifest.id });
      },
      dispatchEvent: (u, f) => {
        this.dispatchCustomEvent(u, f);
      }
    };
    this.activeInstance = t.mount(a);
  }
  destroyActiveMovie() {
    if (this.activeInstance) {
      try {
        this.activeInstance.destroy();
      } catch (t) {
        console.error("[FlashPlayer] Error destroying active movie instance:", t);
      }
      this.activeInstance = null;
    }
    this.canvasEl && (this.canvasEl.innerHTML = ""), this.activeDefinition = null;
  }
  showLoading(t) {
    this.overlayEl && (t ? this.overlayEl.classList.remove("hidden") : this.overlayEl.classList.add("hidden"));
  }
  renderError(t) {
    this.canvasEl && (this.canvasEl.innerHTML = `
      <div class="flash-error-banner" role="alert">
        <strong>Flash Player Error</strong><br />
        <span>${t}</span>
      </div>
    `);
  }
  getAudioContext() {
    if (typeof window > "u") return null;
    if (!this.audioCtx) {
      const t = window.AudioContext || window.webkitAudioContext;
      t && (this.audioCtx = new t());
    }
    return this.audioCtx;
  }
  dispatchCustomEvent(t, i) {
    this.dispatchEvent(
      new CustomEvent(t, {
        bubbles: !0,
        composed: !0,
        detail: i
      })
    );
  }
}
typeof window < "u" && !customElements.get("flash-player") && customElements.define("flash-player", d);
typeof window < "u" && !customElements.get("flash-player") && customElements.define("flash-player", d);
export {
  g as FlashPlayerAPI,
  d as FlashPlayerElement,
  h as FlashRegistry,
  g as default
};
