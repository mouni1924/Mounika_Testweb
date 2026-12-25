# Project memory

## Product intent & audience

- One-page personal portfolio for Mounika, a Java developer; audience is recruiters/hiring managers and potential collaborators.
- Sections: hero, About, Skills (four groups: Core Java, Frameworks, Data & Databases, DevOps & Tools), two sample projects (e-commerce order service; task & attendance tracker), Contact.
- Static site only — no login, no database.

## Brand personality & voice

- Professional, friendly, approachable; first-person intro tone ("Hi, I'm Mounika — Java Developer").
- Signals availability for opportunities; content highlights real-world backend experience.

## Visual design & UX direction

- Clean, modern aesthetic; emerald/slate color palette with dark contact card as visual anchor.
- Layout: single-page with smooth-scroll anchor sections; sticky header; mobile hamburger menu; responsive phone → desktop.
- Interactions: subtle hover effects on cards/links; CTA buttons in hero (jump to projects/contact); "available for opportunities" badge.
- Components: skill chips within grouped cards; project cards with description, highlights, tech tags; contact form that shows a thank-you note on submit (client-side only).
- Contact section includes email, GitHub, LinkedIn links — currently placeholders awaiting real values.

## Decisions, constraints & rationale

- Plain React + Tailwind, no extra UI/icon packages (per `.bolt/prompt`); static page needs no backend.
- Contact form is non-functional beyond a thank-you state — no mail service by design.

## Open questions & assumptions

- Real contact details (email, GitHub, LinkedIn) need to replace placeholders.
- No real resume photo or testimonials yet; may add if requested.
- Project details are sample/illustrative — confirm actual project names and highlights with Mounika.