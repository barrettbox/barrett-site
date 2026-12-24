# barrett-site

Public GitHub Pages host for Barrettbox apps:

- **Apps hub** (`hub/`) — multi-app landing + ASC privacy/support URLs
- **Reader app pages** (`hub/reader/`) — landing, support, privacy, terms. Generated: change them in the app's own repository
- **Passport Pack marketing** (`site/`) — Astro static site

## Live URLs (after Pages deploy)

| Surface | URL |
| --- | --- |
| Hub home | https://barrettbox.com/ |
| Passport Pack marketing | https://barrettbox.com/site/ |
| ASC Privacy | https://barrettbox.com/apps/passport-pack/privacy/ |
| ASC Support | https://barrettbox.com/apps/passport-pack/support/ |

Deploy: `.github/workflows/pages.yml` (push to `main` touching `hub/**` / `site/**`, or `workflow_dispatch`).

Source was migrated from `barrettbox/passports` (`site/` + `hub/`); this repo is canonical.
