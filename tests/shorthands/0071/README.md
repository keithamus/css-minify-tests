# Convert `transparent` to `0 0` in `background` shorthand

When the `background` shorthand is set, it applies the defaults to all
`background-*` properties it is shorthand for, if they are not explicitly
defined in the value. The default value for `background-color` is `transparent`.
So if we set `background` to anything other than a color, it will become
transparent, automatically. We could convert `transparent` to `#0000` which is
equivalent, or use `background: initial`, but the shortest value you could set
is `0 0`, which is setting the X and Y background image position to their
default value of `0% 0%` which is equivalent to `0 0`.

* https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/background#formal_definition
