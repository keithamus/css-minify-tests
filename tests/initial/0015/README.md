# Use `normal` for `content:initial` after merging rules that both accept it

The `initial` value for the `content` property is `normal`, which on an element
with `:before` or `:after` is equivalent to `none`. However, in this case there
are adjacent rules with a `content` property set to a value equivalent to
`initial` or `normal` allowing them to be merged with either. Although `none` is
the shortest option, it only applies to `:before` and `:after` selectors. And it
is shorter to merge both rules using `normal` instead.
