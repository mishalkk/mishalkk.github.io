# Profile website plan

Last updated: 2026-12-08

## Objective

Create a personal website that introduces Mishal and his interests without sounding like a sales pitch to an organisation. Keep work available as one part of the site, and expand with dedicated interest pages as they become available.

## Current status

The owner-approved personal introduction is retained. All existing CSS, CSS imports, and font stylesheet links have been removed at the owner's request to prepare for a new design. The pages now use browser-default styling; content and navigation are unchanged. The completed introduction reminder has been removed from `AGENTS.md`. Interest links will be added only when their dedicated pages exist.

The React, TypeScript, and Vite application has been scaffolded. Initial résumé-based content and a GitHub Pages workflow have been created on the `dev` branch. The production deployment has not yet succeeded; the workflow must be merged to `main`, GitHub Pages must use GitHub Actions, and the live page must be verified.

## Confirmed requirements

- The owner is a software engineer applying for jobs.
- The website should introduce the owner and his interests naturally, rather than sell him to an organisation (updated 2026-12-07).
- Hosting cost is a concern. React and free GitHub Pages hosting have been discussed as a viable approach.
- The public GitHub Pages destination is `https://mishalkk.github.io/`.
- The owner supplied a résumé as the source for the initial profile content.
- Use LinkedIn for public contact, show Germany as the profile location, omit GPAs and the résumé PDF, and describe employer and client work without internal names or implementation details.
- The previous visual direction is retired. Start from an unstyled site; the owner will provide a new design direction (2026-12-08).
- The initial site will use multiple pages rather than a single long page.

## Working proposal

- React + TypeScript + Vite.
- A multi-page profile with Home, Work, and Projects pages. Education is omitted from the website. Home retains the biography, skills, and publications; Projects contains the existing résumé-based write-ups.
- Free GitHub Pages hosting, initially using its supplied URL.
- No backend or database in the initial release.
- Introduction, relevant skills, experience highlights, professional links, and publications.
- Include résumé projects only where they add useful evidence; do not add empty project cards.

The stack and section details remain proposals until implementation begins or the user chooses otherwise.

## Milestones

### 1. Content and design direction

- [x] Capture the purpose, initial scope, and hosting discussion.
- [x] Create persistent agent instructions, a plan, and brainstorming notes.
- [x] Obtain public name, role, biography, relevant experience, skills, and professional links from the supplied résumé.
- [x] Obtain résumé project and publication details from the supplied résumé.
- [ ] Choose the replacement visual direction. The previous dark archival design is retired; a portrait remains undecided.
- [x] Confirm React, TypeScript, Vite, and the GitHub repository destination.

### 2. Initial implementation

- [x] Scaffold the application and development scripts.
- [ ] Build the responsive multi-page layout and reusable components where useful after the new design is agreed.
- [x] Add résumé-based content and professional links.
- [x] Split Work and Projects into separate static page entries with navigation between all three pages.
- [x] Apply the public profile privacy choices to the site content.
- [x] Choose Deutsch Gothic for the page heading and retain its redistribution notice.
- [x] Remove the Old London and Faith Collapsing font files and keep the remaining alternate fonts locally for reference.
- [ ] Add page title, description, favicon, and social preview metadata once public details and the final URL are known.
- [ ] Review all public wording, claims, contact details, and links before publication.

### 3. Verification

- [x] Run the production build and configured lint/type checks.
- [ ] Check mobile and desktop layouts.
- [ ] Check keyboard navigation, focus, contrast, and reduced motion.
- [ ] Check links, section anchors, and any resume download.
- [ ] Check loading and asset paths under the intended deployment base.

### 4. Publication

- [x] Determine the destination: `mishalkk.github.io`, a user site served from `/`.
- [x] Use the matching Vite base path. Vite's default `/` base is correct for this user site.
- [x] Prepare a GitHub Actions deployment workflow on `dev`.
- [x] Obtain authorization to test GitHub Pages deployment.
- [ ] Merge the workflow and site changes from `dev` into `main`.
- [ ] Set GitHub Pages to deploy from GitHub Actions.
- [ ] Deploy and verify the live page and HTTPS URL.
- [ ] Record the final URL and update instructions here.

### 5. Later improvements

- [ ] Create dedicated interest pages and link the relevant interests from the introduction as those pages become available; no placeholder links or separate card menu.
- [ ] Add project entries with a short problem statement, contribution, technologies, and working demo/source links where available.
- [ ] Consider a custom domain if desired.
- [ ] Revisit optional features only when they improve the profile.

## Completion criteria for the first release

The page is publicly accessible, presents accurate approved information, works on mobile and desktop, has no visible placeholders or broken links, and can be submitted in job applications. Hosting uses a free plan. Personal projects are not required for completion.

## Validation record

- 2026-12-08: Removed all three source CSS files, their imports, and local/external stylesheet links from the HTML files. Production build (including TypeScript checks), lint, and `git diff --check` passed. Build output contains Home, Work, and Projects with no generated CSS. Source scan found no remaining CSS references or inline styles in `src`. Browser visual and keyboard checks were not performed. No deployment performed.
- 2026-12-07: Added the approved personal introduction and introduction-only reading width, left alignment, line height, and paragraph spacing. Production build (including TypeScript checks), lint, and `git diff --check` passed. Vite retains the default `/` base for the user site; no asset paths or navigation links changed. Narrow/wide browser inspection and keyboard checks were not performed for this change. Existing Instagram/email wording was intentionally left untouched; no deployment performed.
- 2026-11-26: Checked the workspace; it contained only `.git`. Created planning documentation.
- 2026-11-29: Ran `npm run lint` successfully.
- 2026-11-29: Ran `npm run build` successfully. Vite generated the production files in `dist`.
- 2026-11-29: Confirmed the current live URL was serving source HTML and displayed blank because GitHub Pages was not yet deploying the built artifact. The workflow path was corrected from `.github/workflow` to `.github/workflows`.
- 2026-12-03: Build and lint passed after the privacy edits. Verified both professional links are in the production bundle and the removed details and résumé PDF are absent from the build. Live and browser checks remain pending.
- 2026-12-04: Build and lint passed. Headless Edge showed six font samples and one page heading at both narrow and wide window sizes. Vite served all six font files, and the preview was absent from the production build. Visual comparison remains pending.
- 2026-12-04: Switched the Angel Wish preview to the TTF after its OTF caused an oversized line box. Verified in Edge that all six fonts loaded and their single-line samples had matching heights. Build and lint passed.
- 2026-12-04: Added Faith Collapsing as a seventh local preview. Lint and build passed; Vite served the font locally and the production build excluded it.
- 2026-12-04: Removed the preview and selected Deutsch Gothic for the heading. Build and lint passed; verified the dev server serves the simplified page and the production build contains only Deutsch Gothic and its license among the font assets.
- 2026-12-05: Split Education and Projects out of Home, added four-page navigation, and registered all four HTML entries with Vite. Build, lint, and whitespace checks passed. Verified all built HTML files and referenced local assets exist, and all four dev URLs returned HTTP 200. Narrow/wide visual, keyboard, and white-flash checks remain pending. No deployment performed.

## Deployment record

Latest local check (2026-12-05): Removed the Education page, its navigation links, and its Vite entry at the owner's request. Build, lint, and whitespace checks passed. Verified the production output contains Home, Work, and Projects with no Education route or degree details. Browser visual checks remain pending.

- GitHub account/repository: `mishalkk/mishalkk.github.io`
- Public URL: `https://mishalkk.github.io/`
- Custom domain: none selected
- Deployment workflow: `.github/workflows/deploy.yml`, currently on `dev`; pending merge to `main` and first successful deployment
