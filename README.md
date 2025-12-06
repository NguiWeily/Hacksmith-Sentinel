# HackSmith Sentinel

HackSmith Sentinel is an extensible security scanner for web applications and containerized projects. It provides safe static checks, a non-destructive HTTP fuzz harness, and an evidence manager that produces reproducible reports.

## Quickstart (local)
Requirements: Node.js 18+, npm

1. Clone or extract this repo:
   cd hacksmith-sentinel

2. Install:
   npm install

3. Run a local scan against the included demo repo:
   npm run scan

4. Start the API/UI:
   npm start
   open http://localhost:3000 and visit the frontend (if running via Vite: npm run dev)

## Demo
A small `demo-repo/` is included with intentionally insecure files (Dockerfile, package.json, .env) for demonstration.

## Ethics
- Sentinels runs locally by default.
- Remote scanning requires explicit opt-in.
- Designed for staging/test instances; not for attacking third-party hosts.

