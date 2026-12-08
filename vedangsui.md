# VEDANGSUI.md — Functional Portfolio, CartoonUI Visual System

> **Objective:** Transform the existing live Vedang portfolio into the visual language specified in `CARTOONUI.md`, while preserving the real website's routes, content model, visitor interactions, owner tools, CV-unlock workflow, and all working functionality observed in `vedangwebui.mp4`.
>
> **Core rule:** `CARTOONUI.md` controls the visual design. The existing live portfolio controls the product behavior and information architecture. Do not replace working functionality with decorative mockups.
>
> **No animal/ape imagery:** Remove all monkey, ape, gorilla, animal mascot, NFT-character or similar imagery. Retain the pixel-art visual language, lime/purple palette, technical grid, pixel transitions and pixelated Earth closing frame.

---

# 1. Source-of-truth hierarchy

When requirements conflict, follow this order:

1. **Existing live portfolio implementation:** source of truth for behavior, routes, data, forms, owner tools, and working integrations.
2. **This `VEDANGSUI.md`:** source of truth for the consolidated implementation and mapping between old behavior and new presentation.
3. **`CARTOONUI.md`:** source of truth for visual style, typography, colors, grid, pixel-art treatment, Earth visual, and composition.
4. **This document's suggested implementation details:** use only where the existing code does not already define the behavior.

Do not infer missing behavior from appearance alone. Audit the code and current live site before changing it. If the recording shows a behavior but its implementation cannot be established from the repository, preserve the visible interaction and report the uncertainty rather than inventing a backend.

---

# 2. What the existing portfolio does

The supplied live-site walkthrough shows a portfolio branded **VedangTiwari.dev** with a public visitor experience and an owner studio.

## 2.1 Public navigation and routes

The visible top navigation contains:

- About
- Projects
- Skills
- Achievements
- Certificates
- Notes
- Blog
- Owner
- Register to Unlock CV

The recording shows route-style navigation for at least:
- `/`
- `/about`
- `/projects`
- `/skills`
- `/achievements`
- `/certificates`
- `/notes`
- `/blog`
- `/owner`
- `/resume`

Preserve the existing route paths and deep-link behavior. Do not collapse everything into one static landing page if the current app has distinct routes. A route may share a common shell and section component, but direct navigation, browser refresh, back/forward and links must continue to work.

The public landing page also contains previews/links to the main content areas.

## 2.2 Public content areas

### Home / Hero
- Portfolio identity and name.
- Degree/discipline/year eyebrow.
- Main positioning headline.
- Short introduction.
- CTA to register and unlock CV.
- Warm pale background and red/orange accent line in the original UI.

### About
- Editable multi-paragraph biography.
- Education, role, location and email fact blocks.
- Read-more navigation/link.
- Summary/stat tiles are shown beside the text in the homepage layout.

### Projects
- Project cards with technology labels, title, description and an Open link.
- Homepage preview and dedicated `/projects` route.
- A project may have a source, demo, preview or attachment link, depending on its data.
- Preserve all existing project entries and their destinations.

### Skills & stack
- Grouped capability cards, with labels such as Core, Strong and Working in the recording.
- Groups include Machine Learning, Data Engineering, and Production & Delivery.
- Dedicated `/skills` route and homepage preview.
- Keep existing skill descriptions and group labels; do not silently change skill levels.

### Achievements
- Cards with year, title and description.
- Homepage preview and dedicated `/achievements` route.
- The recording includes achievements such as a Kaggle placement, hackathon finalist result and research assistantship. Preserve actual repository data, not merely these examples from the recording.

### Certificates
- Cards with provider, certificate title, description and Open link.
- Dedicated `/certificates` route and homepage preview.
- Preserve certificate links and any attachment/preview behavior.

### Notes
- Study notes and distilled references, with category, title, short summary and optional attachment/link.
- Dedicated `/notes` route and homepage preview.
- Examples visible in the recording include transformer internals, probability/statistics and ML-service system design. Preserve the real data source.

### Blog
- Long-form writing area.
- Dedicated `/blog` route.
- The recording currently shows an empty-state message (“Nothing published here yet — check back soon.”).
- Preserve a proper empty state when there are no posts. Do not fabricate posts.

### CV / Resume
- Public `/resume` route.
- Visitors are told to register once to download the CV.
- CV access is gated behind a registration and email verification flow.
- The CV is not simply a public direct download button.

### Contact
- Contact links displayed as compact labeled chips/links.
- The recording shows LinkedIn, Instagram, Gmail, GitHub, LeetCode and Kaggle.
- Preserve all configured contact platforms, usernames, URLs and email addresses from the real app data.
- Do not copy values from screenshots if the repository has different current values.

### Owner studio
- Dedicated `/owner` route.
- Owner mode is an editable interface that changes the visitor-facing portfolio content.
- The recording shows controls to edit About text, manage files, social/contact links, section entries and other portfolio data.
- The owner interface is a functional content-management surface, not a public-facing decorative section.

## 2.3 Floating quick-navigation rail

The original site shows a vertical floating toolbar on the left with icon buttons corresponding to sections/actions, including profile/about, projects, skills, achievements, certificates, notes and edit/owner-related access.

Preserve the quick-navigation capability and mapping to the actual routes/sections. In the new design, this can become a pixel-styled vertical rail, compact dock, or responsive icon menu. Every icon must retain its real destination/action and accessible label.

## 2.4 CV registration and email verification

The `/resume` flow shows:
1. Registration page headed “Register to Unlock CV”.
2. Full name field (required).
3. Real email address field (required).
4. Optional purpose/reason field.
5. Button to send a six-digit email verification code.
6. Explanation that disposable/made-up email addresses are blocked.
7. Verification step before access to the CV.

Preserve the actual existing verification and CV delivery implementation. Do not replace it with a fake success message or a client-only six-digit code. Keep validation, error states, resend behavior, expiry, rate limits and success state if already implemented. If some of those are absent, do not invent claims about them; document gaps for the owner.

The recording states that details stay in the browser. Confirm the actual privacy/data handling from code before retaining or changing that statement. Do not claim local-only storage if the implementation sends information to a server or third-party email service.

## 2.5 Owner studio behavior visible in the recording

The `/owner` interface includes:

- Owner studio title and explanatory copy.
- Leave owner mode action.
- Edit About Me textarea.
- Save About Me action.
- Restore default text action.
- CV/file upload area.
- File storage guidance and file size limit note.
- Connect with Me / social media platform management.
- Restore defaults for social links.
- Add social media/platform action.
- Existing social entries with Delete controls.
- Sections manager with add/delete/restore-default behavior.
- Data-entry lists for Projects, Skills & stack, Achievements, Certificates, Notes and other visitor-facing sections.
- Add entry and Delete controls.
- Restore defaults controls for individual content groups.

Preserve all working owner capabilities, persistence rules, permissions and confirmation states. The new UI may reorganize the controls into tabs, accordions or a left-side owner navigation, but must not remove any capability.

---

# 3. Visual direction: CartoonUI applied to the existing product

Use the visual system in `CARTOONUI.md`:

- Near-black / charcoal base.
- Fine square grid.
- Acid-lime primary accent.
- Electric-purple secondary accent.
- Off-white text.
- Pixel display font for large headings only.
- Readable geometric sans for body copy.
- Monospaced technical labels.
- Pixelated dividers, masks, small interface marks and transitions.
- Bold modular layouts and high-contrast section panels.
- Pixelated Earth closing frame near the public footer.
- No ape, monkey, gorilla, animal mascot or NFT imagery.

### Important adaptation

The original portfolio is a content-rich professional portfolio with many cards, lists, forms and owner controls. Do not force every original component into giant pixel-font headings or saturated panels. The UI should remain usable and legible.

Use CartoonUI as a design language, not as a reason to destroy information density:
- Pixel font for hero and section titles, not paragraphs or form labels.
- Lime/purple for emphasis and important states, not every card background.
- Grid background behind page sections, with solid dark panels behind dense content.
- Keep project, certificate and achievement cards readable.
- Use pixel-inspired borders and corner details while retaining clear control affordances.
- Keep form fields and owner CRUD controls conventional enough to use reliably.

---

# 4. Shared design system

Use CSS variables, adapting the precise values to the existing project.

```css
:root {
  --bg: #101010;
  --bg-deep: #080808;
  --surface: #171717;
  --surface-raised: #202020;
  --surface-light: #f1f0e9;

  --lime: #b7ff5a;
  --lime-bright: #c5ff69;
  --purple: #7418e8;
  --purple-bright: #8c32ff;

  --text: #f4f4f0;
  --text-muted: #aaa99f;
  --text-dim: #77766f;
  --border: #3b3b3b;
  --border-strong: #626262;

  --success: #a8f06a;
  --warning: #ffd166;
  --danger: #ff5c65;

  --font-display: "Press Start 2P", monospace;
  --font-body: "Space Grotesk", sans-serif;
  --font-mono: "IBM Plex Mono", monospace;

  --grid-size: 32px;
  --content-width: 1240px;
}
```

If the existing app already has a complete font-loading strategy, adapt it instead of adding duplicate providers.

### Grid

```css
.pixel-grid {
  background-color: var(--bg);
  background-image:
    linear-gradient(to right, rgba(255,255,255,.065) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255,255,255,.065) 1px, transparent 1px);
  background-size: var(--grid-size) var(--grid-size);
}
```

Use dark overlays under text-heavy content. Keep the grid visible around panels and in section gutters.

### Component language

- Mostly square corners.
- Hard 1px borders.
- Occasional offset pixel shadow (e.g. `box-shadow: 4px 4px 0 var(--lime)`), used sparingly.
- Small mono uppercase labels.
- Tiny pixel markers and status squares.
- Clear hover/focus state.
- Avoid excessive rounded glass panels.

---

# 5. Public site shell

Build a shared public layout wrapper used by the public routes.

## Header

Retain the current brand label `VedangTiwari.dev` unless the owner changes it in the existing content configuration.

Desktop:
- Left: small brand mark + `VedangTiwari.dev`.
- Right: existing navigation destinations.
- Distinct CV unlock button.
- Sticky top position.
- Dark translucent/pixel-grid treatment or a solid dark surface with lime border.
- Active route indicator in lime.

Mobile:
- Brand at left.
- Accessible menu button at right.
- Menu panel lists every public route and CV unlock action.
- Avoid hiding essential links.

## Floating quick-navigation rail

Retain the original quick-navigation function:
- Profile/About
- Projects
- Skills
- Achievements
- Certificates
- Notes
- Blog
- Owner/edit action where appropriate

Use pixel-style square icon buttons with tooltip labels. Use the current icon library if one exists; otherwise use Lucide or another consistent SVG icon set. Do not use emoji icons.

On mobile, convert the rail into a compact bottom dock or collapsible side menu. It must not cover form fields or page content.

## Footer

Keep the existing footer information architecture:
- Brand / education / role / location summary.
- Portfolio links.
- More links (About and CV unlock).
- Elsewhere/contact links.
- Copyright year and existing attribution if still accurate.

Apply the CartoonUI pixel-grid, typography, color and Earth closing visual. The pixelated Earth should be a new visual layer above or behind the footer content, not a replacement for any footer links.

---

# 6. Public page specifications

## 6.1 Home `/`

Keep the existing home page's role as a compact overview of the whole portfolio.

### Hero

Retain:
- Current name/brand.
- Degree/discipline/year eyebrow.
- Main positioning headline and short introduction.
- Register to Unlock CV CTA.
- Existing CTA destination and behavior.

Restyle as the CartoonUI billboard:
- Dark grid background.
- Large pixel-font name or short headline.
- Supporting copy in Space Grotesk.
- Lime primary CTA and purple secondary detail.
- A restrained abstract engineering illustration: pixel Earth fragment, circuit, neural network, terminal or geometric data structure.
- No animal/ape character.

Do not replace the existing hero copy with unverified new claims. The headline may be restyled or line-broken, but retain the underlying meaning unless the owner explicitly requests copywriting changes.

### About preview

- Use the actual About text from the existing data.
- Keep the Read more link.
- Retain education/role/location/email fact blocks and summary metrics only when backed by current data.
- Use compact grid tiles with pixel borders.

### Projects preview

- Keep the actual project entries and project links.
- Show the same number or configured subset as the current homepage.
- Retain the Open Projects CTA.
- Use a clean grid/list with category labels and lime/purple status accents.

### Skills preview

- Preserve current groups, descriptions and labels.
- Retain the Open Skills CTA if present.
- Use modular capability blocks, not proficiency bars.

### Achievements preview

- Preserve year, title and description.
- Retain Open Achievements navigation.
- Use year as mono index and a lime pixel marker.

### Certificates preview

- Preserve provider, title, description and external links.
- Retain Open Certificates navigation.

### Notes and Blog previews

- Notes: preserve categories, titles, summaries and links/attachments.
- Blog: preserve actual posts or the existing empty state.
- Keep the Open Notes / Open Blog navigation.

### Contact preview

- Retain configured contact links and exact destinations.
- Use compact square/pixel bordered links.

---

## 6.2 About `/about`

Preserve:
- Full biography paragraphs.
- Education, role, location and email facts.
- Read-more or related links if currently present.
- Any existing stats/summary data.

Visual:
- A large pixel-font `ABOUT` title.
- Dark grid canvas with a readable central content column.
- Highlighted facts in a 2-column modular grid.
- Lime underline / pixel marker.
- Body copy must remain in readable sans-serif, not pixel font.

---

## 6.3 Projects `/projects`

Preserve all current project data and functionality:
- Technology tags.
- Project title.
- Description.
- Open link.
- Optional live/demo/repository/preview link or attachment if present.
- Current project ordering and visibility rules.

Visual:
- Large `PROJECT ARCHIVE` / `BUILDS` heading.
- Grid-based project panels.
- Each panel has a mono category/technology label, readable title and summary.
- Use alternate lime/purple visual accents, but keep most cards dark.
- Add project screenshots or diagrams only if real assets exist.
- Do not replace working links with decorative buttons.

If the existing app supports project editing in Owner Studio, the public Projects page must reflect those saved changes exactly as before.

---

## 6.4 Skills `/skills`

Preserve:
- Skill groups.
- Group title.
- Group level/strength label (e.g. Core, Strong, Working).
- Full description and technology list.
- Any attachment/link behavior.

Visual:
- `SYSTEM CAPABILITIES` heading.
- 2–3 column modular grid depending on viewport.
- Pixel-number labels and small lime status blocks.
- Do not add fake percentages or proficiency bars.
- Keep the wording and declared levels unchanged unless edited by the owner.

---

## 6.5 Achievements `/achievements`

Preserve:
- Year.
- Achievement title.
- Description.
- Any link/attachment.

Visual:
- `ACHIEVEMENT LOG` heading.
- Chronological list or grid.
- Year as a monospaced index.
- Lime marker for each item.
- Purple highlight for selected/highlighted achievements.
- No fake badges or generated award artwork that implies a real credential.

---

## 6.6 Certificates `/certificates`

Preserve:
- Provider.
- Certificate title.
- Description.
- External Open link / attachment / preview behavior.
- Existing order and content.

Visual:
- `CREDENTIAL ARCHIVE` heading.
- Readable certificate cards.
- Provider label in mono uppercase.
- Strong title and concise description.
- Open action remains obvious and functional.
- Use a pixel border/offset accent rather than an unreadable decorative treatment.

---

## 6.7 Notes `/notes`

Preserve:
- Category.
- Title.
- Summary.
- Existing attachment, preview or Open behavior.
- Current empty-state behavior if there are no entries.

Visual:
- `ENGINEERING NOTES` heading.
- Note cards with category labels and index.
- Optional small technical icon.
- Keep body copy readable.

---

## 6.8 Blog `/blog`

Preserve:
- Existing post list and destinations if present.
- Current empty state if no posts are published.
- Any editor/publishing functionality discovered in the code.

Visual:
- `FIELD NOTES / BLOG` heading.
- Long-form reading layout for post details if routes exist.
- Use Space Grotesk for article content and IBM Plex Mono for metadata.
- No fake posts or placeholder articles presented as published content.

---

## 6.9 Contact

Preserve the current contact platform list and exact configured links:
- LinkedIn
- Instagram
- Gmail
- GitHub
- LeetCode
- Kaggle
- Any other configured platform

Use a pixel-bordered contact grid. Ensure `mailto:` links and external profile links remain valid. External links should use safe target/rel attributes.

---

# 7. CV unlock and registration flow — behavior must remain intact

The current site has a dedicated `/resume` route and a “Register to Unlock CV” action.

Preserve the complete existing workflow:

### Step 1 — Registration form

Fields:
- Full Name — required.
- Real Email Address — required.
- Purpose / Reason — optional.

Button:
- `Send Email Verification Code`.

Keep the existing guidance about email verification and disposable email blocking only if that behavior is actually implemented.

### Step 2 — Verification

- Six-digit email verification code.
- Preserve actual email delivery provider/service.
- Preserve existing code validation and server interaction.
- Preserve loading, success, invalid-code, expired-code and resend states if supported.
- Do not fake verification in frontend JavaScript.

### Step 3 — CV access

- Only grant CV access after the actual verification success condition.
- Preserve the current download/open behavior.
- Preserve the CV file location/serving strategy.
- Do not expose a hidden direct public CV URL if the existing system protects it.
- Do not break access for already verified users if the original app has a remembered/returning-user flow.

### Privacy and security

Audit the real implementation:
- What is stored in browser storage?
- What is sent to a backend?
- What email provider is used?
- How is verification state remembered?
- Is there rate limiting?
- Is CV URL protected?

Keep existing security behavior. Never put email service secrets or private keys in client code. Do not claim data stays only in the browser unless that is verifiably true.

### Visual redesign

Use a dark, high-contrast form panel:
- Pixel-grid background.
- Clear heading and small lime step indicator.
- Labels in readable sans/mono.
- Strong input border and visible focus state.
- Lime primary button, dark text.
- Purple secondary status accent.
- Form width around 420–520px on desktop; full-width on mobile.
- Keep validation and error messages clear; do not let the pixel aesthetic harm usability.

---

# 8. Owner Studio `/owner` — preserve the content-management capability

This is a critical part of the original website. Do not turn it into a static mockup.

The Owner Studio is a management interface for the visitor-facing portfolio. It must continue to edit the actual data source used by public pages.

## 8.1 Owner access and session

- Preserve the existing owner-mode entry, authentication, access checks and leave-owner-mode behavior.
- Audit how owner mode is protected. Do not invent or weaken authentication.
- Do not expose owner-only controls to normal visitors.
- Keep session handling and authorization intact.
- If the existing implementation has no real access protection, report that as a security issue; do not silently claim it is secure.

## 8.2 Owner Studio shell

Redesign as a functional admin workspace using CartoonUI:
- Dark grid base.
- Pixel display heading used sparingly.
- Left-side owner navigation or compact tab bar.
- Main editor panel.
- Clear Save, Restore Defaults, Add and Delete controls.
- Success/error feedback.
- Unsaved-change indicators where supported.
- Responsive layout with stacked controls on mobile.

Suggested owner navigation:
1. Overview
2. About
3. Files / CV
4. Social Links
5. Projects
6. Skills & Stack
7. Achievements
8. Certificates
9. Notes
10. Blog
11. Sections / Visibility

This is a presentation organization only. Map each item to the existing data model and behavior.

## 8.3 Edit About Me

Preserve:
- Multi-paragraph textarea/editor.
- Save About Me.
- Restore default text.
- Saved text is used by the public About page and homepage preview.

Do not save only to local component state if the existing app persists data elsewhere. Use the existing persistence mechanism.

## 8.4 Files / CV management

Preserve:
- Existing CV upload control.
- Existing file type and size restrictions.
- Existing storage location and visitor placeholder behavior when no file is uploaded.
- Existing guidance about browser storage or public folder only if accurate.
- Any delete/replace/download behavior.

The recording mentions a 4 MB limit and a `public/cv/` fallback, but confirm the actual code/config before enforcing those exact values. If the current app uses a different limit or storage strategy, preserve it.

Do not expose private files publicly by moving them into a public directory.

## 8.5 Social media / contact manager

Preserve:
- Existing contact/social entries.
- Add social media/platform.
- Delete individual entries.
- Restore defaults.
- Changes appear on the public About and Contact sections.

Keep exact platform labels, handles, email addresses and URLs from the data. Validate URLs and email formats. Confirm destructive actions if the current app already does so.

## 8.6 Section and content CRUD

Preserve the existing content-management functions for all groups found in the application:
- Projects
- Skills & stack
- Achievements
- Certificates
- Notes
- Blog (if owner editing is supported)
- Other configurable sections

For each group, retain existing capabilities:
- View entries.
- Add entry.
- Edit entry.
- Delete entry.
- Restore defaults.
- Reorder or visibility controls if they exist.
- Add/update external links and attachments if supported.

Do not remove fields from the existing schema. If a new visual card needs a new field, make it optional and backward-compatible.

### Data integrity rules

- Confirm before destructive delete if the original behavior requires it or if data cannot be restored.
- Restore defaults must restore the actual default dataset, not simply clear the list.
- Keep existing data migration compatibility.
- Do not create separate fake owner-only data that public pages do not consume.
- Ensure public routes update after a successful save/refresh.
- Keep validation and required fields.

## 8.7 Owner feedback and states

Every owner action should have:
- Loading state when persistence is asynchronous.
- Success confirmation.
- Clear error state.
- Disabled state while saving if duplicate submissions are possible.
- Empty state when no entries exist.
- Accessible labels and keyboard support.

---

# 9. Pixelated Earth footer frame

The Earth is the signature visual requested from CartoonUI. Add it to the public site near the footer without changing the original contact/footer functionality.

Composition:
- Dark grid background.
- Thin lime horizontal divider.
- Small mono label such as `GLOBAL SYSTEMS / CONNECTED`.
- Large original pixel-art Earth rising from the bottom, partially cropped.
- Earth palette: teal/blue ocean, lime/green continents, muted sand highlights and dark pixel shadows.
- No animal/ape imagery.
- Use an original asset or a carefully implemented SVG/canvas visual.
- Do not use a generic emoji or stock glossy globe.

The Earth is decorative; all footer links and content must remain accessible and clickable. Use `aria-hidden="true"` if purely decorative. On mobile, scale and crop without horizontal overflow.

---

# 10. Functionality mapping table

| Existing capability | Must remain | New UI treatment |
|---|---:|---|
| Header navigation | Yes | Pixel-style dark sticky header |
| Route navigation/deep links | Yes | Same routes, new shell |
| Floating quick-nav rail | Yes | Pixel icon rail / mobile dock |
| Home hero and CV CTA | Yes | Pixel billboard hero |
| About content and fact tiles | Yes | Grid-based editorial layout |
| Project previews and Open links | Yes | Modular pixel-bordered cards |
| Skills groups and level labels | Yes | Capability grid |
| Achievement cards | Yes | Achievement log |
| Certificate cards and links | Yes | Credential archive |
| Notes cards/attachments | Yes | Engineering notes |
| Blog list/empty state | Yes | Field-notes layout |
| Contact/social links | Yes | Pixel contact grid |
| CV registration | Yes | Restyled accessible form |
| Six-digit email verification | Yes | Same actual verification logic |
| CV unlock/download | Yes | Same protected access logic |
| Owner mode access/exit | Yes | Redesigned owner shell |
| Edit About and save | Yes | Owner editor panel |
| CV/file upload | Yes | File management panel |
| Social link add/delete/restore | Yes | Social manager |
| Section content add/delete/restore | Yes | CRUD manager |
| Persistence | Yes | Same storage/backend |
| Pixelated Earth frame | New | Footer signature visual |
| Ape/monkey/NFT visuals | No | Remove entirely |

---

# 11. Responsive behavior

### Desktop (≥1200px)
- Main content max-width around 1240px.
- Full grid background.
- Header navigation visible.
- Floating quick-nav rail visible.
- Project and capability grids use 3 columns where content supports it.
- Owner Studio can use a sidebar + editor layout.
- Earth frame large and partially cropped.

### Tablet (768–1199px)
- Main content width `calc(100% - 64px)`.
- Reduce pixel display sizes.
- Project grids use 2 columns.
- Owner sidebar may collapse to horizontal tabs.
- Keep header actions accessible.

### Mobile (<768px)
- Page padding 18–22px.
- Header uses a menu.
- Floating rail becomes bottom dock or collapsible menu.
- Content grids become one column or two narrow columns where readable.
- Owner controls stack vertically.
- Forms are full-width.
- Tables/lists must wrap or use bounded horizontal scrolling.
- Earth can be oversized/cropped, but page must not horizontally scroll.
- Touch targets should be around 44px minimum.

---

# 12. Accessibility and quality

- Semantic landmarks and correct heading order.
- One `h1` per route.
- All navigation and owner controls keyboard accessible.
- Visible focus indicators.
- Accessible labels for icon-only controls.
- Error messages connected to form fields.
- Do not communicate status by color alone.
- Contrast must remain readable against the dark grid.
- Respect `prefers-reduced-motion`.
- Avoid strobe/flicker effects.
- Do not let decorative Earth or pixel effects block screen readers.
- Keep forms usable at 200% zoom.

---

# 13. Technical implementation rules

Before changing code:

1. Inspect the complete repository.
2. Identify framework, package manager, routing, state management and styling system.
3. Identify all public routes and route guards.
4. Identify the real owner data model and persistence layer.
5. Trace CV registration from form submission to email delivery, verification and final file access.
6. Trace owner edit operations to their storage and public rendering.
7. Identify assets and existing project/certificate/notes links.
8. Run the existing app and capture baseline behavior before redesign.

Then implement the new visual system without rewriting working domain logic.

### Preserve existing data contracts

- Do not rename API fields casually.
- Do not change localStorage/sessionStorage keys without a migration.
- Do not change database schema unless necessary and explicitly handled.
- Do not remove routes or query parameters.
- Do not break email verification payloads.
- Do not change file upload handling without preserving compatibility.
- Do not introduce a new backend if the current implementation does not need one.

### Component organization

Adapt to the current codebase. If no suitable structure exists, a possible organization is:

```text
src/
  components/
    shell/
      PublicHeader
      MobileNavigation
      QuickNavRail
      PublicFooter
      EarthFooterFrame
    home/
      Hero
      AboutPreview
      ProjectsPreview
      SkillsPreview
      AchievementsPreview
      CertificatesPreview
      NotesPreview
      BlogPreview
      ContactPreview
    portfolio/
      AboutPage
      ProjectsPage
      SkillsPage
      AchievementsPage
      CertificatesPage
      NotesPage
      BlogPage
      ContactSection
    resume/
      ResumeGatePage
      RegistrationForm
      VerificationForm
      CVDownloadState
    owner/
      OwnerShell
      OwnerNavigation
      AboutEditor
      CVFileManager
      SocialLinksManager
      ProjectsManager
      SkillsManager
      AchievementsManager
      CertificatesManager
      NotesManager
      BlogManager
      SectionsManager
    ui/
      PixelButton
      PixelPanel
      SectionHeading
      StatusLabel
      FormField
      EmptyState
  styles/
    tokens.css
    global.css
    pixel-grid.css
    motion.css
```

Do not create duplicate components if equivalent ones already exist.

---

# 14. Data and content rules

- Preserve the current real portfolio content and ordering.
- Keep all existing project, skill, achievement, certificate, note, blog and contact records.
- Keep exact URLs and attachment references.
- Keep the existing About copy unless the owner separately requests a rewrite.
- Do not invent projects, achievements, certificates, blog posts or employment.
- Do not make empty sections appear populated with fake content.
- Do not fabricate metrics or GitHub contribution counts.
- Keep content editable through Owner Studio if it is currently editable.
- Public display and Owner Studio must use the same source of truth.

---

# 15. Testing and acceptance criteria

## Functional regression
- [ ] All existing routes load directly.
- [ ] Header links navigate to correct routes.
- [ ] Browser refresh/back/forward work.
- [ ] Quick-nav icons go to the correct destinations.
- [ ] All project links still work.
- [ ] All certificate links/attachments still work.
- [ ] Notes links/attachments still work.
- [ ] Contact links and email actions still work.
- [ ] Blog empty state/posts behave as before.
- [ ] CV registration submits to the existing service.
- [ ] Email verification remains real and works.
- [ ] Invalid/expired verification states work as before.
- [ ] Verified CV access works.
- [ ] Owner access and exit behavior remain intact.
- [ ] About edits save and update public content.
- [ ] File upload/replace/delete works.
- [ ] Social links can be added/deleted/restored.
- [ ] Projects, skills, achievements, certificates and notes CRUD still works.
- [ ] Restore defaults restores the correct original data.
- [ ] Existing persistence survives reloads as expected.

## Visual
- [ ] CartoonUI black grid system is applied consistently.
- [ ] Lime and purple accents are used with restraint.
- [ ] Pixel display font is limited to short headings.
- [ ] Body copy remains readable.
- [ ] Cards, forms and owner panels use the new visual language.
- [ ] Pixelated Earth footer frame is present.
- [ ] No monkey, ape, gorilla, animal mascot or NFT character remains.
- [ ] Mobile, tablet and desktop layouts are polished.

## Engineering
- [ ] No broken routes.
- [ ] No broken assets.
- [ ] No console errors.
- [ ] No horizontal overflow on mobile.
- [ ] No secrets exposed in frontend bundles.
- [ ] Existing storage/API contracts preserved.
- [ ] Lint, typecheck, tests and production build pass.
- [ ] Accessibility and reduced-motion behavior verified.

---

# 16. Coding-agent execution plan

Work in these phases. Keep the application functional after every phase.

## Phase 1 — Full audit (no redesign yet)
- Inspect the repository and live-site implementation.
- Map all routes, components, data models, owner actions and persistence.
- Trace the CV registration/verification/download flow end-to-end.
- Identify the quick-nav behavior.
- Identify all current data and assets.
- Run the baseline application and tests.
- Return a concise architecture/functionality map and list of risks.
- Do not modify files until the audit is complete.

## Phase 2 — Visual foundation
- Add CartoonUI color, font, grid and pixel design tokens.
- Implement the shared public shell, header, quick-nav and responsive menu.
- Keep existing routes and interactions operational.
- Do not change data models or CV logic.

## Phase 3 — Public portfolio pages
- Restyle Home, About, Projects, Skills, Achievements, Certificates, Notes and Blog.
- Preserve all real content, links, ordering and empty states.
- Implement the Earth footer frame.
- Verify each route and responsive layout.

## Phase 4 — CV gate and contact
- Restyle Contact and the CV registration/verification pages.
- Preserve existing email delivery, verification, security, storage and CV download logic.
- Test all success/error states.

## Phase 5 — Owner Studio
- Restyle the Owner Studio into a pixel-inspired admin workspace.
- Preserve all existing edit, upload, add, delete, restore and persistence operations.
- Test that owner changes appear on public pages after save/reload.

## Phase 6 — Regression and polish
- Test every route and user journey.
- Check responsive layouts, accessibility, keyboard navigation and reduced motion.
- Run lint/typecheck/tests/build.
- Fix all regressions.
- Provide a final report listing files changed, functionality verified, tests run, known limitations and any owner input still needed.

**Never sacrifice functionality to achieve a visual match.** The finished product must behave like the existing Vedang portfolio and look like the CartoonUI design system.
