# DESIGN

## Mode
**Experience** — the visitor is inside the work; the artifact leads and chrome recedes. This is a gift object, not a dashboard.

## Direction (5 lines)

**Product.** A handcrafted New Year's gift site for four girls: shared countdown, lightable tree, predictions, personal letters, and three mini-games — all wrapped in a single present you open once.

**Character.** warm, dimensional, tactile — like matte cardstock, gold foil, and pine under a single soft lamp.

**World.** a winter night by a window: deep pine-green dark, warm gold foil accents, matte paper surfaces, soft glass glow from the tree lights.

**Moments.** (1) The gift card intro: a sealed envelope you tear open. (2) The Christmas tree: 13 bulbs you light one by one, with real light and glow. (3) The countdown card: a monolith showing 2027, like a stone in snow.

**Signature.** One gold foil dot — the seal — appears as the brand mark, on the active tree bulb, the flipped fortune card, and the current game machine.

## Visual rules

- **One bright element per screen.** The tree, the countdown "2027", or the game canvas carries color. Everything around it is quiet.
- **Quiet chrome.** Navigation, buttons, borders use tinted neutrals. Nothing glows gratuitously.
- **Depth from layers, not blurs.** Surface steps (bg → surface → raised) with hairline borders and soft shadows. No ambient-glow color washes behind content.
- **No gradient text, no hue gradients on surfaces.** Gradients only as small tone shifts inside one neutral (e.g., active row #1f1f1f → #2b2b2b).
- **Text on calm space.** Headlines sit on empty parts of the layout, short and specific. One primary + one secondary action max per section.
- **Emoji removed from UI chrome.** Icons are line-art SVG from one set (lucide-style), 18px, 1.5 stroke, taking text color. Content emoji stay in girl letters and data.
- **Type:** Cormorant Garamond (serif) for headlines/numbers, Manrope (sans) for UI. Weights 400/500/600 only. Sentence case. tabular-nums for figures.
- **Spacing on 4px grid.** Cards 24px padding, page edges 32–48px, section vertical 64–96px. Nothing touches the viewport edge.

## Color tokens (retained from unslop pass)

--bg: #0a1412 (deep pine dark)
--bg-tinted: #10201c
--surface: rgba(255,255,255,0.03)
--surface-solid: #122420
--surface-raised: #16322c
--ink: #e8f0ec
--ink-muted: #8fa39e
--accent: #c9a44c (gold foil)
--border: rgba(232,240,236,0.08)
