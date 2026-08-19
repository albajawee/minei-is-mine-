# albajawee.com

Personal site of **Mohammed Albajawee** — Software & AI Engineer.

The whole page is one continuous SSH session: sections are shell commands
(`cat README.md`, `tree ~/skills`, `ls -lt ~/projects`), projects are man
pages, navigation is a tmux status bar, and the prompt in the hero is a real
working shell — try `help`, `neofetch`, or `sudo`.

## Stack

- [Next.js 15](https://nextjs.org) (App Router, static export)
- [React 19](https://react.dev)
- [Tailwind CSS 4](https://tailwindcss.com)
- TypeScript, JetBrains Mono

No UI libraries, no template — every component is hand-written.

## Develop

```powershell
npm install
npm run dev
```

## Build & verify

```powershell
npm run build   # static export to out/
npm run smoke   # serves out/, asserts content + no console errors, screenshots
```

## Deploy

Push to GitHub and import in Vercel (framework preset: Next.js). The build
produces a fully static `out/` directory, so any static host works.
