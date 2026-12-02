# QAOO Business — Dify AI bridge

This Node.js service keeps the Dify app API key on the server and exposes a small, rate-limited endpoint to the QAOO static frontend.

## Required Render environment variables
- `DIFY_API_KEY`: API key created inside your published Dify chat app (secret; never commit it).
- `DIFY_BASE_URL`: optional, defaults to `https://api.dify.ai/v1`.
- `ALLOWED_ORIGINS`: optional, comma-separated exact browser origins; defaults to `https://qaoo-business.onrender.com`.

## Deploy
Create a Render **Web Service** from this repository:
- Branch: `qaoo-business-launch`
- Root directory: `qaoo-business/server`
- Runtime: Node
- Build command: `npm install`
- Start command: `npm start`
- Plan: Free (subject to Render free-service limits and possible sleeping)

Then add `DIFY_API_KEY` in the Render service Environment page. Do not put this key in frontend files or GitHub.

## Dify setup
1. Create a Dify account or run a self-hosted Dify instance.
2. Create and publish a **Chatflow** or **Chatbot** app.
3. Configure an LLM provider in Dify. A Dify account alone does not supply unlimited model inference.
4. In the app's API Access page, create an app API key.
5. Add that key to Render as `DIFY_API_KEY`.
6. Confirm `/health` reports `configured: true`, then test the QAOO assistant.

The bridge calls `POST /chat-messages` in blocking mode. API keys are only sent from this server to Dify. The frontend never receives the key.

## Current limitations
- Anonymous demo only; no user accounts or persistent history.
- In-memory rate limiting resets on restart and is not a substitute for production abuse protection.
- Do not submit sensitive personal, financial, or medical information.
