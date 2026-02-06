---
description:  Rule: Mobile-first + BEM  
---

When writing HTML/CSS for this project, always use a mobile-first approach: implement the default styles for small screens first, then add enhancements using \( \text{min-width} \) media queries for larger breakpoints (avoid desktop-first \( \text{max-width} \) overrides unless explicitly required).

Name CSS classes strictly using BEM: `block`, `block__element`, `block--modifier`, `block__element--modifier`. Use meaningful, semantic block names; avoid IDs for styling; do not style by tag selectors when a BEM class is appropriate; keep modifiers boolean/variant-like and avoid deep nesting of selectors.
