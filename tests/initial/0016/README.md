# Reposition rules without conflict to merge after minifying to `content:normal`

The `initial` value for the `content` property is `normal`, which on an element
with `:before` or `:after` is equivalent to `none`. Although `none` is shorter
than `normal`, if there is a nearby rule with `content:normal` and no
conflicting rules between them, it is shorter to convert `none` to the
equivalent `normal` to merge the rules (unless all selectors on the rule use
`:before`/`:after`, then use `none` for all and merge if possible).
