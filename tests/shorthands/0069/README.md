# Fold padding and margin overrides into already defined shorthands

In this test the `padding` and `margin` shorthands are defined, then a single
override that only changes one side of each property is applied. Both overrides
should be folded into the existing shorthand.
