# Project instructions

## Next session reminder

- At the start of the next session, remind the owner: “Change the introduction, you are not just a software engineer.”
- Discuss the new introduction with the owner before changing it; do not invent personal claims.

## Purpose

Build a polished personal profile website for a software engineer to link in job applications. The initial release should stand on its own without personal projects; project links will be added when those projects are ready.

## Current direction

- Plan for React, TypeScript, and Vite, with a static production build deployed to GitHub Pages. This is the working technical proposal, not an existing implementation.
- Keep hosting free using the provided GitHub Pages address. A custom domain is optional and has not been purchased or requested.
- Do not introduce a backend, database, paid service, or server-side rendering without a concrete need.
- Keep the initial scope to one responsive page. Prefer section anchors over client-side routes for this release.

## Working process

- Never switch from Plan mode to Build mode or another editing-capable agent on the owner's behalf. Only the owner may switch modes using the harness controls. A request such as “do it” is not a mode switch: if still in Plan mode, explain that the owner must switch agents before implementation. Never bypass Plan mode restrictions.
- Read `plan.md` and `project-notes.md` before starting substantial work.
- Keep the status, checklist, decisions, and unresolved questions current as work progresses.
- Distinguish confirmed requirements, working assumptions, and optional ideas.
- Do not invent personal information, work history, skills, accomplishments, contact details, or project claims. Use clearly identified placeholders during development and resolve them before launch.
- Continue independent work when information is missing; ask for the details needed for dependent work.
- Do not publish the website, purchase a domain, or change external account settings without user authorization.

## Product and implementation standards

- Prioritize clear professional content, readable typography, accessible navigation, and fast loading.
- Support mobile and desktop, keyboard navigation, visible focus, adequate contrast, and reduced-motion preferences.
- Use semantic HTML and lightweight dependencies. Add dependencies only when they solve an actual requirement.
- Omit unfinished project cards and empty sections from the published page.
- Offer a resume download only when the user supplies an approved public PDF.
- Use a simple email link initially if the user chooses to share an email address; a contact form is optional future work.
- Keep credentials and private personal information out of source files and browser bundles. Never put secrets in Vite environment variables exposed to the browser.
- Configure Vite's base path for the actual deployment URL: `/` for a user site or custom domain, and `/repository-name/` for a project site.
- Use GitHub Actions to build and deploy the generated output when deployment is authorized.

## Verification

- Once code exists, run the production build and any configured lint/type checks appropriate to the change.
- Inspect the page on narrow and wide screens; check keyboard use, navigation, public links, and any resume download.
- Verify that assets work with the intended GitHub Pages base path.
- Add behavioral tests when meaningful interactions warrant them. Avoid tests that merely duplicate static content or styling.
- Record checks actually performed and any remaining limitations in `plan.md`.
