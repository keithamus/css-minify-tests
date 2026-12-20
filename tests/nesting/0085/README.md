# Move nestable rule to be adjacent after shorthand optimizations

The `.bar` rule has `border` properties that can be converted to a shorthand.
Although `.foo:before` and `.bar` have a `color` property, the `.foo:before`
increases its specificity, making it safe to reposition it above `.bar`. Once
adjacent, the `.foo:before` can be nested under `.foo`.
