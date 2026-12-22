# Brainstorming and decisions

Last updated: 2026-12-08

## Audience and purpose

The website is a personal introduction, not a sales pitch to an organisation. It should let people know who Mishal is and what he is into, with a natural, conversational voice. Work is one part of that identity, not the whole introduction.

## Proposed content order

1. Introduction: public name, specific engineering headline, and a short summary.
2. Experience: a few concrete contributions or problems solved, with outcomes where the user can substantiate them.
3. Skills: a focused selection supported by experience.
4. Contact: LinkedIn for inquiries and GitHub as a professional profile. Share the résumé directly with employers.
5. Projects, later: add only when projects are ready to share.

The final order can change with the supplied content. Professional experience can provide useful evidence without publishing employer code or confidential details.

## Visual ideas to evaluate

These are options, not requirements:

- Minimal editorial layout with strong typography and one accent color.
- A restrained engineering style with subtle code-inspired details.
- A warmer personal style with a portrait and a conversational introduction.

Favor clear hierarchy, whitespace, and readable text. Animation, dark mode, a portrait, and decorative effects are optional. The page should feel complete without them.

## Decisions and rationale

| Topic | Current direction | Status / rationale |
| --- | --- | --- |
| Website purpose | Job application profile | Confirmed by user |
| Personal projects | Add later | Confirmed: not ready now |
| Initial layout | Home, Work, and Projects pages | Confirmed by user; Education removed from the website |
| Frontend | React + TypeScript + Vite | Proposal: React can compile to static assets |
| Hosting | GitHub Pages free tier | Discussed option: serves the production files without a managed backend |
| Routing | Vite multi-page entries with ordinary links | Confirmed: clean URLs and direct loads on GitHub Pages without a router |
| Custom domain | Optional, later | No purchase needed for the initial URL |
| Contact | LinkedIn, with a separate GitHub link | Confirmed: omit the personal email from the site |
| Résumé PDF | Keep private | Confirmed: no public download |
| Projects page | Existing résumé-based write-ups | Confirmed: no invented demos or source links |
| Introduction | Approved conversational biography retained | Introduction completed; reminder removed 2026-12-08. Previous presentation styling removed for the redesign; wording unchanged |
| Visual design | Unstyled baseline pending a new design | Confirmed 2026-12-08: remove all existing CSS, its imports, and font stylesheet links; retain content and navigation |
| Interest pages | Link interests in the introduction to dedicated pages as they become available | Confirmed future direction: most interests will have their own pages; do not add placeholder links or a separate menu of cards |
| Existing Instagram/email line | Leave untouched for now | Deferred by owner 2026-12-07; public email approval remains unresolved |

## Information needed as work progresses

- Preferred public name and engineering headline.
- Roles, specializations, and audience to emphasize.
- Short biography and approved professional experience highlights.
- Technologies actually used and level of experience to communicate.
- Whether to include a portrait.
- Preferred visual direction and any reference websites.
- GitHub account, repository destination, and desired public URL before deployment.

Do not request every detail at once if it is not needed for the next step. Do not fill gaps with invented facts.

## Hosting references

- [GitHub Pages overview](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages)
- [Vite deployment to GitHub Pages](https://vite.dev/guide/static-deploy.html#github-pages)
- [GitHub Pages custom domains](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/about-custom-domains-and-github-pages)

A browser-rendered React app can be hosted as static files. A backend or server-side rendering would require a separate service or a different deployment approach. Recheck provider terms and deployment instructions when implementing.
