<p align="center">
  <img src="client/public/assets/logo.svg" alt="QAOO Business" width="520" />
</p>

<h1 align="center">QAOO Business</h1>
<p align="center"><strong>Work smarter. Grow faster.</strong></p>
<p align="center">An AI workspace for entrepreneurs, online sellers, startups, and small businesses.</p>

---

## What QAOO Business is

QAOO Business is being developed as a multilingual AI workspace that helps small businesses plan, create, research, and communicate. The current repository uses the open-source LibreChat application as its underlying AI workspace foundation; the QAOO-specific product workflows are being built in stages.

## Product direction

| Workspace | Intended use |
| --- | --- |
| Business Assistant | Business planning, everyday decisions, and operational help |
| Marketing Studio | Campaign ideas, positioning, and marketing plans |
| Social Content | Draft social posts and content calendars |
| Product Copy | E-commerce product descriptions and listing copy |
| Customer Support | Draft customer replies and reusable support workflows |
| Market Research | Research workflows with source-backed results when configured |
| Business Insights | Interpret business data provided by the user |

## Brand

- Primary emerald: `#0B6B50`
- Deep forest: `#063D31`
- Mint accent: `#79F0AD`
- Soft background: `#F7FBF8`
- Languages prioritized: English, Arabic (RTL), and Amharic

The logo and browser icon are in `client/public/assets/`. See [BRAND_GUIDELINES.md](BRAND_GUIDELINES.md).

## Current implementation status

- [x] QAOO Business logo, favicon, page title, and metadata
- [x] QAOO Business welcome message configuration
- [x] Product direction and brand guidelines
- [x] Existing AI workspace foundation retained
- [ ] Dedicated business-tool navigation and workflows
- [ ] Business-specific agent presets and tested prompts
- [ ] Server-side usage metering and subscription entitlements
- [ ] Payment integration and billing lifecycle
- [ ] End-to-end deployment and production verification

A checked item means the corresponding repository changes exist; it does not imply a live production deployment. Do not advertise unfinished items as available features.

## Development foundation

This repository is derived from [LibreChat](https://github.com/danny-avila/LibreChat). It retains the upstream application's architecture and integrations while QAOO Business branding and product direction are added. Refer to the upstream project documentation for detailed configuration and deployment instructions:

- [Configuration](https://www.librechat.ai/docs/configuration)
- [Environment variables](https://www.librechat.ai/docs/configuration/dotenv)
- [Deployment](https://www.librechat.ai/docs/deployment)

### Before running

A working deployment needs a supported Node.js runtime (the Dockerfile currently uses Node 24), MongoDB, a configured environment file, and at least one AI provider configured with server-side credentials. Optional integrations such as Google sign-in and web search need their own provider credentials and configuration.

Never commit API keys, OAuth secrets, database credentials, session secrets, or payment secrets to GitHub. Store them in the deployment platform's secret/environment-variable manager.

## Deployment notes

The repository contains Docker-based deployment assets. Review the environment configuration for your hosting platform before deploying. The QAOO branding branch has not yet been through a complete production build, integration test, or live deployment verification.

## License and attribution

This project is based on LibreChat and retains its upstream MIT license and copyright notice in [LICENSE](LICENSE). Preserve the license and required attribution when copying, modifying, or distributing the upstream-derived code.
