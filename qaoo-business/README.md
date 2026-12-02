# QAOO Business

A lightweight, responsive product preview for QAOO Business: practical business workflows for marketing, social content, product copy, and planning.

## Current status

This is a **static frontend preview**. It is intentionally honest about what is and is not connected.

### Included
- Responsive landing workspace and navigation
- QAOO visual identity and SVG logo
- Marketing, social, product-copy, and business-planning draft templates
- English, Arabic (RTL layout direction), and Amharic language selector
- Copy-to-clipboard action

### Not yet included
- AI model/API integration
- User accounts or cloud persistence
- Database, subscriptions, or payment processing
- Admin backend

The draft tools currently generate local structured templates. They do not call an AI model and should not be marketed as AI-generated results.

## Run locally

Open `index.html` in a browser, or serve this folder with any static file server.

## Deploy

The repository includes a root `render.yaml` Blueprint for a free-tier static site deployment. Import the repository in Render and review the Blueprint before creating the service.

## Next engineering stages
1. Connect a secure server-side AI endpoint with rate limits and provider-key protection.
2. Add authentication and a database only after choosing a supported free-tier provider.
3. Add usage limits, privacy controls, and abuse protection.
4. Test accessibility, mobile behavior, and production deployment.
