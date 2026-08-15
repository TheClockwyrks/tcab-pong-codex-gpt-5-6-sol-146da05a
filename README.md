# Carom

Carom is a complete neon-on-charcoal paddle duel for the browser. One ball, two moving and rotating obstacles, and a paddle-motion spin system turn every rally into a bank-shot puzzle. Play alone against a beatable AI or share the keyboard in local Versus mode.

## Setup and development

Requires Node.js and npm. Install the locked dependencies, then start the local server:

```sh
npm ci
npm run dev
```

Open `http://localhost:4173`. To make the deployable static site:

```sh
npm run build
```

The production site is written to `dist/` and can be hosted by any static file server.

## Controls

- Menus: `W`/`S` or arrow keys, then `Enter`/`Space`; `Esc` goes back.
- Solo: left paddle uses `W`/`S` or `Up`/`Down`.
- Versus: left paddle uses `W`/`S`; right paddle uses `Up`/`Down`.
- `P` or `Esc` pauses, `M` toggles audio, and backtick toggles the diagnostics overlay.

Swipe a moving paddle through the ball to impart spin. The faster the paddle is moving at contact, the more the ball’s glowing trail curves.

## Automation

The deterministic game core is exposed as `window.__carom` in the browser. It supports seeded reset, exact 120 Hz manual stepping, snapshots, direct scenario setup, AI control, and injected keyboard input. See `specs/instrumentation.md` for the complete interface.
