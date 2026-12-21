# Merge `@media` after moving separating rule to make them adjacent

The `.b .d` rule only contains a `fill` property, which does not conflict with
the `@media` above it, allowing them to swap places. This makes the `.b` and
`.b .d` rules adjacent, and the bottom two `@media` blocks adjacent. The `.b`
rules can be nested and the bottom two media queries with the same condition
can be merged. The first media query and last ones both involve setting the
`color` property on a class (`.a` and `.c`), which is a potential conflict with
`.b` which also sets `color` at the same level of specificity. Because of this,
the first media query cannot safely be repositioned to merge with the others.
