/**
 * Reads Theme Community Feed & Interactions
 */
(function () {
  'use strict';

  function initFeedTabs() {
    var tabs = document.querySelectorAll('[data-reads-tab]');
    var items = document.querySelectorAll('[data-reads-type]');
    if (!tabs.length || !items.length) {
      return;
    }

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var filter = tab.getAttribute('data-reads-tab');
        tabs.forEach(function (t) {
          t.classList.remove('is-active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('is-active');
        tab.setAttribute('aria-selected', 'true');

        items.forEach(function (item) {
          var type = item.getAttribute('data-reads-type');
          if (filter === 'all' || filter === type) {
            item.hidden = false;
          } else {
            item.hidden = true;
          }
        });
      });
    });
  }

  function initLikeButtons() {
    var buttons = document.querySelectorAll('[data-reads-like-btn]');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var liked = btn.getAttribute('aria-pressed') === 'true';
        var countEl = btn.querySelector('[data-reads-like-count]');
        var count = countEl ? parseInt(countEl.textContent, 10) || 0 : 0;
        if (liked) {
          btn.setAttribute('aria-pressed', 'false');
          if (countEl) {
            countEl.textContent = String(Math.max(0, count - 1));
          }
        } else {
          btn.setAttribute('aria-pressed', 'true');
          if (countEl) {
            countEl.textContent = String(count + 1);
          }
        }
      });
    });
  }

  function copyWithFeedback(btn, url) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () {
        var prev = btn.textContent;
        btn.textContent = 'Link Copied';
        window.setTimeout(function () {
          btn.textContent = prev;
        }, 1800);
      }).catch(function () {});
    }
  }

  function initShareButtons() {
    var copyButtons = document.querySelectorAll('[data-reads-copy-btn]');
    copyButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var url = btn.getAttribute('data-share-url') || window.location.href;
        copyWithFeedback(btn, url);
      });
    });

    var buttons = document.querySelectorAll('[data-reads-share-btn]');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var url = btn.getAttribute('data-share-url') || window.location.href;
        var title = btn.getAttribute('data-share-title') || document.title;
        if (navigator.share) {
          navigator.share({ title: title, url: url }).catch(function () {});
          return;
        }
        copyWithFeedback(btn, url);
      });
    });
  }

  function initCoverDialog() {
    var dialog = document.getElementById('reads-cover-dialog');
    if (!dialog) {
      return;
    }

    var clip = dialog.querySelector('.reads-kindle-page-clip');
    var track = dialog.querySelector('.reads-kindle-page-track');
    var screen = dialog.querySelector('.reads-kindle-frame__screen');
    var leftRail = dialog.querySelector('.reads-kindle-frame__side--left');
    var rightRail = dialog.querySelector('.reads-kindle-frame__side--right');
    var homeBtn = dialog.querySelector('.reads-kindle-frame__home-btn');
    var resetBtn = dialog.querySelector('[data-kindle-reset]');
    var closeBtn = dialog.querySelector('[data-kindle-close]');
    var prevBtn = dialog.querySelector('[data-kindle-prev]');
    var nextBtn = dialog.querySelector('[data-kindle-next]');

    var previousOverflow = '';
    var lastFocused = null;
    var openedAt = 0;
    var sections = [];
    var sectionIndex = 0;
    var pageIndex = 0;
    var pageCount = 1;
    var stride = 0;
    var loaded = false;
    var loading = false;
    var showingToc = false;
    var COLUMN_GAP = 32;

    var bookId = dialog.getAttribute('data-book-id') || '';
    var storageKey = bookId ? 'mwp_reads_kindle_progress_' + bookId : '';
    var chapterKey = bookId ? 'mwp_reads_kindle_chapter_' + bookId : '';
    var initialChapterTitle = (dialog.getAttribute('data-chapter-title') || '').trim();
    if (chapterKey && initialChapterTitle) {
      try {
        window.localStorage.setItem(chapterKey, initialChapterTitle);
      } catch (_e) {}
    }

    function loadProgress() {
      if (!storageKey) {
        return null;
      }
      try {
        var raw = window.localStorage.getItem(storageKey);
        if (!raw) {
          return null;
        }
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed.sectionIndex === 'number' && typeof parsed.pageIndex === 'number') {
          return parsed;
        }
      } catch (_e) {}
      return null;
    }

    function saveProgress() {
      if (!storageKey || showingToc || !sections.length) {
        return;
      }
      try {
        window.localStorage.setItem(storageKey, JSON.stringify({
          sectionIndex: sectionIndex,
          pageIndex: pageIndex,
          updatedAt: Date.now()
        }));
      } catch (_e) {}
    }

    function updateFooter() {
      if (homeBtn) {
        homeBtn.setAttribute('aria-pressed', showingToc ? 'true' : 'false');
      }
      if (prevBtn) {
        prevBtn.disabled = !sections.length || (showingToc ? pageIndex <= 0 : (sectionIndex <= 0 && pageIndex <= 0));
      }
      if (nextBtn) {
        nextBtn.disabled = !sections.length || (showingToc ? pageIndex >= pageCount - 1 : (sectionIndex >= sections.length - 1 && pageIndex >= pageCount - 1));
      }
    }

    function layoutPages(keepEnd, targetPage) {
      if (!clip || !track) {
        return;
      }
      var width = clip.clientWidth;
      if (width <= 0) {
        return;
      }
      track.style.columnWidth = width + 'px';
      track.style.columnGap = COLUMN_GAP + 'px';
      stride = width + COLUMN_GAP;
      pageCount = Math.max(1, Math.round((track.scrollWidth + COLUMN_GAP) / stride));
      if (keepEnd) {
        pageIndex = pageCount - 1;
      } else if (typeof targetPage === 'number') {
        pageIndex = Math.max(0, Math.min(targetPage, pageCount - 1));
      } else if (pageIndex >= pageCount) {
        pageIndex = pageCount - 1;
      }
      track.style.transition = 'none';
      track.style.transform = 'translateX(-' + (pageIndex * stride) + 'px)';
      updateFooter();
      saveProgress();
    }

    function renderSection(index, goToEnd, targetPage) {
      if (!track || !sections.length) {
        return;
      }
      showingToc = false;
      sectionIndex = Math.max(0, Math.min(index, sections.length - 1));
      pageIndex = 0;
      track.innerHTML = sections[sectionIndex].html || '';
      window.requestAnimationFrame(function () {
        layoutPages(Boolean(goToEnd), targetPage);
      });
    }

    function renderToc() {
      if (!track || !sections.length) {
        return;
      }
      showingToc = true;
      pageIndex = 0;

      var html = '<h1>Contents</h1><ol class="reads-kindle-toc">';
      for (var i = 0; i < sections.length; i += 1) {
        var title = sections[i].title || ('Section ' + (i + 1));
        var activeClass = i === sectionIndex ? ' is-active' : '';
        var escaped = title
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;');
        html += '<li><button type="button" class="reads-kindle-toc__item' + activeClass + '" data-toc-index="' + i + '">' + escaped + '</button></li>';
      }
      html += '</ol>';
      track.innerHTML = html;

      window.requestAnimationFrame(function () {
        layoutPages(false);
      });
    }

    function nextPage() {
      if (!sections.length) {
        return;
      }
      if (pageIndex < pageCount - 1) {
        pageIndex += 1;
        track.style.transition = 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)';
        track.style.transform = 'translateX(-' + (pageIndex * stride) + 'px)';
        updateFooter();
        saveProgress();
      } else if (!showingToc && sectionIndex < sections.length - 1) {
        renderSection(sectionIndex + 1, false);
      } else if (track) {
        track.style.transition = 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)';
        track.style.transform = 'translateX(-' + (pageIndex * stride) + 'px)';
      }
    }

    function prevPage() {
      if (!sections.length) {
        return;
      }
      if (pageIndex > 0) {
        pageIndex -= 1;
        track.style.transition = 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)';
        track.style.transform = 'translateX(-' + (pageIndex * stride) + 'px)';
        updateFooter();
        saveProgress();
      } else if (!showingToc && sectionIndex > 0) {
        renderSection(sectionIndex - 1, true);
      } else if (track) {
        track.style.transition = 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)';
        track.style.transform = 'translateX(-' + (pageIndex * stride) + 'px)';
      }
    }

    function resolveInitialSection() {
      var targetTitle = (dialog.getAttribute('data-chapter-title') || '').trim().toLowerCase();
      if (!targetTitle && chapterKey) {
        try {
          targetTitle = (window.localStorage.getItem(chapterKey) || '').trim().toLowerCase();
        } catch (_e) {}
      }
      if (!targetTitle) {
        return 0;
      }
      for (var i = 0; i < sections.length; i += 1) {
        if ((sections[i].title || '').trim().toLowerCase() === targetTitle) {
          return i;
        }
      }
      return 0;
    }

    function loadBook() {
      if (loaded || loading) {
        return;
      }
      var restUrl = dialog.getAttribute('data-rest-url');
      if (!restUrl) {
        return;
      }
      loading = true;
      fetch(restUrl)
        .then(function (res) {
          if (!res.ok) {
            throw new Error('HTTP ' + res.status);
          }
          return res.json();
        })
        .then(function (data) {
          sections = Array.isArray(data && data.sections) ? data.sections : [];
          loaded = true;
          loading = false;
          if (!sections.length) {
            if (track) {
              track.innerHTML = '<p class="reads-kindle-status">No readable content available.</p>';
            }
            return;
          }
          var saved = loadProgress();
          if (saved && saved.sectionIndex >= 0 && saved.sectionIndex < sections.length) {
            renderSection(saved.sectionIndex, false, saved.pageIndex);
          } else {
            sectionIndex = resolveInitialSection();
            renderToc();
          }
        })
        .catch(function () {
          loading = false;
          if (!track) {
            return;
          }
          var epubUrl = dialog.getAttribute('data-epub-url');
          if (epubUrl) {
            track.innerHTML = '<p class="reads-kindle-status">Unable to load reader. <a href="' + epubUrl + '" download>Download EPUB</a></p>';
          } else {
            track.innerHTML = '<p class="reads-kindle-status">Unable to load book content.</p>';
          }
        });
    }

    if (dialog.parentNode !== document.body) {
      document.body.appendChild(dialog);
    }
    if (!dialog.hasAttribute('tabindex')) {
      dialog.setAttribute('tabindex', '-1');
    }

    function openDialog() {
      if (dialog.open) {
        return;
      }
      openedAt = Date.now();
      lastFocused = document.activeElement;
      previousOverflow = document.documentElement.style.overflow;
      document.documentElement.style.overflow = 'hidden';
      if (typeof dialog.showModal === 'function') {
        try {
          dialog.showModal();
        } catch (_e) {
          dialog.setAttribute('open', '');
        }
      } else {
        dialog.setAttribute('open', '');
      }
      if (!dialog.open) {
        dialog.setAttribute('open', '');
      }
      try {
        dialog.focus({ preventScroll: true });
      } catch (_e) {}
      loadBook();
      if (loaded) {
        window.requestAnimationFrame(function () {
          layoutPages(false);
        });
      }
    }

    function closeDialog() {
      if (!dialog.open) {
        return;
      }
      if (typeof dialog.close === 'function') {
        dialog.close();
      } else {
        dialog.removeAttribute('open');
      }
      document.documentElement.style.overflow = previousOverflow;
      if (lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      }
    }

    document.addEventListener('keydown', function (e) {
      if (!dialog.open) {
        return;
      }
      if (e.key === 'Escape') {
        e.preventDefault();
        closeDialog();
      } else if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        nextPage();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        prevPage();
      }
    });

    window.addEventListener('resize', function () {
      if (dialog.open && loaded) {
        layoutPages(false);
      }
    });

    dialog.addEventListener('cancel', function (e) {
      e.preventDefault();
      if (Date.now() - openedAt < 300) {
        return;
      }
      closeDialog();
    });

    if (leftRail) {
      leftRail.addEventListener('click', prevPage);
    }
    if (rightRail) {
      rightRail.addEventListener('click', nextPage);
    }
    if (screen) {
      var touchStartX = 0;
      var touchStartY = 0;
      var touchStartTime = 0;
      var touchMoved = false;
      var isHorizontalSwipe = false;
      var lastTouchDx = 0;
      var suppressClickUntil = 0;

      screen.addEventListener('touchstart', function (e) {
        if (!e.touches || e.touches.length !== 1 || !sections.length) {
          return;
        }
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        touchStartTime = Date.now();
        touchMoved = false;
        isHorizontalSwipe = false;
        lastTouchDx = 0;
      }, { passive: true });

      screen.addEventListener('touchmove', function (e) {
        if (!e.touches || e.touches.length !== 1 || !sections.length || !track) {
          return;
        }
        var dx = e.touches[0].clientX - touchStartX;
        var dy = e.touches[0].clientY - touchStartY;
        if (!isHorizontalSwipe) {
          if (Math.abs(dx) < 10 && Math.abs(dy) < 10) {
            return;
          }
          if (Math.abs(dx) <= Math.abs(dy)) {
            return;
          }
          isHorizontalSwipe = true;
        }
        touchMoved = true;
        lastTouchDx = dx;
        var atStart = pageIndex <= 0 && (showingToc || sectionIndex <= 0);
        var atEnd = pageIndex >= pageCount - 1 && (showingToc || sectionIndex >= sections.length - 1);
        var offset = dx;
        if ((atStart && dx > 0) || (atEnd && dx < 0)) {
          offset = dx * 0.25;
        }
        track.style.transition = 'none';
        track.style.transform = 'translateX(' + (-(pageIndex * stride) + offset) + 'px)';
      }, { passive: true });

      screen.addEventListener('touchend', function () {
        if (!isHorizontalSwipe || !track) {
          return;
        }
        suppressClickUntil = Date.now() + 400;
        var elapsed = Date.now() - touchStartTime;
        var isSwipe = Math.abs(lastTouchDx) >= 45 || (Math.abs(lastTouchDx) >= 20 && elapsed < 250);
        if (isSwipe && lastTouchDx < 0) {
          nextPage();
        } else if (isSwipe && lastTouchDx > 0) {
          prevPage();
        } else {
          track.style.transition = 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)';
          track.style.transform = 'translateX(-' + (pageIndex * stride) + 'px)';
        }
        isHorizontalSwipe = false;
        touchMoved = false;
      }, { passive: true });

      screen.addEventListener('touchcancel', function () {
        if (isHorizontalSwipe && track) {
          track.style.transition = 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)';
          track.style.transform = 'translateX(-' + (pageIndex * stride) + 'px)';
        }
        isHorizontalSwipe = false;
        touchMoved = false;
      }, { passive: true });

      screen.addEventListener('click', function (e) {
        if (Date.now() < suppressClickUntil || touchMoved) {
          return;
        }
        if (e.target && e.target.closest && e.target.closest('a, button, input, select, textarea, [data-toc-index]')) {
          return;
        }
        if (window.getSelection && window.getSelection().toString().length > 0) {
          return;
        }
        var rect = screen.getBoundingClientRect();
        if (rect.width <= 0) {
          return;
        }
        var tapX = e.clientX - rect.left;
        if (tapX < rect.width * 0.3) {
          prevPage();
        } else if (tapX > rect.width * 0.7) {
          nextPage();
        }
      });
    }
    if (prevBtn) {
      prevBtn.addEventListener('click', prevPage);
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', nextPage);
    }
    if (closeBtn) {
      closeBtn.addEventListener('click', closeDialog);
    }
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        try {
          if (storageKey) {
            window.localStorage.removeItem(storageKey);
          }
          if (chapterKey) {
            window.localStorage.removeItem(chapterKey);
          }
        } catch (_e) {}
        loaded = false;
        loading = false;
        sections = [];
        sectionIndex = 0;
        pageIndex = 0;
        showingToc = false;
        if (track) {
          track.style.transform = '';
          track.innerHTML = '<p class="reads-kindle-status">Emulating Android Fire OS</p>';
        }
        closeDialog();
      });
    }
    if (homeBtn) {
      homeBtn.addEventListener('click', function () {
        if (!sections.length) {
          return;
        }
        if (showingToc) {
          renderSection(sectionIndex, false);
        } else {
          renderToc();
        }
      });
    }
    if (track) {
      track.addEventListener('click', function (e) {
        var tocBtn = e.target && e.target.closest ? e.target.closest('[data-toc-index]') : null;
        if (tocBtn) {
          var idx = parseInt(tocBtn.getAttribute('data-toc-index'), 10);
          if (!isNaN(idx)) {
            renderSection(idx, false);
          }
          return;
        }
        var link = e.target && e.target.closest ? e.target.closest('a[href]') : null;
        if (!link) {
          return;
        }
        var href = (link.getAttribute('href') || '').split('#')[0];
        for (var i = 0; i < sections.length; i += 1) {
          if (sections[i].href && sections[i].href.endsWith(href)) {
            e.preventDefault();
            renderSection(i, false);
            return;
          }
        }
      });
    }


    function shouldAutoOpenBookMode() {
      try {
        var params = new URLSearchParams(window.location.search);
        if (params.has('book_mode')) {
          return true;
        }
        if (window.navigator && window.navigator.standalone === true) {
          return true;
        }
        if (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) {
          return true;
        }
      } catch (_e) {}
      return false;
    }

    var openBtns = document.querySelectorAll('[data-reads-open-reader]');
    openBtns.forEach(function (btn) {
      btn.addEventListener('click', openDialog);
    });

    if (shouldAutoOpenBookMode()) {
      openDialog();
    }
  }

  function initPwaInstallBanner() {
    var banner = document.getElementById('reads-pwa-banner');
    if (!banner) {
      return;
    }

    var isStandalone = (window.navigator && window.navigator.standalone === true) ||
      (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches);
    if (isStandalone) {
      return;
    }

    var bookId = banner.getAttribute('data-book-id') || '';
    var dismissKey = bookId ? 'mwp_reads_pwa_dismissed_' + bookId : '';
    if (dismissKey) {
      try {
        if (window.localStorage.getItem(dismissKey) === '1') {
          return;
        }
      } catch (_e) {}
    }

    var installBtn = banner.querySelector('[data-pwa-install]');
    var dismissBtn = banner.querySelector('[data-pwa-dismiss]');
    var subtitleEl = banner.querySelector('[data-pwa-subtitle]');
    var deferredPrompt = null;

    var ua = window.navigator.userAgent || '';
    var isIos = /(iPad|iPhone|iPod)/.test(ua) && !window.MSStream;
    var isSafari = /^((?!chrome|android).)*safari/i.test(ua);

    window.addEventListener('beforeinstallprompt', function (e) {
      e.preventDefault();
      deferredPrompt = e;
      banner.hidden = false;
    });

    if (isIos || isSafari) {
      banner.hidden = false;
    }

    if (installBtn) {
      installBtn.addEventListener('click', function () {
        if (deferredPrompt) {
          deferredPrompt.prompt();
          deferredPrompt.userChoice.then(function (choice) {
            if (choice && choice.outcome === 'accepted') {
              banner.hidden = true;
            }
            deferredPrompt = null;
          }).catch(function () {
            deferredPrompt = null;
          });
          return;
        }

        if (subtitleEl) {
          subtitleEl.textContent = isIos
            ? 'Tap Share, then "Add to Home Screen".'
            : 'In Safari, choose File > Add to Dock.';
        }
        installBtn.hidden = true;
      });
    }

    if (dismissBtn) {
      dismissBtn.addEventListener('click', function () {
        banner.hidden = true;
        if (dismissKey) {
          try {
            window.localStorage.setItem(dismissKey, '1');
          } catch (_e) {}
        }
      });
    }

    window.addEventListener('appinstalled', function () {
      banner.hidden = true;
      deferredPrompt = null;
    });
  }

  function initDownloadMenu() {
    var dropdowns = document.querySelectorAll('[data-reads-download]');
    if (!dropdowns.length) {
      return;
    }

    function closeAll() {
      dropdowns.forEach(function (dd) {
        var btn = dd.querySelector('[data-reads-download-toggle]');
        var menu = dd.querySelector('.reads-download-menu');
        if (btn) {
          btn.setAttribute('aria-expanded', 'false');
        }
        if (menu) {
          menu.hidden = true;
        }
      });
    }

    dropdowns.forEach(function (dd) {
      var btn = dd.querySelector('[data-reads-download-toggle]');
      var menu = dd.querySelector('.reads-download-menu');
      if (!btn || !menu) {
        return;
      }

      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var isOpen = !menu.hidden;
        closeAll();
        if (!isOpen) {
          menu.hidden = false;
          btn.setAttribute('aria-expanded', 'true');
        }
      });

      menu.addEventListener('click', function () {
        closeAll();
      });
    });

    document.addEventListener('click', function (e) {
      var inside = e.target && e.target.closest ? e.target.closest('[data-reads-download]') : null;
      if (!inside) {
        closeAll();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeAll();
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initFeedTabs();
    initLikeButtons();
    initShareButtons();
    initCoverDialog();
    initDownloadMenu();
    initPwaInstallBanner();
  });
})();
