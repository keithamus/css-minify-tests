# Remove default properties from `animtation` shorthand

The duration and delay properties on an `animation` shorthand default to `0` and
can be removed, as well as `ease`, the default for timing functions on
shorthands. The animation name is the only non-default in this test, and must be
kept in the shorthand.

* https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation#formal_definition
