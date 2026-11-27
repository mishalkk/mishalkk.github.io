# Profile website plan

Last updated: 2026-11-26

## Objective

Create a professional personal website that can be submitted as a profile URL in software engineering job applications. Publish a complete initial page, then expand it with personal projects as they become available.

## Current status

Planning documents created. No application code, dependencies, GitHub remote, or deployment has been inspected or configured. No website has been published.

## Confirmed requirements

- The owner is a software engineer applying for jobs.
- The website should present a professional profile.
- Personal projects are planned for the future and are not available for the initial release.
- Hosting cost is a concern. React and free GitHub Pages hosting have been discussed as a viable approach.

## Working proposal

- React + TypeScript + Vite.
- A single responsive page with anchor navigation.
- Free GitHub Pages hosting, initially using its supplied URL.
- No backend or database in the initial release.
- Introduction, relevant skills, experience highlights, professional links, and an approved resume download where content is available.
- No empty projects section. Add projects when there is something useful to show.

The stack and section details remain proposals until implementation begins or the user chooses otherwise.

## Milestones

### 1. Content and design direction

- [x] Capture the purpose, initial scope, and hosting discussion.
- [x] Create persistent agent instructions, a plan, and brainstorming notes.
- [ ] Obtain preferred public name, headline, short biography, target roles, and relevant experience.
- [ ] Obtain approved skills, professional links, contact preference, and optional resume PDF.
- [ ] Choose visual direction and whether to use a portrait.
- [ ] Confirm the proposed stack and the intended GitHub account/repository when needed.

### 2. Initial implementation

- [ ] Scaffold the application and development scripts.
- [ ] Build the responsive layout and reusable components where useful.
- [ ] Add approved content and professional links.
- [ ] Add page title, description, favicon, and social preview metadata once public details and the final URL are known.
- [ ] Resolve or remove placeholders before publication.

### 3. Verification

- [ ] Run the production build and configured lint/type checks.
- [ ] Check mobile and desktop layouts.
- [ ] Check keyboard navigation, focus, contrast, and reduced motion.
- [ ] Check links, section anchors, and any resume download.
- [ ] Check loading and asset paths under the intended deployment base.

### 4. Publication

- [ ] Determine whether the destination is `username.github.io` or `username.github.io/repository-name/`.
- [ ] Set the matching Vite base path and prepare a GitHub Actions deployment workflow.
- [ ] Obtain authorization to publish and configure the destination if not already provided.
- [ ] Deploy and verify the live page and HTTPS URL.
- [ ] Record the final URL and update instructions here.

### 5. Later improvements

- [ ] Add project entries with a short problem statement, contribution, technologies, and working demo/source links where available.
- [ ] Consider a custom domain if desired.
- [ ] Revisit optional features only when they improve the profile.

## Completion criteria for the first release

The page is publicly accessible, presents accurate approved information, works on mobile and desktop, has no visible placeholders or broken links, and can be submitted in job applications. Hosting uses a free plan. Personal projects are not required for completion.

## Validation record

- 2026-11-26: Checked the workspace; it contained only `.git`. Created planning documentation. Application checks are not applicable yet.

## Deployment record

- GitHub account/repository: TBD
- Public URL: TBD
- Custom domain: none selected
- Deployment workflow: not created
