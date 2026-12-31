# Replace `max()` nested in `min()` with `clamp()`

`clamp()` picks its minimum when the minimum is larger than the maximum, but
`min(20px, max(10px, 1em))` would pick the maximum. As `10px` is known to be
smaller than `20px`, that cannot happen here and the two are the same.
