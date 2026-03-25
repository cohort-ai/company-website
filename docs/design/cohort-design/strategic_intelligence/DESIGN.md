```markdown
# Design System Strategy: The Editorial Strategist

This design system is engineered for **Cohort**, a top-tier AI consultancy. It moves away from the "SaaS-template" look, instead drawing inspiration from high-end editorial broadsheets and the heritage of elite management firms. The goal is to convey deep intelligence, enterprise stability, and the sharp edge of modern technology without relying on tired industry tropes.

---

## 1. Creative North Star: "The Editorial Strategist"
The design system is built on the concept of **The Editorial Strategist**. Imagine a premium physical journal merged with a high-performance data terminal. We achieve this through:
*   **Intentional Asymmetry:** Breaking the 12-column grid to create focus and visual tension.
*   **Atmospheric Depth:** Using tonal layers rather than lines to define space.
*   **Authority in Contrast:** Pairing a refined Serif (Newsreader) with a functional Sans (Inter) to balance heritage with innovation.

---

## 2. Color & Tonal Architecture
The palette avoids the "generic purple" of the AI world, opting for deep charcoals, slates, and a "Precision Green" accent.

### Surface Hierarchy & Nesting
To achieve a premium feel, we prohibit traditional 1px solid borders for sectioning. 
*   **The "No-Line" Rule:** Boundaries must be defined solely through background color shifts.
*   **Layering:** Treat the interface as stacked sheets of fine paper. Use `surface_container_low` for the main canvas, and `surface_container_high` for elevated cards. 
*   **Glassmorphism:** For floating navigation or modals, use `surface` with 80% opacity and a `20px` backdrop-blur. This ensures the AI's "fluidity" is felt without sacrificing legibility.

### Signature Textures
Avoid flat primary colors for large CTAs. Use a subtle gradient transition from `primary_container` (#2563eb) to `primary` (#b4c5ff) at a 135-degree angle to provide a "metallic" sheen that feels expensive and intentional.

---

## 3. Typography: The Voice of Authority
Typography is our primary tool for conveying prestige. 

*   **Display & Headlines (Newsreader):** Use `display-lg` through `headline-sm` for all high-level messaging. The serif represents the "McKinsey" heritage—established, wise, and confident. Keep letter-spacing tight (-0.02em).
*   **Body & Utility (Inter):** All functional data, labels, and body copy use Inter. This provides the "Modern AI" counter-balance—clear, neutral, and efficient.
*   **Scale Contrast:** Don't be afraid of the gap. A `display-lg` headline sitting next to a `label-md` creates a sophisticated, editorial hierarchy that feels curated rather than templated.

---

## 4. Elevation & Depth
Depth is achieved through **Tonal Layering** rather than traditional structural shadows.

*   **Ambient Shadows:** If a card must "float," use a shadow that mimics natural light. Color the shadow with a 10% opacity version of `on_surface` (#e5e2e3) and a blur radius of at least `32px`.
*   **The Layering Principle:** 
    *   Base: `surface` (#131314)
    *   Section: `surface_container_low` (#1b1b1c)
    *   Component: `surface_container_high` (#2a2a2b)
*   **The "Ghost Border" Fallback:** If a border is required for accessibility, use the `outline_variant` token at **15% opacity**. It should be felt, not seen.

---

## 5. Components

### Buttons: The "Precision" Element
*   **Primary:** Sharp `sm` (0.125rem) roundedness. Background uses the `secondary` (#4bdeac) to `secondary_container` (#04b98a) gradient. This "Precision Green" is reserved for the final point of action.
*   **Tertiary:** No background, `label-md` typography in `on_surface`, with a `2px` underline that appears only on hover.

### Cards & Lists: No-Border Philosophy
*   **Rule:** Forbid the use of divider lines. 
*   **Separation:** Use the `Spacing Scale (8 - 2.75rem)` to create breathing room between list items. If separation is visually required, use a 1px tall block of `surface_variant` (#353436) that does not span the full width of the container.

### Input Fields
*   **Style:** Minimalist "Underline" style. A `1px` base of `outline_variant` that transforms into a `2px` `primary` (#b4c5ff) line upon focus. Labels should use `label-sm` and always be visible above the input.

### Signature Component: The "Insight Rail"
*   A specialized container for AI-generated suggestions. It should use `surface_container_lowest` (#0e0e0f) with a left-accent "glow" using a `2px` wide `secondary` (#4bdeac) vertical line.

---

## 6. Do’s and Don’ts

### Do:
*   **Embrace Negative Space:** Use `spacing-16` or `spacing-20` between major sections. High-end brands aren't afraid of "empty" space.
*   **Use Intentional Alignment:** Align your serif headlines to the left, but place your body copy in a narrower, 6-column centered track to mimic a magazine layout.
*   **Tone-on-Tone:** Use `on_surface_variant` for secondary text to keep the interface soft and readable.

### Don't:
*   **No Generic Gradients:** Never use a purple-to-pink gradient. If a gradient is used, it must be within the same color family (e.g., Slate to Charcoal).
*   **No Standard Corners:** Avoid the "Pill" shape for anything other than small status chips. It feels too "Web 2.0" for a top-tier consultancy.
*   **No Hard Lines:** Avoid 100% opaque `outline` colors. They create "visual noise" that breaks the premium atmosphere.

---

## 7. Roundedness & Spacing
*   **Roundedness:** Stick to `sm` (0.125rem) for a sharp, architectural feel. Reserve `full` only for selection chips.
*   **Spacing:** Use the `0.7rem` (spacing-2) unit as your base "atom." All margins and paddings must be multiples of this to ensure a mathematical, rigorous layout.