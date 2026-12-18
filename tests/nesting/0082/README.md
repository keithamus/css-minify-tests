# Merge matching rules that become adjacent inside an at-rule

This test applies to nesting rules with matching delcarations inside of an
at-rule, like `@media`, `@supports`, `@container` or `@layer`. All rules in this
test start with `.a` and can therefor be nested under it. There are 4 rules the
2nd and 3rd both begin with `&:active` and can be nested under it. The remaining
first and last rules only contain `border:none` and can be merged once adjacent.
The separating rules do not collide, so it is safe to reposition them. The last
rule could be moved up, or the first rule could be moved down. Once adjacent
they can be merged. The order of the selectors in the selector list is also
arbitrary.
