.PHONY: help doctor wp wp-all dev up down restart logs lint test test-e2e audit

ROOT_DIR ?= ../../..

help: ## Show available theme commands
	@echo "Modern WordPress // Brutalist Theme Interface (NHTFS :8082)"
	@echo "Usage: make [target]"
	@echo ""
	@grep -E '^[a-zA-Z0-9_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[36m%-16s\033[0m %s\n", $$1, $$2}'

doctor: ## Run system diagnostics and container health checks
	@$(MAKE) -C $(ROOT_DIR) doctor

wp: ## Dispatch WP-CLI to NHTFS container (:8082) where this theme is active (e.g. make wp ARGS="theme list")
	@$(MAKE) -C $(ROOT_DIR) wp-nhtfs ARGS="$(ARGS)"

wp-all: ## Dispatch WP-CLI to primary container (:8080)
	@$(MAKE) -C $(ROOT_DIR) wp ARGS="$(ARGS)"

lint: ## Run targeted PHP syntax and theme coding standards verification
	@echo "Checking PHP syntax in theme..."
	@find . -maxdepth 2 -name "*.php" -exec php -l {} \;
	@if [ -f "$(ROOT_DIR)/vendor/bin/phpcs" ]; then \
		echo "Running targeted PHPCS against theme files..."; \
		$(ROOT_DIR)/vendor/bin/phpcs --standard=$(ROOT_DIR)/phpcs.xml.dist functions.php || true; \
	fi

test: ## Execute test suites from root
	@$(MAKE) -C $(ROOT_DIR) test

test-e2e: ## Execute Playwright browser and WCAG 2.2 AA accessibility tests
	@$(MAKE) -C $(ROOT_DIR) test-e2e

dev: ## Start BrowserSync live reload proxy
	@$(MAKE) -C $(ROOT_DIR) dev

audit: ## Execute security and compliance scan
	@$(MAKE) -C $(ROOT_DIR) audit

up: ## Start containers in detached mode
	@$(MAKE) -C $(ROOT_DIR) up

down: ## Stop containers cleanly
	@$(MAKE) -C $(ROOT_DIR) down

restart: ## Recycle containers
	@$(MAKE) -C $(ROOT_DIR) restart

logs: ## Stream container logs
	@$(MAKE) -C $(ROOT_DIR) logs
