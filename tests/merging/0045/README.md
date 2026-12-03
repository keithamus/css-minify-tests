# Merge media queries after safely repositioning

All rules, including those inside media queries use the `color` property.
However, the specificity in some differs. Because `.a .c` is more specific than
`.d`, it is safe to move the `.d` rule up from the bottom query to the first one
that has an identical condition (`print`). It can then be merged with the
existing rule that has an identical declaration, the order of the selectors is
arbitrary, so both ways are accepted. The media query now blocks the rules above
and below it. They cannot be made adjacent or nested without potential cascade
issues.
