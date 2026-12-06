# Apply `margin` shorthands during merge/nest

Of the 3 rules, the first and third both target the same selector. The rule
separating them does not cause a conflict, so the 3rd rule can be merged into
the first. This puts a `margin` and `margin-left` property in the same rule,
which should be combined into a `margin` shorthand. Finally the second rule can
be nested in the first rule.

This is identical to `nesting/0077` "Apply `margin` shorthands during merge/nest
(with short selectors)", however with a longer selector, since merge and nesting
is impacted by selector length.
