/**
 * GOV.UK Super Navigation Header Interactivity API Module
 *
 * Implements fine-grained client-side reactive state for the GOV.UK
 * mega-menu drawer, search drawer toggle, keyboard escape dismissal,
 * and progressive enhancement.
 *
 * @package ModernWordPress\Theme\Govmint
 */

import { store, getContext, getElement } from '@wordpress/interactivity';

// Progressive enhancement marker
if (typeof document !== 'undefined') {
  document.documentElement.classList.add('js-enabled');
}

store('govuk/header', {
  state: {
    get isMenuOpen() {
      const context = getContext();
      return Boolean(context?.isOpen);
    },
    get isSearchOpen() {
      const context = getContext();
      return Boolean(context?.searchOpen);
    }
  },
  actions: {
    toggleMenu() {
      const context = getContext();
      context.isOpen = !context.isOpen;
      if (context.isOpen) {
        context.searchOpen = false;
        setTimeout(() => {
          const firstLink = document.querySelector('#super-navigation-menu a');
          if (firstLink) {
            firstLink.focus();
          }
        }, 50);
      }
    },
    toggleSearch() {
      const context = getContext();
      context.searchOpen = !context.searchOpen;
      if (context.searchOpen) {
        context.isOpen = false;
        setTimeout(() => {
          const input = document.getElementById('govuk-header-search-input');
          if (input) {
            input.focus();
          }
        }, 50);
      }
    },
    closeAll() {
      const context = getContext();
      context.isOpen = false;
      context.searchOpen = false;
    },
    handleKeyDown(event) {
      const context = getContext();
      if (event.key === 'Escape') {
        const wasOpen = context.isOpen || context.searchOpen;
        context.isOpen = false;
        context.searchOpen = false;
        if (wasOpen) {
          const { ref } = getElement();
          if (ref) {
            const button = ref.querySelector('.govuk-header__menu-toggle') || ref.querySelector('.govuk-header__search-toggle');
            if (button) {
              button.focus();
            }
          }
        }
      }
    }
  },
  callbacks: {
    init() {
      const { ref } = getElement();
      if (ref) {
        const buttons = ref.querySelectorAll('.govuk-header__toggle-button');
        buttons.forEach((btn) => {
          btn.removeAttribute('hidden');
        });
      }
    }
  }
});
