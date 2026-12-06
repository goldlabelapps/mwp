/**
 * Reads Theme Interactive Shelf & Community Feed
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'mwp_reads_shelves_v1';

  function loadShelves() {
    try {
      return JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '{}');
    } catch (e) {
      return {};
    }
  }

  function saveShelves(data) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      // Ignore storage errors in restricted contexts.
    }
  }

  function initShelfButtons() {
    var shelves = loadShelves();
    var buttons = document.querySelectorAll('[data-reads-shelf-btn]');

    buttons.forEach(function (btn) {
      var bookId = btn.getAttribute('data-book-id');
      if (bookId && shelves[bookId]) {
        btn.classList.add('is-shelved');
        btn.textContent = shelves[bookId];
        btn.setAttribute('aria-pressed', 'true');
      }

      btn.addEventListener('click', function () {
        if (!bookId) {
          return;
        }
        var current = shelves[bookId] || '';
        var next = '';
        if (!current) {
          next = 'Want to Read';
        } else if (current === 'Want to Read') {
          next = 'Currently Reading';
        } else if (current === 'Currently Reading') {
          next = 'Read';
        } else {
          next = '';
        }

        if (next) {
          shelves[bookId] = next;
          btn.classList.add('is-shelved');
          btn.textContent = next;
          btn.setAttribute('aria-pressed', 'true');
        } else {
          delete shelves[bookId];
          btn.classList.remove('is-shelved');
          btn.textContent = 'Want to Read';
          btn.setAttribute('aria-pressed', 'false');
        }
        saveShelves(shelves);
      });
    });
  }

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

  document.addEventListener('DOMContentLoaded', function () {
    initShelfButtons();
    initFeedTabs();
    initLikeButtons();
    initShareButtons();
  });
})();
