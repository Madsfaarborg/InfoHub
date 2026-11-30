# InfoHub design direction

InfoHub should feel calm and useful within seconds. **Empty space is part of the interface:** it separates decisions, gives explanations room, and lets one important action stand out.

## Five-line direction

- **Product:** Help MSP colleagues choose an AI model and thinking setting for their current work.
- **Character:** Calm, precise, approachable.
- **World:** An editorial model guide with ivory surfaces, deep teal, and a chartreuse accent. Optical glass illustrates the choices a visitor makes.
- **Moments:** The recommended model/settings combination and a readable cost-versus-quality plot.
- **Signature:** A consistent “Start here → Step up when…” explanation showing the smallest sufficient choice.

## Color and type

| Role | Color | Use |
| --- | --- | --- |
| Ivory | #F5F6EF | Page background |
| Deep teal | #102824 | Hero, brand mark, and recommended model surface |
| Forest | #215D49 | Links, focus rings, and controls on light surfaces |
| Chartreuse | #D8F976 | Main hero action and focus rings on dark surfaces |

Use the shared CSS tokens for secondary text, dividers, and notices. Keep chart colors consistent by provider and pair them with labels.

Use the platform system font stack with a sans-serif fallback. Georgia italic is reserved for the hero’s emphasis. Body text starts at 16 px with a comfortable line height; metadata can be 13–14 px. Use mainly weights 400 and 500, with 600 sparingly. Tabular numerals help price and benchmark alignment. Sentence case throughout.

## Whitespace and density

- Use the wide homepage artwork to introduce the guide. Keep the picker and editorial content within the same reading width as the working pages.
- Desktop page gutters: 48–64 px where space permits. Mobile gutters: 20–24 px.
- Use generous spacing between homepage sections and closer spacing between controls that belong together.
- Within result cards: 24–32 px padding; between separate thoughts: 12–16 px.
- Keep explanation lines around 55–70 characters. Do not stretch short text across a wide display.
- Prefer fewer visible items over smaller text. Show three news items on the homepage; the News page carries the rest.
- Do not fill gaps with badges, icons, sparklines, statistics, or decorative cards.
- Preserve useful whitespace at every screen size. It must not become clipped controls, tiny text, or a giant empty hero that hides the product.

Use a 4 px spacing scale expressed in relative units where it supports text resizing. Cards and controls use consistent radii: approximately 16 px for cards and 8 px for controls.

## Homepage composition

Lead with a short introduction and visual. The primary action scrolls to the Model picker, where visitors can describe work, try an example, or pick a category. Move focus to the recommendation heading after submission and keep refinement next to the results. The next section links to the catalog, personalities, and comparisons. End with the three latest news items.

Generate dedicated artwork for the opening and research sections. Serve the images locally as WebP and keep decorative images out of the accessible name of each section.

## Recommendation composition

Show one clear recommendation first, with up to two alternatives nearby or below. On mobile, stack in recommendation order. Three comparable price bands may share a row, but the entire application should not become repeated identical cards.

Each card can use these five short content lines:

1. Best for a specific scope of work.
2. A realistic example of that work.
3. The thinking setting and why it is sufficient.
4. What this choice struggles with or needs from the prompt.
5. When paying for the next band is justified.

Example editorial pattern, not a real model endorsement:

> Everyday · routine scripting
>
> Use for a small script with clear inputs and expected output
>
> Example: convert a sanitized inventory export into a summary
>
> Start with the least intensive supported setting that passed this task type
>
> Step up for unclear failures, multiple interacting systems, or repeated unsuccessful attempts

Use the real model name and verified setting when data is available. Put longer notes and sources behind “Why this choice?” rather than forcing them into the main card.

## Navigation and interactions

Use a floating, translucent navigation bar with a solid background fallback. Give all five working areas direct navigation links and use an accessible menu on narrow screens.

Give input labels, selected states, empty results, loading states, and recoverable errors the same care as the ideal screen. Do not conceal essential content behind hover.

Respond immediately to presses. Keep keyboard interactions instant and ordinary transitions short, typically 120–200 ms. Animate opacity or transform only where it clarifies a change. No card hover scaling, continuous decorative movement, staggered card entrances on every search, or animated chart axes.

Reduced-motion users receive static transitions or brief fades. Respect text zoom and high contrast. Target at least 44 px touch areas for primary controls, even when their visible icon is smaller.

For charts, selected data gets the accent; the rest stays neutral. Use labels and point shapes where needed to distinguish providers. Match exact units and provide an accessible table.

## Applying the requested skills

1. Read [apple-design](../.agents/skills/apple-design/SKILL.md) for predictability, feedback, typography, and accessible interaction.
2. Read [emil-design-eng](../.agents/skills/emil-design-eng/SKILL.md) while implementing controls, menus, and transitions.
3. Use [unslop](../.agents/skills/unslop/SKILL.md) to audit the working screens in this order: spacing, color, icons, copy, type, layout, details, visuals, motion.
4. Validate the result visually and with real task content, long model names, missing prices, and narrow screens.

Use glass for navigation and solid surfaces for reading, comparisons, and forms.

Upstream source versions and attribution are recorded in the repository's third-party notices. Optional skills referenced by upstream documents are not all installed; fetch and read a relevant one only when an implementation task needs it.


## Motion

Use motion to clarify a change of context or acknowledge a control. Keep everyday feedback short (120–200 ms), reserve longer transitions for occasional composition changes, and preserve keyboard immediacy and the user's reduced-motion preference. Do not animate model scores, prices or evidence as if the data itself were changing. The full page-by-page research and implementation plan is in `MOTION_PLAN.md`.

## Visual redesign — November 2026

The guided homepage opens with original artwork, then embeds the production picker in a light panel. The standalone picker switches to a compact working layout when it shows results. Both surfaces use the same recommendation presentation, refinement panel, and setup actions.

Model discovery uses a metric selector and expandable rows on narrow screens, preserving each available benchmark and a link to the full model profile. The comparison controls use an expandable model picker. Personality profiles expose provider jump links and a methodology disclosure. The first filtered news item receives a larger editorial heading.

Maintain visible source and effort labels, retain keyboard and reduced-motion behavior, and verify contrast and full flows at desktop and mobile sizes before release.
