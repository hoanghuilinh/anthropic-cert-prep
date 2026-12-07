# Agents

Project instructions for coding agents are in `CLAUDE.md` (Vietnamese). Read it first, then `docs/HANDOFF.md`.

## Icons

All icons in this project must be Kubai Icons, with the built-in hover motion kept on: the Layered style for identity icons at 20px or larger (sidebar nav, Dashboard task tiles, card titles, result headings), the Line style (`kubai-icons-react/line`) for utility icons (arrows, chevrons, check, x, search, external link) and every 16px icon inside a button or a line of text. Find icons via https://icons.kubai.design/data/index.json. Never use Lucide, [HL] Icons, Heroicons, Font Awesome, Material, emoji, the Two-tone style, or hand-drawn SVG. This rule overrides any personal or global icon preference. If no icon fits, list it and ask instead of improvising.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
