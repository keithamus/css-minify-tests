# Use `normal` for `content:initial` when merged rules could both accept it

The `initial` value for the `content` property is `normal`, which on an element
with `:before` or `:after` is equivalent to `none`. However, in a case where a
rule with multiple selectors has a `content` property with a value of `initial`
or `normal`, it is shorter to keep the selectors on the same rule by using
`normal` (unless all selectors on the rule use `:before`/`:after`, then use
`none`).
