# `@keyframes` nested under `@theme`

The `@theme` at-rule is specific to Tailwind, and not part of the CSS spec. The
`from` keyword should become `0%`. The semi-colon after `1` must remain. The
space in `@keyframes x` must remain, all other spaces can be removed.
