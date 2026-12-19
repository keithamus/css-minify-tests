# Merge rules after `mask` shorthand folding

Though all 3 rules contain `mask-position:50%`, and could therefore have the
selectors from `.b` and `.c` added to the first rule and the `mask-position`
removed from `.b` and `.c`, the fact that `.b` and `.c` both contain every
property required to produce a `mask` shorthand should take precedence. The `.b`
and `.c` rules have identical property/value pairs, other than the `mask-image`.
The `.c` selector can be added to the `.b` rule, and have all its identical
properties removed, leaving behind just the `mask-image:url(c.svg)`. The `.b,.c`
rule can then have all the mask properties combined into a `mask` shorthand.
