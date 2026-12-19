# Merge rules after `font` shorthand folding

Though all 3 rules contain `font-weight:700`, and could therefore have the
selectors from `.b` and `.c` added to the first rule and the `font-weight`
removed from `.b` and `.c`, the fact that `.b` and `.c` both contain every
property required to produce a `font` shorthand should take precedence. The `.b`
and `.c` rules have identical property/value pairs, other than the `font-size`.
The `.c` selector can be added to the `.b` rule, and have all its identical
properties removed, leaving behind just the `font-size:14px`. The `.b,.c`
rule can then have all the font properties combined into a `font` shorthand.
