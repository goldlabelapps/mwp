# Data-only OCI bundle for GitHub Packages (ghcr.io/modern-techstack/mwp)
# Downstream WordPress images can copy shared themes and plugins directly:
#   COPY --from=ghcr.io/modern-techstack/mwp:latest /plugins /var/www/html/wp-content/plugins
#   COPY --from=ghcr.io/modern-techstack/mwp:latest /themes /var/www/html/wp-content/themes
FROM scratch

LABEL org.opencontainers.image.title="Modern WordPress Shared Themes & Plugins"
LABEL org.opencontainers.image.description="Shared PSR-4 WordPress plugins and Full Site Editing block themes for the Modern ecosystem."
LABEL org.opencontainers.image.source="https://github.com/modern-techstack/mwp"
LABEL org.opencontainers.image.licenses="GPL-2.0-or-later"

COPY plugins /plugins
COPY themes /themes
