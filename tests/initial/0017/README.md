# Use `none` for the initial `content` property on `:before`/`:after` selectors

The `initial` value for the `content` property is `normal`, which on an element
with `:before` or `:after` is equivalent to `none`. In this case there are no
other rules using `content:initial`, or `content:normal`, so it is safe to
convert both of these to their shortest equivalent value (`none`) and merge the
rules. However, if there was another mergable rule that did not use `:before` or
`:after` in its selector, with a `content:initial` or `content:normal`, then all
properties should become `normal` the shortest common equivalent to `initial`
that would make the rules mergable.
