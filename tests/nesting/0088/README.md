# Merge unadjacent media queries before nesting under shared parent rule

The first two media queries have the same condition and are adjacent, so they
can be merged. The final media query only contains one rule with higher
specificity than the rule that separates it from the above media queries, making
it safe to move it up to be adjacent to them to be merged (because it uses the
same condition). All rules, including those in the media query, start with
`.nav button`, and can therefore be nested under it. Once the `@media` block is
nested, all of its children can have the `.nav button` prefix removed. This
leaves behind the top level `&:hover{color:gold}` which must be positioned after
the `@media` block when nested, so the cascade is preserved.
