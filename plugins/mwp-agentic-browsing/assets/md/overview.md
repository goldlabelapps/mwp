# Modern WordPress: Overview & Manifesto

> Agentic Engineering for WordPress.  
> [modern-wordpress.pro](https://modern-wordpress.pro)

---

## The Reality Check

A decade ago, many of us walked away from WordPress and PHP. We left behind procedural spaghetti, global variables, unchecked SQL strings, and bloated theme frameworks to build with modern JavaScript, TypeScript, React, and Node.

Times have changed. Both PHP and WordPress have grown up.

Today, PHP 8.2+ delivers strict typing, first-class enums, attributes, fibers, and JIT compilation. WordPress has transformed its architecture with Full Site Editing (FSE), block themes governed by declarative `theme.json` specifications, the native Interactivity API, and structured REST APIs.

### The Numbers

It is often claimed that WordPress powers half the internet. Here are the verified statistics:

- **43.5% of all websites** across the entire internet run on WordPress (W3Techs verified metrics).
- **62.7% market share** of all content management systems.
- More than **4 out of every 10 websites** you visit are backed by WordPress core.

Whether you love it or hate it, WordPress remains the dominant publishing platform on Earth. When an enterprise, client, or organisation needs a content platform, ignoring four-tenths of the web is not an option.

---

## Who This Is For

### 1. The Returning JavaScript Developer (Our Favourite Audience)
You moved to React, Next.js, TypeScript, and modern backend architectures years ago. Now, whether due to client mandates, enterprise headless CMS requirements, or pragmatic business needs, you find yourself needing to work with WordPress again.

You don't want to write PHP 5.6 procedural loops. You don't want jQuery plugins, monolithic theme hacks, or bloated page builders.

Modern WordPress bridges that gap. We show you how to apply clean architecture, Composer autoloading, PSR standards, automated testing, containerised Docker workflows, and the native WordPress Interactivity API (built on Preact signals) to build clean, maintainable systems.

### 2. Aspiring & Junior Engineers
You want to build custom plugins and themes the right way. Most tutorials on the internet teach outdated practices from 2012 that fill your codebase with security vulnerabilities and unmaintainable legacy chod.

We provide a direct, zero-compromise foundation: modern PHP, strict types, semantic HTML5, WCAG 2.2 Level AA accessibility, and modern block development.

---

## Core Ethos & Standards

- **Modern PHP 8.2+**: Every file declares strict types (`declare(strict_types=1);`). Clean object-oriented patterns, PSR-4 autoloading, and zero loose procedural code.
- **Full Site Editing (FSE) & Block Themes**: Declarative design tokens via `theme.json`, modular block templates, and lazy-loaded block styles. Global monolithic stylesheets and legacy PHP template hierarchies are gone.
- **Zero jQuery & Native Interactivity**: State management powered by the WordPress Interactivity API and Preact signals. No heavy UI framework overhead or legacy jQuery scripts.
- **Zero Trust Security**: Strict input sanitisation, mandatory output escaping (`esc_html`, `esc_attr`, `esc_url`), prepared database queries (`$wpdb->prepare`), nonce verification, and granular capability checks on every mutation.
- **High-Assurance Accessibility**: 100% semantic HTML5, native landmark architecture, keyboard navigation, and WCAG 2.2 Level AA compliance out of the box.
- **Modern Toolchains**: Containerised local runtimes, Composer, automated static analysis with PHPCS and PHPStan, Playwright E2E testing, and continuous integration.

---

## Project Structure & Roadmap

Modern WordPress encompasses:

- **Laboratory & Reference Implementations**: Production-grade block themes and PSR-4 modular plugins demonstrating modern standards.
- **Educational Curriculum**: Practical guides taking developers from modern PHP fundamentals to high-concurrency production deployments.
- **Production & Deployment Guides**: Operational runbooks for production hosting, domain provisioning, and security architectures.
- **Concept Deep Dives**: Plain English architectural breakdowns for developers transitioning from modern front-end stacks.
