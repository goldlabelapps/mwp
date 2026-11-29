/**
 * Modern WordPress WebMCP Agent Client Script.
 *
 * Implements client-side WebMCP Imperative API tool registration (Chrome 149+)
 * for Google Lighthouse Agentic Browsing compliance.
 *
 * @package ModernWordPress\AgenticBrowsing
 */

(function () {
  'use strict';

  // Verify configuration object presence.
  if (typeof window.mwpAgenticBrowsingConfig === 'undefined') {
    return;
  }

  const config = window.mwpAgenticBrowsingConfig;
  const tools = config.tools || [];
  const restUrl = config.restUrl || '/wp-json/';
  const restNonce = config.restNonce || '';

  /**
   * Resolve the active modelContext interface across browser variants.
   *
   * @returns {Object|null} The modelContext interface or null if unsupported.
   */
  function getModelContext() {
    if (typeof document !== 'undefined' && document.modelContext && typeof document.modelContext.registerTool === 'function') {
      return document.modelContext;
    }
    if (typeof navigator !== 'undefined' && navigator.modelContext && typeof navigator.modelContext.registerTool === 'function') {
      return navigator.modelContext;
    }
    return null;
  }

  /**
   * Tool execution handler for search_content.
   *
   * @param {Object} params Tool input parameters.
   * @returns {Promise<Object>} Search results.
   */
  async function executeSearchTool(params) {
    const query = params && params.query ? encodeURIComponent(params.query) : '';
    const limit = params && params.limit ? parseInt(params.limit, 10) : 5;

    try {
      const response = await fetch(`${restUrl}mwp-agentic/v1/execute`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-WP-Nonce': restNonce,
        },
        body: JSON.stringify({
          name: 'search_content',
          params: { query: decodeURIComponent(query), limit: limit },
        }),
      });

      if (!response.ok) {
        return { error: `Search request failed with status ${response.status}` };
      }

      return await response.json();
    } catch (err) {
      return { error: 'Network error during search execution', details: String(err) };
    }
  }

  /**
   * Tool execution handler for get_site_context.
   *
   * @returns {Promise<Object>} Site context summary.
   */
  async function executeContextTool() {
    try {
      const response = await fetch(`${restUrl}mwp-agentic/v1/context`, {
        headers: {
          'X-WP-Nonce': restNonce,
        },
      });

      if (!response.ok) {
        return { error: `Context request failed with status ${response.status}` };
      }

      return await response.json();
    } catch (err) {
      return { error: 'Network error retrieving site context', details: String(err) };
    }
  }

  /**
   * Tool execution handler for navigate_to.
   *
   * @param {Object} params Input parameters.
   * @returns {Promise<Object>} Navigation outcome.
   */
  async function executeNavigateTool(params) {
    const targetPath = params && params.path ? String(params.path).trim() : '';

    if (!targetPath) {
      return { error: 'No destination path provided.' };
    }

    // Anchor navigation within current page.
    if (targetPath.startsWith('#')) {
      const targetElement = document.querySelector(targetPath);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        targetElement.focus();
        return { success: true, mode: 'anchor', target: targetPath };
      }
      return { error: `Anchor target ${targetPath} not found in DOM.` };
    }

    // Relative or same-origin URL navigation.
    try {
      const destinationUrl = new URL(targetPath, window.location.origin);
      if (destinationUrl.origin !== window.location.origin) {
        return { error: 'Cross-origin navigation rejected by security policy.' };
      }

      window.location.assign(destinationUrl.href);
      return { success: true, mode: 'redirect', target: destinationUrl.href };
    } catch (err) {
      return { error: 'Invalid URL provided for navigation.', details: String(err) };
    }
  }

  /**
   * Tool execution handler for get_documentation.
   *
   * @param {Object} params Input parameters with document slug.
   * @returns {Promise<Object>} Documentation payload with markdown content.
   */
  async function executeGetDocumentationTool(params) {
    const slug = params && params.slug ? encodeURIComponent(params.slug) : '';
    if (!slug) {
      return { error: 'Missing required document slug parameter.' };
    }

    try {
      const response = await fetch(`${restUrl}mwp-agentic/v1/execute`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-WP-Nonce': restNonce,
        },
        body: JSON.stringify({
          name: 'get_documentation',
          params: { slug: decodeURIComponent(slug) },
        }),
      });

      if (!response.ok) {
        return { error: `Documentation request failed with status ${response.status}` };
      }

      return await response.json();
    } catch (err) {
      return { error: 'Network error retrieving documentation', details: String(err) };
    }
  }

  /**
   * Register tools with the browser's modelContext.
   */
  async function initializeWebMcpTools() {
    const modelContext = getModelContext();

    if (!modelContext) {
      // Browser does not yet support the WebMCP Imperative API.
      // Graceful fallback for non-Chrome 149+ browsers.
      return;
    }

    for (const toolDef of tools) {
      if (!toolDef.name || !toolDef.inputSchema) {
        continue;
      }

      let executeHandler = null;
      if (toolDef.name === 'search_content') {
        executeHandler = executeSearchTool;
      } else if (toolDef.name === 'get_site_context') {
        executeHandler = executeContextTool;
      } else if (toolDef.name === 'navigate_to') {
        executeHandler = executeNavigateTool;
      } else if (toolDef.name === 'get_documentation') {
        executeHandler = executeGetDocumentationTool;
      }

      try {
        await modelContext.registerTool({
          name: toolDef.name,
          description: toolDef.description || '',
          inputSchema: toolDef.inputSchema,
          execute: executeHandler,
        });
      } catch (e) {
        // Log registration failure quietly for developer diagnostics.
        if (typeof console !== 'undefined' && console.warn) {
          console.warn(`[MWP WebMCP] Tool registration failed for "${toolDef.name}":`, e);
        }
      }
    }
  }

  // Register tools once DOM content is ready.
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeWebMcpTools);
  } else {
    initializeWebMcpTools();
  }
})();
