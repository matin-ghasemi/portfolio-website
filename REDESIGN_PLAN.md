# Personal Website — Design & Development Refinement Plan

## 1. Project objective

Refine the existing personal website into a distinctive, professional, research-oriented portfolio that communicates my background, research interests, technical abilities and individual contributions.

The website should primarily serve:

- PhD supervisors and academic researchers.
- Potential research collaborators.
- AI and machine learning professionals.
- Technical recruiters.

The desired design direction is a **Scientific Editorial Portfolio**: a combination of an academic personal website, a scientific publication and a technical engineering portfolio.

The website should feel intentionally designed around an individual, rather than generated from a generic portfolio template.

## 2. Design principles

All changes should follow these principles:

- Academic, but not boring.
- Minimal, but not empty.
- Professional, but not impersonal.
- Technical, but accessible.
- Visually distinctive, without unnecessary decoration.
- Content-driven rather than component-driven.

Use authentic research figures, technical diagrams, experiments and project results to establish visual identity.

Different types of content should receive different visual treatments. Avoid forcing every section into the same reusable layout simply for consistency.

## 3. Project constraints

Preserve the following existing characteristics:

- Serif headings and sans-serif body typography.
- Dark and light theme support.
- Muted and restrained color palette.
- Simple navigation.
- Central page container.
- Separate Research, Projects and Background pages.
- Dedicated research and project detail pages.
- Existing content-management architecture where practical.
- Support for structured technical content, including tables, figures and code blocks.

Avoid:

- Excessive cards and rounded containers.
- Decorative gradients and glowing effects.
- Glassmorphism.
- Unnecessary animations.
- Oversized marketing-style hero sections.
- Generic illustrations and AI-generated decorative imagery.
- Skill proficiency bars.
- Unnecessary icons and badges.
- Introducing dependencies without a clear benefit.

Do not invent personal information, publications, research findings or professional achievements. Existing draft content can remain during development but must not be published as verified information.

---

# Phase 1 — Review and refine the design system

## 1.1 Audit the existing implementation

Before making changes, review:

- Project architecture.
- Existing components and layouts.
- Global styles and design tokens.
- Typography configuration.
- Theme implementation.
- Content schemas.
- Responsive behavior.
- Reusable components.
- Unused or duplicated code.

Identify which components should be preserved, refined, consolidated or removed.

Do not replace working components unnecessarily.

## 1.2 Refine the layout system

The current website has a consistent content container, but many sections occupy only the left portion of the available space.

Introduce three layout patterns.

### Standard page layout

Used for Home, Research, Projects and Background pages.

- Suggested maximum width: 1040–1120px.
- Consistent horizontal alignment.
- Responsive horizontal padding.
- Flexible internal grids.

### Reading layout

Used for long descriptions and article content.

- Maximum readable text width of approximately 65–75 characters.
- Comfortable line height.
- Consistent paragraph spacing.
- Avoid stretching long paragraphs across the entire page.

### Wide content layout

Used for scientific figures, tables, technical diagrams and featured projects.

- Allow content to extend beyond the normal reading width.
- Maintain alignment with the main page container.
- Support responsive sizing.

The goal is to create different content widths intentionally rather than leaving large areas of the page unintentionally empty.

## 1.3 Refine typography

Preserve the existing font combination unless there is a specific readability or technical problem.

Establish a consistent typography scale:

| Element            | Suggested desktop size |
| ------------------ | ---------------------- |
| Homepage name      | 48–56px                |
| Page title         | 42–48px                |
| Section heading    | 28–32px                |
| Subsection heading | 22–26px                |
| Entry title        | 20–24px                |
| Body text          | 16px                   |
| Secondary text     | 14px                   |
| Metadata           | 12–13px                |
| Body line height   | 1.65–1.75              |

These values are starting points and should be adapted to the existing fonts.

Improve the distinction between page titles, section headings, project titles and supporting information.

Avoid using serif typography for every small heading or label.

## 1.4 Refine colors and visual hierarchy

Preserve the current warm white, charcoal and muted teal aesthetic.

Define semantic color tokens for:

- Page background.
- Elevated background.
- Primary text.
- Secondary text.
- Muted text.
- Accent color.
- Borders.
- Interactive states.
- Code blocks.
- Figure backgrounds.

Use the accent color selectively for active navigation, meaningful links, selected filters and important actions.

Ensure secondary text remains readable in both themes.

## 1.5 Refine spacing

Establish consistent spacing tokens instead of applying arbitrary margins throughout the project.

Suggested spacing scale:

- 4px: minor inline spacing.
- 8px: related elements.
- 12px: metadata and labels.
- 16px: content groups.
- 24px: subsection spacing.
- 32px: larger content groups.
- 48px: related sections.
- 64px: major sections.
- 80px: major page transitions when necessary.

Reduce excessive whitespace between small sections while preserving generous spacing around important content.

## 1.6 Reduce visual repetition

The current design uses horizontal borders for almost every section and entry.

Refine this approach:

- Keep borders where they separate related entries.
- Use whitespace to distinguish independent sections.
- Use typography to establish hierarchy.
- Introduce asymmetric layouts for selected content.
- Avoid wrapping every section in a card.

### Acceptance criteria

- All pages share a consistent design system.
- Different content types have appropriate layouts.
- Typography has a clear visual hierarchy.
- Both themes remain readable and consistent.
- The website feels less repetitive without becoming visually complicated.

---

# Phase 2 — Refine the global website structure

## 2.1 Navigation

Preserve the existing navigation structure:

- Home
- Research
- Projects
- Background
- CV

Keep the navigation minimal and compact.

Improvements:

- Clearly distinguish the active page.
- Maintain visible keyboard focus states.
- Improve mobile navigation.
- Ensure the theme switcher has an accessible label.
- Remove sample labels from production navigation.
- Make the CV link easy to identify.

Avoid adding additional navigation items unless they represent genuinely important content.

## 2.2 Footer

Keep the footer simple and informational.

Include relevant verified links:

- Email.
- GitHub.
- LinkedIn.
- Google Scholar, if available.
- ORCID, if available.
- Download CV.

Group links logically and avoid adding unnecessary promotional text.

## 2.3 Shared components

Review the shared component architecture.

Potential reusable components include:

- PageHeader
- SectionHeader
- ContentContainer
- ReadingContainer
- FeaturedWork
- ProjectEntry
- PublicationEntry
- ExperienceEntry
- EducationEntry
- ScientificFigure
- MetadataGroup
- TableOfContents
- RelatedWork
- ExternalLinks
- TagFilter
- EmptyState

These are conceptual component names, not mandatory replacements for the existing implementation.

Share underlying styles and primitives, but allow different content types to have different compositions.

---

# Phase 3 — Refine the homepage

## 3.1 Homepage objective

Within the first few seconds, visitors should understand:

- Who I am.
- What my background is.
- What scientific questions interest me.
- What I have worked on.
- Where they can learn more or contact me.

The homepage should establish a personal identity rather than summarize every section of the website.

## 3.2 Redesign the introduction section

Use a two-column desktop layout:

**Left column:**

- Name.
- Professional identity.
- Concise research-oriented introduction.
- Primary and secondary actions.
- Contact and academic profile links.

**Right column:**

- Personal portrait.
- Optional brief contextual information, only if useful.

Increase the visual presence of the portrait slightly while keeping it professional.

The introduction should communicate a specific intellectual direction rather than relying on generic professional descriptions.

An example positioning statement:

“Exploring biological systems through machine learning.”

Supporting text should explain my background in AI engineering and bioinformatics, along with my research ambitions.

Avoid repeating the same information immediately below the introduction.

## 3.3 Establish action hierarchy

Primary actions:

- Explore research.
- Download CV.

Secondary actions:

- Email.
- GitHub.
- LinkedIn.
- Academic profiles.

The primary actions should be more visually prominent than secondary links, without introducing oversized marketing-style buttons.

## 3.4 Introduce featured research

Create a dedicated featured research section immediately after the introduction.

This should highlight one important research project, preferably my master's thesis or another representative scientific investigation.

Include:

- Research title.
- Authentic scientific figure.
- Research question.
- Brief explanation of the approach.
- Key finding, when verified.
- Link to the research detail page.

Use a two-column or asymmetric editorial layout.

The featured research should have greater visual prominence than ordinary project entries.

Do not fabricate research figures or findings. If authentic content is unavailable, the component should support a text-only layout.

## 3.5 Refine research interests

Replace the existing repetitive Interests and Background section with a more focused research interests section.

Each research interest should contain:

- A concise title.
- A specific question or problem.
- An optional link to related research.

Avoid displaying broad skill categories without explaining why they matter.

## 3.6 Refine selected projects

Display two or three representative technical projects.

Each entry should contain:

- Project title.
- Brief problem description.
- Individual contribution or outcome.
- Relevant technologies.
- Project detail link.

Include a meaningful figure or screenshot where appropriate, but do not require imagery for every project.

## 3.7 Final homepage structure

1. Introduction and portrait.
2. Featured research.
3. Research interests.
4. Selected technical projects.
5. Footer and contact links.

### Acceptance criteria

- The homepage clearly communicates my identity.
- Research is the main focal point after the introduction.
- Repeated education and professional information is reduced.
- Important actions are easy to discover.
- The homepage contains more than one visual composition.
- The layout works well without any decorative imagery.

---

# Phase 4 — Refine the Research page

## 4.1 Research page objective

Communicate my scientific interests, experience, research capabilities and intellectual development.

The page should feel like a researcher's personal academic space rather than a database of publications.

## 4.2 Research introduction

Provide a concise research statement explaining:

- The scientific problems I am interested in.
- Why these problems matter.
- The computational methods I want to explore.
- How my background relates to these interests.

Keep the statement personal and specific.

Avoid repeating the homepage introduction verbatim.

## 4.3 Research interests

Present research interests as specific scientific directions rather than only broad academic fields.

Potential areas, subject to content verification:

- Representation learning for biological data.
- Machine learning for biological systems.
- Integration of heterogeneous biological data.
- Biological interpretability of machine learning models.
- Model evaluation and generalization.

Each research interest should have a short explanation.

Related work can be linked when available.

## 4.4 Featured research and thesis

Create a dedicated visual treatment for major research work.

Include:

- Research title.
- Research type.
- Institution or laboratory, when relevant.
- Research period.
- Scientific question.
- Methods.
- Key findings.
- Scientific figure.
- Links to the detailed research page and available resources.

A thesis should not be visually indistinguishable from a small personal project.

## 4.5 Publications

Use a compact academic citation-style layout.

Each publication should support:

- Publication title.
- Authors.
- Publication venue.
- Publication year.
- Publication type.
- DOI or paper link.
- Code and supplementary material, when available.
- Publication status.

Visually distinguish my name within the author list.

Clearly distinguish published papers, preprints, manuscripts and other research outputs.

Avoid presenting draft or illustrative publications as actual academic achievements.

## 4.6 Research experience

Present academic and research positions with:

- Position title.
- Institution or research group.
- Time period.
- Research responsibilities.
- Individual contributions.
- Related publications or projects.

Maintain connections between research experience and the work produced during that experience.

## 4.7 Research page structure

1. Research statement.
2. Research interests.
3. Featured research and thesis.
4. Publications.
5. Research experience.
6. Additional research work, if available.

If publications become the strongest part of the academic profile, they can be moved higher.

### Acceptance criteria

- Research interests are specific and meaningful.
- Major research work receives appropriate visual prominence.
- Publications use a recognizable academic format.
- Visitors can navigate between related research, experience and publications.
- Empty or unpublished sections do not create misleading content.

---

# Phase 5 — Refine the Projects page

## 5.1 Projects page objective

Demonstrate technical expertise through actual implementations, engineering decisions and individual contributions.

The page should communicate what I can build, not simply which technologies I know.

## 5.2 Introduce visual hierarchy between projects

Support two primary project presentations.

### Featured project

Used for important or technically substantial projects.

Include:

- Project title.
- Meaningful cover image, screenshot or architecture diagram.
- Problem statement.
- Individual contribution.
- Outcome.
- Technologies.
- Case study link.

### Standard project entry

Used for smaller projects and experiments.

Include:

- Project title.
- Short description.
- Date or period.
- Relevant technologies.
- Repository or detail link.

Do not assign equal visual prominence to every project.

## 5.3 Support optional project visuals

Project visuals can include:

- Application screenshots.
- System architecture diagrams.
- Data processing workflows.
- Model architecture.
- Evaluation charts.
- Experimental results.

Only include visuals that communicate something meaningful about the project.

Projects without suitable visuals should use a well-designed text-only presentation rather than generic placeholder images.

## 5.4 Refine filtering

Preserve the existing tag-filtering capability.

However:

- Hide filters when there are too few projects to justify them.
- Use meaningful categories.
- Avoid displaying redundant tags.
- Provide clear selected and hover states.
- Ensure filters are keyboard accessible.

A reasonable starting point is to display filtering when there are at least six published projects, provided the categories are useful.

## 5.5 Improve project descriptions

Project descriptions should answer:

1. What problem was being solved?
2. What was my contribution?
3. What was the technical approach?
4. What was the outcome?

Avoid descriptions that consist primarily of technology names or generic statements.

## 5.6 Projects page structure

1. Page introduction.
2. Featured project or projects.
3. Project filtering, when useful.
4. Remaining project entries.
5. GitHub and related resources.

### Acceptance criteria

- Important projects receive more visual prominence.
- Projects communicate engineering contributions.
- Images and diagrams provide meaningful information.
- Filtering does not introduce unnecessary complexity.
- Text-only projects remain visually complete.

---

# Phase 6 — Refine the Background page

## 6.1 Background page objective

Provide an organized overview of academic qualifications, professional history and technical capabilities.

The page should complement the CV without simply reproducing its entire contents.

## 6.2 Reorder sections

Recommended section order:

1. Education.
2. Professional experience.
3. Teaching and volunteering.
4. Technical and research skills.
5. Awards and honors.
6. Certifications.

Prioritize academic qualifications and substantial experience over general skill lists.

## 6.3 Education

Each education entry should include:

- Degree.
- Field of study.
- Institution.
- Study period.
- Thesis title, when relevant.
- Supervisor, when appropriate.
- Relevant academic achievements.

Provide links to related thesis research rather than duplicating the full research description.

## 6.4 Experience

Each experience entry should include:

- Position title.
- Organization.
- Employment period.
- Short role description.
- Important contributions or achievements.
- Related projects, when available.

Introduce a compact timeline-style layout if it improves chronological readability.

Avoid hiding important professional experience behind expandable controls.

## 6.5 Skills

Replace role-based skill categories such as Developer, Researcher and Personal with capability-based categories.

Potential categories:

- Programming.
- Machine Learning and AI.
- Bioinformatics.
- Data Analysis.
- Software Engineering.
- Research Methods.
- Product and Collaboration.

Only include verified skills.

Use compact grouped text rather than individual cards, logos or proficiency indicators.

## 6.6 Awards and certifications

Keep these sections compact.

Each entry can include:

- Title.
- Issuing organization.
- Date.
- Relevant description.
- Verification link, if available.

Avoid giving minor certificates the same visual importance as major academic awards or professional experience.

## 6.7 CV access

Provide a clearly visible CV download link near the page introduction.

Avoid requiring visitors to scroll through the entire page to access it.

### Acceptance criteria

- The most important qualifications appear first.
- Professional and academic experiences are easy to scan.
- Skills are logically categorized.
- Minor entries occupy less visual space.
- The page remains concise and professional.

---

# Phase 7 — Refine research and project detail pages

## 7.1 Detail page objective

Turn individual detail pages into meaningful scientific articles and technical case studies.

They should demonstrate the reasoning, methods, decisions and results behind the work.

## 7.2 Improve the article header

Support the following elements:

- Back navigation.
- Content type.
- Title.
- Concise summary.
- Date or period.
- Relevant categories.
- Primary resource links.
- Optional cover figure.

The title and summary should be the main visual focus.

Tags and metadata should remain secondary.

## 7.3 Introduce contextual metadata

Depending on the content type, support:

- Role.
- Team.
- Institution.
- Research supervisor.
- Time period.
- Technologies.
- Methods.
- Publication status.
- Repository.
- Paper.
- Dataset.
- Demo.

Do not display empty fields.

Present metadata compactly rather than creating a separate card for every property.

## 7.4 Improve article layout

On sufficiently wide desktop screens, support:

- Main article content.
- Optional sticky table of contents in a secondary column.

Keep article text within a comfortable reading width.

Allow scientific figures, tables and diagrams to use additional horizontal space where appropriate.

On mobile, move the table of contents above the article or use an accessible expandable control.

Only display a table of contents when the article is sufficiently long.

## 7.5 Research article structure

Recommended sections:

1. Overview.
2. Research question and motivation.
3. Background.
4. Data and methodology.
5. Experimental setup.
6. Results.
7. Discussion.
8. Limitations.
9. Individual contribution.
10. References and resources.

Not every article needs every section.

## 7.6 Engineering case study structure

Recommended sections:

1. Overview.
2. Problem and motivation.
3. Requirements or constraints.
4. Technical approach.
5. Architecture and implementation.
6. Individual contribution.
7. Technical challenges and decisions.
8. Results and outcomes.
9. Limitations and future improvements.
10. Repository and related resources.

The narrative should explain why specific decisions were made, not just describe the final implementation.

## 7.7 Scientific figures and technical content

Improve support for:

- Figures and captions.
- Responsive scientific diagrams.
- Evaluation charts.
- Comparison tables.
- Mathematical expressions, when required.
- Code blocks.
- References.
- External resources.

Figures should support descriptive alternative text.

Tables should remain readable on mobile screens.

Code blocks should support horizontal scrolling and optional copying.

Scientific figures should not be artificially recolored if doing so changes their scientific meaning.

## 7.8 Related work

At the end of a detail page, optionally show:

- Related research.
- Related publications.
- Related projects.
- Associated research or professional experience.

Only display genuinely relevant content.

### Acceptance criteria

- Detail pages feel like case studies or scientific articles.
- Long articles have useful navigation.
- Figures and results are easy to inspect.
- Individual contributions are clearly communicated.
- Research and engineering articles support different narrative structures.
- Short articles do not become unnecessarily complicated.

---

# Phase 8 — Establish personal visual identity

## 8.1 Personal identity through actual work

The website's distinctive visual identity should come primarily from my research and engineering activities.

Potential visual assets include:

- Thesis figures.
- Gene expression visualizations.
- Experimental results.
- Model architecture diagrams.
- Data processing workflows.
- Application screenshots.
- Scientific comparison charts.
- Research illustrations created for actual work.

Use assets that accurately represent completed or ongoing work.

Avoid generic DNA illustrations, decorative neural networks, meaningless heatmaps and stock technology imagery.

## 8.2 Create intentional visual compositions

Use different layouts for different purposes:

- Personal introduction: text and portrait.
- Featured research: text and scientific figure.
- Publications: compact academic citations.
- Experience: chronological entries.
- Projects: featured and standard presentations.
- Skills: compact grouped information.
- Research articles: editorial reading layout.

This variation should reduce the generic appearance without sacrificing consistency.

## 8.3 Interaction design

Keep interactions subtle.

Appropriate interactions include:

- Link hover states.
- Keyboard focus states.
- Theme switching.
- Project filtering.
- Expandable secondary information.
- Table-of-contents navigation.
- Figure enlargement, when useful.

Avoid scroll animations, parallax, animated backgrounds and excessive transitions.

Respect reduced-motion preferences.

### Acceptance criteria

- The website's identity is connected to its owner's work.
- Visual elements provide information rather than decoration.
- Different pages have recognizable individual purposes.
- The website does not resemble a generic startup landing page.

---

# Phase 9 — Refine the content architecture

## 9.1 Review content schemas

Evaluate whether the existing schemas support the new layouts without unnecessary duplication.

Potential additional fields:

| Field             | Purpose                                 |
| ----------------- | --------------------------------------- |
| featured          | Identify important research or projects |
| featuredOrder     | Control featured content ordering       |
| coverImage        | Optional representative visual          |
| coverImageAlt     | Accessible image description            |
| coverImageCaption | Scientific or technical context         |
| summary           | Concise listing-page description        |
| contribution      | Individual contribution                 |
| outcome           | Verified project or research outcome    |
| relatedWork       | Connect related content                 |
| status            | Control publication and draft state     |

Adapt these fields to the existing architecture rather than replacing the content system unnecessarily.

## 9.2 Maintain a single source of truth

Research and project entries displayed on the homepage should reference their original content rather than duplicate it.

Similarly:

- Research experience should reference related research.
- Publications should reference related projects where appropriate.
- Education should reference thesis work.
- Professional experience should reference associated technical projects.

Avoid maintaining the same information in several independent files.

## 9.3 Draft and production content

Maintain a development preview mechanism if needed.

Production behavior should ensure that:

- Draft entries are excluded from public listings.
- Draft detail pages are not publicly accessible unless intentionally shared through a protected preview mechanism.
- Fictional publications and placeholder achievements are excluded.
- Sample CV links are removed or replaced.
- Empty sections are hidden gracefully.
- Missing optional fields do not break layouts.

Do not force a content entry to include an image, outcome, publication or repository if one does not exist.

## 9.4 Content flexibility

The architecture should support:

- Research without a publication.
- Publications without a dedicated project page.
- Projects without images.
- Projects with multiple figures.
- Research with ongoing results.
- Confidential professional projects without source-code links.
- Different article lengths.

Avoid overengineering the system for hypothetical future requirements.

---

# Phase 10 — Responsive design and accessibility

## 10.1 Responsive design

Test the website at representative viewport widths:

- 360px.
- 390px.
- 768px.
- 1024px.
- 1440px.
- 1920px.

Pay particular attention to:

- Navigation.
- Portrait and introduction.
- Featured research.
- Project layouts.
- Long titles.
- Metadata.
- Tables and diagrams.
- Code blocks.
- Table of contents.
- Footer.

Multi-column layouts should collapse naturally on smaller screens.

Avoid unnecessary horizontal scrolling, except within content such as wide tables and code blocks.

## 10.2 Accessibility

Verify:

- Text contrast in both themes.
- Semantic heading hierarchy.
- Keyboard navigation.
- Visible focus indicators.
- Descriptive link labels.
- Alternative text for meaningful images.
- Accessible theme controls.
- Accessible filtering.
- Reduced-motion support.
- Semantic HTML.
- Screen-reader compatibility.

Target WCAG 2.2 AA accessibility.

Do not assume accessibility compliance without testing.

## 10.3 Theme consistency

Test every component in light and dark modes.

In particular, verify:

- Scientific figures.
- Tables.
- Code blocks.
- Borders.
- Metadata.
- Accent colors.
- Interactive elements.

Preserve system theme detection and user theme preferences.

---

# Phase 11 — SEO, performance and production readiness

## 11.1 SEO

Configure appropriate:

- Unique page titles.
- Page descriptions.
- Canonical URLs.
- Open Graph metadata.
- Social sharing images.
- Sitemap.
- Robots configuration.
- Structured data where appropriate.

Consider Person and relevant scholarly or creative-work structured data for verified information.

Each published research or project detail page should have meaningful independent metadata.

Draft pages must not appear in the production sitemap.

## 11.2 Performance

Review:

- Image optimization.
- Font loading.
- Client-side JavaScript.
- Unnecessary dependencies.
- Bundle size.
- Layout shifts.
- Rendering behavior.

Prefer static or server-rendered content when interactivity is unnecessary.

Avoid turning entire pages into client components simply to support small interactive elements.

## 11.3 Production validation

Before publishing:

- Remove development-only indicators from the production experience.
- Remove placeholder information.
- Verify all external links.
- Verify CV downloads.
- Validate navigation and routing.
- Check browser console errors.
- Test the production build.
- Verify mobile layouts.
- Test both themes.
- Check accessibility and performance.

Use Lighthouse and appropriate accessibility testing tools as diagnostics rather than relying only on their numerical scores.

---

# Phase 12 — Implementation workflow

Implement the refinement incrementally rather than modifying the entire website in one operation.

For each phase:

1. Review the relevant existing implementation.
2. Identify affected components and files.
3. Explain the proposed changes.
4. Preserve working functionality.
5. Implement the smallest coherent improvement.
6. Review desktop and mobile layouts.
7. Test light and dark themes.
8. Run relevant linting, type checking and build commands.
9. Remove files or code made unnecessary by the changes.
10. Create a descriptive Git commit after successful validation.

Do not proceed to unrelated phases while the current phase has unresolved regressions.

Avoid introducing new architectural abstractions unless they solve an actual problem.

## Suggested Git commit sequence

- `refactor: refine layout and design tokens`
- `refactor: improve shared typography and spacing`
- `feat: refine navigation and global layout`
- `feat: redesign homepage content hierarchy`
- `feat: introduce featured research presentation`
- `feat: refine research page layout`
- `feat: improve project presentation and filtering`
- `feat: restructure academic and professional background`
- `feat: enhance research and project detail pages`
- `refactor: improve content schema and related work`
- `fix: improve responsive layouts and accessibility`
- `feat: enhance SEO and production readiness`
- `chore: remove unused code and development placeholders`

Adapt commit boundaries to the actual changes.

---

# Final definition of done

The refinement is complete when:

- The website communicates a coherent personal and scientific identity.
- Visitors can quickly understand my background and research direction.
- Important research and projects receive appropriate visual emphasis.
- Different content types have distinct but consistent layouts.
- The visual design is minimalist without being repetitive.
- Authentic scientific and technical work establishes the website's visual identity.
- Research and project detail pages demonstrate meaningful individual contributions.
- All pages work across desktop, tablet and mobile devices.
- Both themes are visually consistent.
- Public content is verified and free from misleading placeholders.
- Navigation, accessibility, SEO and performance have been tested.
- The codebase remains maintainable, modular and free from unnecessary complexity.

The final result should feel like a carefully curated personal academic and engineering website, not a generic portfolio template.
