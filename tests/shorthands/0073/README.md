# Remove default values from `border` shorthand

When applying a `border` shorthand, if an argument is not supplied the default
value will be used. This means if an argument matches a default value it can
be removed and inferred. `border-style` defaults to `none`, `border-width`
defaults to `medium`, and `border-color` defaults to `currentcolor`. If all
properties are set to their defaults then a minifier should use the shortest
option, `none`.

* https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/border#formal_definition
